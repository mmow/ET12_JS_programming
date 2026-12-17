import { useEffect, useState } from 'react';

const CheckoutResult = ({ onNavigate, onPaymentConfirmed }) => {
    const [status, setStatus] = useState('checking');

    useEffect(() => {
        const sessionId = new URLSearchParams(window.location.search).get('session_id');
        if (!sessionId) {
            setStatus('unverified');
            return undefined;
        }

        const controller = new AbortController();
        fetch(`/api/checkout-session?session_id=${encodeURIComponent(sessionId)}`, {
            signal: controller.signal,
        })
            .then(async (response) => {
                const result = await response.json();
                if (!response.ok) {
                    throw new Error(result.error || 'Unable to verify payment.');
                }
                return result;
            })
            .then((result) => {
                if (result.paymentStatus === 'paid') {
                    onPaymentConfirmed([]);
                    setStatus('paid');
                } else {
                    setStatus('unpaid');
                }
            })
            .catch((error) => {
                if (error.name !== 'AbortError') {
                    setStatus('error');
                }
            });

        return () => controller.abort();
    }, [onPaymentConfirmed]);

    const messages = {
        checking: ['Verifying payment', 'Please wait while Stripe confirms your payment.'],
        paid: ['Payment confirmed', 'Thank you for your order. Your payment was processed securely by Stripe.'],
        unpaid: ['Payment not completed', 'Your payment has not been confirmed. You can return to your cart and try again.'],
        unverified: ['Payment not verified', 'We could not verify this checkout session.'],
        error: ['Unable to verify payment', 'Please check your Stripe confirmation email or contact support before trying again.'],
    };
    const [heading, description] = messages[status];

    return (
        <main className='account-page'>
            <p className='eyebrow'>MIRA CHECKOUT</p>
            <h1>{heading}</h1>
            <p>{description}</p>
            <button type='button' className='primary-button' onClick={() => onNavigate('shop')}>
                Continue shopping <span aria-hidden='true'>→</span>
            </button>
        </main>
    );
};

export default CheckoutResult;
