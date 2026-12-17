const http = require('node:http');

const products = new Map([
    ['dew-define', { name: 'Dew & Define', unitAmount: 4600 }],
    ['soft-focus', { name: 'Soft Focus', unitAmount: 3800 }],
    ['velvet-lip', { name: 'Velvet Lip', unitAmount: 2800 }],
    ['cloud-cleanser', { name: 'Cloud Cleanser', unitAmount: 3200 }],
    ['petal-blush', { name: 'Petal Blush', unitAmount: 3400 }],
    ['night-renewal', { name: 'Night Renewal', unitAmount: 5200 }],
]);

const maximumRequestBytes = 8192;

function sendJson(response, statusCode, body) {
    response.writeHead(statusCode, { 'Content-Type': 'application/json' });
    response.end(JSON.stringify(body));
}

function readJsonBody(request) {
    return new Promise((resolve, reject) => {
        let body = '';
        let bytesReceived = 0;
        let tooLarge = false;

        request.setEncoding('utf8');
        request.on('data', (chunk) => {
            bytesReceived += Buffer.byteLength(chunk);
            if (bytesReceived > maximumRequestBytes) {
                tooLarge = true;
                reject(Object.assign(new Error('Request body is too large.'), { statusCode: 413 }));
                return;
            }
            if (!tooLarge) body += chunk;
        });
        request.on('end', () => {
            if (tooLarge) return;
            try {
                resolve(JSON.parse(body));
            } catch {
                reject(Object.assign(new Error('Request body must be valid JSON.'), { statusCode: 400 }));
            }
        });
        request.on('error', reject);
    });
}

function validateCustomer(customer) {
    if (!customer || typeof customer !== 'object' || Array.isArray(customer)) {
        return 'Please provide your contact and shipping details.';
    }

    const fields = {
        name: customer.name,
        email: customer.email,
        address: customer.address,
        city: customer.city,
        postalCode: customer.postalCode,
    };
    if (Object.values(fields).some((value) => typeof value !== 'string' || value.trim() === '')) {
        return 'Please complete all contact and shipping fields.';
    }
    if (fields.name.length > 100 || fields.email.length > 254 || fields.address.length > 200 ||
        fields.city.length > 100 || fields.postalCode.length > 20) {
        return 'One or more checkout fields are too long.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
        return 'Please provide a valid email address.';
    }
    return null;
}

function getValidatedItems(items) {
    if (!Array.isArray(items) || items.length === 0 || items.length > products.size) {
        return { error: 'Your cart is empty or invalid.' };
    }

    const quantities = new Map();
    for (const item of items) {
        if (!item || typeof item.id !== 'string' || !products.has(item.id) ||
            !Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 99) {
            return { error: 'Your cart contains an invalid item or quantity.' };
        }
        quantities.set(item.id, (quantities.get(item.id) || 0) + item.quantity);
    }
    if ([...quantities.values()].some((quantity) => quantity > 99)) {
        return { error: 'An item quantity exceeds the checkout limit.' };
    }

    const lineItems = [];
    let subtotal = 0;
    for (const [id, quantity] of quantities) {
        const product = products.get(id);
        lineItems.push({ name: product.name, unitAmount: product.unitAmount, quantity });
        subtotal += product.unitAmount * quantity;
    }
    return { lineItems, subtotal };
}

function getAppOrigin() {
    const appUrl = new URL(process.env.APP_URL || 'http://localhost:3000');
    if (!['http:', 'https:'].includes(appUrl.protocol)) {
        throw new Error('APP_URL must use HTTP or HTTPS.');
    }
    return appUrl.origin;
}

