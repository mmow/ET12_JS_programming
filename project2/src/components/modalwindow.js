import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import '../App.css';

export const CheckoutModal = ({ onClose, onSubmit, message, totalPrice, isSubmitting }) => {
    const closeButtonRef = useRef(null);

    useEffect(() => {
        const previousActiveElement = document.activeElement;
        const previousOverflow = document.body.style.overflow;

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };

        document.body.style.overflow = 'hidden';
        document.addEventListener('keydown', handleKeyDown);
        closeButtonRef.current?.focus();

        return () => {
            document.body.style.overflow = previousOverflow;
            document.removeEventListener('keydown', handleKeyDown);
            previousActiveElement?.focus();
        };
    }, [onClose]);

    return createPortal(
        <div
            className='product-modal-backdrop'
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) {
                    onClose();
                }
            }}
        >
            <section
                className='checkout-modal'
                role='dialog'
                aria-modal='true'
                aria-labelledby='checkout-modal-title'
            >
                <button
                    ref={closeButtonRef}
                    type='button'
                    className='product-modal-close'
                    onClick={onClose}
                    aria-label='Close checkout'
                >
                    ×
                </button>
                <p className='eyebrow'>SECURE CHECKOUT</p>
                <h2 id='checkout-modal-title'>Fill in your data, please</h2>
                <p className='checkout-modal-total'>Order total <strong>${totalPrice.toFixed(2)}</strong></p>
                <p className='checkout-payment-note'>
                    Enter your credit or debit card details securely on Stripe.
                </p>
                <form className='checkout-form' aria-label='Checkout details' onSubmit={onSubmit}>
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
                    <button type='submit' className='checkout-button' disabled={isSubmitting}>
                        {isSubmitting ? 'Connecting to Stripe…' : 'Continue to payment'}
                        <span aria-hidden='true'>→</span>
                    </button>
                    {message && <p className='checkout-message' role='status'>{message}</p>}
                </form>
            </section>
        </div>,
        document.body
    );
};

const ModalWindow = ({ product, onClose, onAddToBag }) => {
    const closeButtonRef = useRef(null);

    useEffect(() => {
        const previousActiveElement = document.activeElement;
        const previousOverflow = document.body.style.overflow;

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };

        document.body.style.overflow = 'hidden';
        document.addEventListener('keydown', handleKeyDown);
        closeButtonRef.current?.focus();

        return () => {
            document.body.style.overflow = previousOverflow;
            document.removeEventListener('keydown', handleKeyDown);
            previousActiveElement?.focus();
        };
    }, [onClose]);

    return createPortal(
        <div
            className='product-modal-backdrop'
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) {
                    onClose();
                }
            }}
        >
            <section
                className='product-modal'
                role='dialog'
                aria-modal='true'
                aria-labelledby='product-modal-title'
            >
                <button
                    ref={closeButtonRef}
                    type='button'
                    className='product-modal-close'
                    onClick={onClose}
                    aria-label='Close product details'
                >
                    ×
                </button>
                <img className='product-modal-image' src={product.image} alt={product.name} />
                <div className='product-modal-content'>
                    <p className='eyebrow'>EVERYDAY ESSENTIALS</p>
                    <h2 id='product-modal-title'>{product.name}</h2>
                    <p className='product-modal-detail'>{product.detail}</p>
                    <p className='product-modal-price'>${product.price}</p>
                    <button
                        type='button'
                        className='product-modal-add'
                        onClick={() => {
                            onAddToBag();
                            onClose();
                        }}
                    >
                        Add to bag
                    </button>
                </div>
            </section>
        </div>,
        document.body
    );
};

export default ModalWindow;
