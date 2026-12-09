import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import '../App.css';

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