async function stripeRequest(path, options = {}) {
    const response = await fetch(`https://api.stripe.com/v1/${path}`, {
        ...options,
        headers: {
            Authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}`,
            ...options.headers,
        },
    });
    const result = await response.json();
    if (!response.ok) {
        throw new Error(`Stripe request failed (${response.status}).`);
    }
    return result;
}

async function createCheckoutSession(body) {
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
        return { statusCode: 400, error: 'Checkout details are invalid.' };
    }
    const customerError = validateCustomer(body.customer);
    if (customerError) return { statusCode: 400, error: customerError };

    const { lineItems, subtotal, error } = getValidatedItems(body.items);
    if (error) return { statusCode: 400, error };

    const parameters = new URLSearchParams();
    const appOrigin = getAppOrigin();
    parameters.set('mode', 'payment');
    parameters.set('payment_method_types[0]', 'card');
    parameters.set('billing_address_collection', 'required');
    parameters.set('customer_email', body.customer.email.trim());
    parameters.set('success_url', `${appOrigin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`);
    parameters.set('cancel_url', `${appOrigin}/cart`);

    lineItems.forEach((item, index) => {
        parameters.set(`line_items[${index}][price_data][currency]`, 'usd');
        parameters.set(`line_items[${index}][price_data][unit_amount]`, String(item.unitAmount));
        parameters.set(`line_items[${index}][price_data][product_data][name]`, item.name);
        parameters.set(`line_items[${index}][quantity]`, String(item.quantity));
    });

    const taxAmount = Math.round(subtotal * 816 / 10000);
    if (taxAmount > 0) {
        const index = lineItems.length;
        parameters.set(`line_items[${index}][price_data][currency]`, 'usd');
        parameters.set(`line_items[${index}][price_data][unit_amount]`, String(taxAmount));
        parameters.set(`line_items[${index}][price_data][product_data][name]`, 'New York sales tax (8.16%)');
        parameters.set(`line_items[${index}][quantity]`, '1');
    }

    parameters.set('metadata[customer_name]', body.customer.name.trim());
    parameters.set('metadata[shipping_address]', body.customer.address.trim());
    parameters.set('metadata[shipping_city]', body.customer.city.trim());
    parameters.set('metadata[shipping_postal_code]', body.customer.postalCode.trim());

    const session = await stripeRequest('checkout/sessions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: parameters,
    });
    if (typeof session.url !== 'string' || !session.url.startsWith('https://checkout.stripe.com/')) {
        throw new Error('Stripe did not return a valid hosted checkout URL.');
    }
    return { url: session.url };
}

async function getCheckoutPaymentStatus(sessionId) {
    if (!/^cs_(test|live)_[A-Za-z0-9]+$/.test(sessionId || '')) {
        return { statusCode: 400, error: 'A valid Stripe checkout session is required.' };
    }
    const session = await stripeRequest(`checkout/sessions/${encodeURIComponent(sessionId)}`);
    return { paymentStatus: session.payment_status };
}

function createServer() {
    return http.createServer(async (request, response) => {
        const requestUrl = new URL(request.url, 'http://localhost');
        try {
            if (request.method === 'POST' && requestUrl.pathname === '/api/create-checkout-session') {
                if (!process.env.STRIPE_SECRET_KEY) {
                    sendJson(response, 503, { error: 'Stripe checkout is not configured on the server.' });
                    return;
                }
                const body = await readJsonBody(request);
                const result = await createCheckoutSession(body);
                sendJson(response, result.statusCode || 200, result.statusCode
                    ? { error: result.error }
                    : { url: result.url });
                return;
            }

            if (request.method === 'GET' && requestUrl.pathname === '/api/checkout-session') {
                if (!process.env.STRIPE_SECRET_KEY) {
                    sendJson(response, 503, { error: 'Stripe checkout is not configured on the server.' });
                    return;
                }
                const result = await getCheckoutPaymentStatus(requestUrl.searchParams.get('session_id'));
                sendJson(response, result.statusCode || 200, result.statusCode
                    ? { error: result.error }
                    : result);
                return;
            }

            sendJson(response, 404, { error: 'Not found.' });
        } catch (error) {
            if (error.statusCode) {
                sendJson(response, error.statusCode, { error: error.message });
                return;
            }
            console.error('Checkout request failed:', error.message);
            sendJson(response, 502, { error: 'Unable to contact Stripe. Please try again.' });
        }
    });
}

if (require.main === module) {
    const port = Number(process.env.PORT) || 4242;
    createServer().listen(port, () => {
        console.log(`Checkout server listening on port ${port}`);
    });
}

module.exports = { createServer };
