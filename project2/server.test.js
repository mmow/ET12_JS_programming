const assert = require('node:assert/strict');
const http = require('node:http');
const { after, test } = require('node:test');
const { createServer } = require('./server');

const originalFetch = global.fetch;
const originalSecret = process.env.STRIPE_SECRET_KEY;
const originalAppUrl = process.env.APP_URL;

after(() => {
    global.fetch = originalFetch;
    if (originalSecret === undefined) delete process.env.STRIPE_SECRET_KEY;
    else process.env.STRIPE_SECRET_KEY = originalSecret;
    if (originalAppUrl === undefined) delete process.env.APP_URL;
    else process.env.APP_URL = originalAppUrl;
});

function request(port, path, body) {
    return new Promise((resolve, reject) => {
        const requestBody = JSON.stringify(body);
        const clientRequest = http.request({
            hostname: '127.0.0.1',
            port,
            path,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Content-Length': Buffer.byteLength(requestBody),
            },
        }, (response) => {
            let responseBody = '';
            response.setEncoding('utf8');
            response.on('data', (chunk) => { responseBody += chunk; });
            response.on('end', () => {
                resolve({ status: response.statusCode, body: JSON.parse(responseBody) });
            });
        });
        clientRequest.on('error', reject);
        clientRequest.end(requestBody);
    });
}

async function withServer(run) {
    const server = createServer();
    await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
    try {
        await run(server.address().port);
    } finally {
        await new Promise((resolve, reject) => {
            server.close((error) => (error ? reject(error) : resolve()));
        });
    }
}

test('creates Stripe checkout with trusted catalog prices and tax', async () => {
    process.env.STRIPE_SECRET_KEY = 'sk_test_for_unit_test';
    process.env.APP_URL = 'http://localhost:3000';
    let stripeRequest;
    global.fetch = async (url, options) => {
        stripeRequest = { url, options };
        return new Response(JSON.stringify({
            url: 'https://checkout.stripe.com/c/pay/cs_test_example',
        }), { status: 200, headers: { 'Content-Type': 'application/json' } });
    };

    await withServer(async (port) => {
        const result = await request(port, '/api/create-checkout-session', {
            items: [{ id: 'soft-focus', quantity: 1, price: 0.01 }],
            customer: {
                name: 'Ada Lovelace',
                email: 'ada@example.com',
                address: '1 Main Street',
                city: 'New York',
                postalCode: '10001',
            },
        });

        assert.equal(result.status, 200);
        assert.equal(result.body.url, 'https://checkout.stripe.com/c/pay/cs_test_example');
        assert.equal(stripeRequest.url, 'https://api.stripe.com/v1/checkout/sessions');
        assert.equal(stripeRequest.options.headers.Authorization, 'Bearer sk_test_for_unit_test');
        const parameters = new URLSearchParams(stripeRequest.options.body);
        assert.equal(parameters.get('line_items[0][price_data][unit_amount]'), '3800');
        assert.equal(parameters.get('line_items[1][price_data][unit_amount]'), '310');
        assert.equal(parameters.get('customer_email'), 'ada@example.com');
        assert.equal(
            parameters.get('success_url'),
            'http://localhost:3000/checkout/success?session_id={CHECKOUT_SESSION_ID}'
        );
    });
});

test('rejects unknown cart products before contacting Stripe', async () => {
    process.env.STRIPE_SECRET_KEY = 'sk_test_for_unit_test';
    let stripeCalled = false;
    global.fetch = async () => {
        stripeCalled = true;
        throw new Error('Stripe must not be called for invalid cart data.');
    };

    await withServer(async (port) => {
        const result = await request(port, '/api/create-checkout-session', {
            items: [{ id: 'not-a-product', quantity: 1 }],
            customer: {
                name: 'Ada Lovelace',
                email: 'ada@example.com',
                address: '1 Main Street',
                city: 'New York',
                postalCode: '10001',
            },
        });

        assert.equal(result.status, 400);
        assert.equal(stripeCalled, false);
    });
});
