import { useCallback, useState } from 'react';
import { CheckoutModal } from './modalwindow';
import '../App.css';

const Cart = ({ cart, onRemove, onIncrement, onDecrement, onReset }) => {
    const [checkoutOpen, setCheckoutOpen] = useState(false);
    const [checkoutMessage, setCheckoutMessage] = useState('');
    const [checkoutPending, setCheckoutPending] = useState(false);
    const closeCheckout = useCallback(() => {
        setCheckoutMessage('');
        setCheckoutOpen(false);
    }, []);
    const itemCount = cart.reduce((total, item) => total + item.quantity, 0);
    const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
    const salesTax = subtotal * 0.0816;
    const totalPrice = subtotal + salesTax;
    const handleCheckoutSubmit = async (event) => {
        event.preventDefault();
        if (checkoutPending) return;

        setCheckoutPending(true);
        setCheckoutMessage('');
        const customer = Object.fromEntries(new FormData(event.currentTarget).entries());

        try {
            const response = await fetch('/api/create-checkout-session', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    items: cart.map(({ id, quantity }) => ({ id, quantity })),
                    customer,
                }),
            });
            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.error || 'Unable to start checkout. Please try again.');
            }

            const checkoutUrl = new URL(result.url);
            if (checkoutUrl.protocol !== 'https:' || checkoutUrl.hostname !== 'checkout.stripe.com') {
                throw new Error('Stripe returned an invalid checkout link. Please try again.');
            }

            window.location.assign(checkoutUrl.href);
        } catch (error) {
            setCheckoutMessage(error.message || 'Unable to start checkout. Please try again.');
            setCheckoutPending(false);
        }
    };

    return (
        <div className='cartsection'>
            <div className='cartheading'>
                <h1 className='carttitle'>Your Shopping Cart</h1>
                <button
                    type='button'
                    className='btn_reset'
                    onClick={onReset}
                    disabled={cart.length === 0}
                >
                    Reset
                </button>
            </div>
            <p className={`cartcount ${itemCount === 0 ? 'cartcount--empty' : 'cartcount--active'}`} aria-live='polite'>
                Items in cart: <span key={itemCount}>{itemCount}</span>
            </p>
            <section className='cartcontainer'>
                <p
                    className={`emptymsg ${itemCount === 0 ? 'emptymsg--visible' : ''}`}
                    aria-hidden={itemCount !== 0}
                >
                    Your cart is empty.
                </p>

                {cart.map((item) => (
                    <div key={item.id} className='cartitem'>
                        <img src={item.image} alt={item.name} className='cartitemimage' />
                        <div className='cartitemdetails'>
                            <p className='cartitemname'>{item.name}</p>
                            <p className='cartitemprice'>${item.price.toFixed(2)}</p>
                        </div>
                        <div className='cartitemquantity'>
                            <button
                                type='button'
                                className='btn_quantity'
                                onClick={() => onDecrement(item.id)}
                                disabled={item.quantity === 0}
                                aria-label={`Decrease ${item.name} quantity`}
                            >
                                −
                            </button>
                            <p className={`quantityvalue ${item.quantity === 0 ? 'quantityvalue--empty' : 'quantityvalue--active'}`} aria-live='polite'>
                                Quantity: <span key={item.quantity}>{item.quantity}</span>
                            </p>
                            <button
                                type='button'
                                className='btn_quantity'
                                onClick={() => onIncrement(item.id)}
                                aria-label={`Increase ${item.name} quantity`}
                            >
                                +
                            </button>
                        </div>
                        <p className='cartitemtotal'>Total: ${(item.price * item.quantity).toFixed(2)}</p>
                        <button
                            type='button'
                            className='btn_remove'
                            onClick={() => onRemove(item.id)}
                        >
                            Remove
                        </button>
                    </div>
                ))}
            </section>
            <div className='cartsummary' aria-label='Cart totals'>
                <p>
                    <span>Subtotal</span>
                    <strong>${subtotal.toFixed(2)}</strong>
                </p>
                <p>
                    <span>New York sales tax (8.16%)</span>
                    <strong>${salesTax.toFixed(2)}</strong>
                </p>
                <p className='carttotal'>
                    <span>Total price</span>
                    <strong>${totalPrice.toFixed(2)}</strong>
                </p>
                <button
                    type='button'
                    className='checkout-button'
                    disabled={itemCount === 0}
                    onClick={() => {
                        setCheckoutMessage('');
                        setCheckoutOpen(true);
                    }}
                >
                    Checkout <span aria-hidden='true'>→</span>
                </button>
            </div>
            {checkoutOpen && itemCount > 0 && (
                <CheckoutModal
                    onClose={closeCheckout}
                    onSubmit={handleCheckoutSubmit}
                    message={checkoutMessage}
                    totalPrice={totalPrice}
                    isSubmitting={checkoutPending}
                />
            )}
        </div>
    );
};

export default Cart;
