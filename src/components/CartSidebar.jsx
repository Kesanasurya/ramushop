import { useCart } from '../context/CartContext';

export default function CartSidebar() {
  const {
    cart,
    isOpen,
    subtotal,
    updateQuantity,
    removeFromCart,
    closeCart,
  } = useCart();

  const handleStartShopping = () => {
    closeCart();
    setTimeout(() => {
      const el = document.querySelector('#products');
      if (el) {
        const offset = document.querySelector('.navbar')?.offsetHeight || 80;
        window.scrollTo({ top: el.offsetTop - offset, behavior: 'smooth' });
      }
    }, 300);
  };

  return (
    <>
      <div
        className={`cart-overlay${isOpen ? ' active' : ''}`}
        onClick={closeCart}
      ></div>
      <div className={`cart-sidebar${isOpen ? ' active' : ''}`}>
        <div className="cart-header">
          <h2>
            Your Cart <i className="fa-solid fa-shopping-basket"></i>
          </h2>
          <button className="close-btn" onClick={closeCart} aria-label="Close Cart">
            <i className="fa-solid fa-times"></i>
          </button>
        </div>

        <div className="cart-items">
          {cart.length === 0 ? (
            <div className="empty-cart-msg">
              <i className="fa-solid fa-cart-shopping"></i>
              <p>Your cart is empty</p>
              <button className="btn btn-primary" onClick={handleStartShopping}>
                Start Shopping
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} className="cart-item-img" />
                <div className="cart-item-details">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                    <h4 className="cart-item-title">{item.name}</h4>
                    <button
                      className="remove-item"
                      onClick={() => removeFromCart(item.id)}
                      aria-label="Remove item"
                    >
                      <i className="fa-solid fa-trash-can"></i>
                    </button>
                  </div>
                  <div className="cart-item-price">
                    ₹{item.price} <span className="product-unit">/{item.unit}</span>
                  </div>
                  <div className="cart-qty-controls">
                    <button
                      className="qty-btn"
                      onClick={() => updateQuantity(item.id, -1)}
                    >
                      <i className="fa-solid fa-minus"></i>
                    </button>
                    <span className="item-qty">{item.quantity}</span>
                    <button
                      className="qty-btn"
                      onClick={() => updateQuantity(item.id, 1)}
                    >
                      <i className="fa-solid fa-plus"></i>
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="cart-footer">
          <div className="cart-summary">
            <div className="summary-row">
              <span>Subtotal</span>
              <span>₹{subtotal}</span>
            </div>
            <div className="summary-row">
              <span>Delivery</span>
              <span>Free</span>
            </div>
            <div className="summary-row total">
              <span>Total</span>
              <span>₹{subtotal}</span>
            </div>
          </div>
          <button
            className="btn btn-primary btn-full checkout-btn"
            disabled={cart.length === 0}
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </>
  );
}
