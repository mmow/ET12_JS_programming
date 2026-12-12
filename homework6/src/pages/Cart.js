
import CartItem from '../components/cartItem';

function Cart({ cart, onRemoveFromCart }) {

  const total = cart.reduce(
    (sum, item) => sum + item.price,
    0
  );

  return (
    <div className="cart-page">

      <div className="cart-heading">
        <h1>My Shopping Cart</h1>

        <p>Review your selected products below.</p>
      </div>

      {cart.length === 0 ? (

        <div className="empty-cart">
          <h2>Your Cart is Empty</h2>

          <p>
            You haven't added any products yet.
            Start shopping to fill your cart!
          </p>
        </div>

      ) : (

        <div className="cart-container">

          <div className="cart-items">

            {cart.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onRemove={onRemoveFromCart}
              />
            ))}

          </div>

          <div className="cart-summary">

            <h2>Order Summary</h2>

            <p>
              Total Items: {cart.length}
            </p>

            <h3>
              Total: ${total.toFixed(2)}
            </h3>

          </div>

        </div>

      )}

      <div className="cart-curious">
        <h3>Did You Know?</h3>

        <p>
          Online shopping carts allow customers to
          collect products before completing their
          purchases. They make online shopping
          easier and more convenient.
        </p>
      </div>

    </div>
  );
}

export default Cart;
