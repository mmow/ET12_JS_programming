import '../App.css';

const Cart = ({ cart, onRemove }) => {
    return (
        <div className='cartsection'>
            <h1 className='carttitle'>Your Shopping Cart</h1>
            <section className='cartcontainer'>
                {cart.length === 0 && (
                    <p className='emptymsg'>Your cart is empty.</p>
                )}

                {cart.map((item) => (
                    <div key={item.id} className='cartitem'>
                        <img src={item.image} alt={item.name} className='cartitemimage' />
                        <div className='cartitemdetails'>
                            <p className='cartitemname'>{item.name}</p>
                            <p className='cartitemprice'>${item.price.toFixed(2)} / lb</p>
                        </div>
                        <p className='cartitemquantity'>Quantity: {item.quantity}</p>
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
        </div>
    );
};

export default Cart;
