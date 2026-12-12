import { useState } from 'react';
import '../App.css';

const Cart = ({ cart, onRemove, onIncrement, onDecrement, onReset }) => {
    const [checkoutOpen, setCheckoutOpen] = useState(false);
    const [checkoutMessage, setCheckoutMessage] = useState('');
    const itemCount = cart.reduce((total, item) => total + item.quantity, 0);
    const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
    const salesTax = subtotal * 0.0816;
    const totalPrice = subtotal + salesTax;
    const handleCheckoutSubmit = (event) => {
        event.preventDefault();
        setCheckoutMessage('Your details were not submitted. Payment checkout is not configured yet.');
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
                {!checkoutOpen || itemCount === 0 ? (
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
                ) : (
                    <form
                        className='checkout-form'
                        aria-label='Checkout details'
                        onSubmit={handleCheckoutSubmit}
                    >
                        <h2>Fill in your data, please</h2>
                        <label htmlFor='checkout-name'>
                            Full name
                            <input id='checkout-name' name='name' autoComplete='name' required />
                        </label>
                        <label htmlFor='checkout-email'>
                            Email
                            <input id='checkout-email' name='email' type='email' autoComplete='email' required />
                        </label>
                        <label htmlFor='checkout-address'>
                            Street address
                            <input id='checkout-address' name='address' autoComplete='street-address' required />
                        </label>
                        <label htmlFor='checkout-city'>
                            City
                            <input id='checkout-city' name='city' autoComplete='address-level2' required />
                        </label>
                        <label htmlFor='checkout-postal-code'>
                            ZIP code
                            <input id='checkout-postal-code' name='postalCode' autoComplete='postal-code' required />
                        </label>
                        <button type='submit' className='checkout-button'>
                            Continue <span aria-hidden='true'>→</span>
                        </button>
                        <button
                            type='button'
                            className='checkout-cancel'
                            onClick={() => {
                                setCheckoutMessage('');
                                setCheckoutOpen(false);
                            }}
                        >
                            Back to cart
                        </button>
                        {checkoutMessage && <p className='checkout-message' role='status'>{checkoutMessage}</p>}
                    </form>
                )}
            </div>
        </div>
    );
};

export default Cart;
