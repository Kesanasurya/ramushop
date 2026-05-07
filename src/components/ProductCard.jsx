import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const handleAdd = () => {
    addToCart(product);
    showToast(`${product.name} added to cart!`);
  };

  return (
    <div className="product-card">
      <div className="product-img-wrapper">
        <span className="product-badge">
          {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
        </span>
        <img
          src={product.image}
          alt={product.name}
          className="product-img"
          loading="lazy"
        />
      </div>
      <div className="product-info">
        <h3 className="product-title">{product.name}</h3>
        <p className="product-desc">{product.desc}</p>
        <div className="product-footer">
          <div className="price-wrap">
            <span className="product-price">₹{product.price}</span>
            <span className="product-unit">/{product.unit}</span>
          </div>
          <button
            className="add-to-cart-btn"
            onClick={handleAdd}
            aria-label={`Add ${product.name} to cart`}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
