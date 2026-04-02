import { Link, useNavigate } from "react-router-dom";
import { useShop } from "../context/ShopContext";
import { getProductImageUrl } from "../utils/imageUrl";
import PageBanner from "../components/PageBanner";

import sareeImg from "../assets/saree.jpg";

function Cart() {
  const { cart, updateCartQty, removeFromCart } = useShop();
  const navigate = useNavigate();

  const subtotal = cart.reduce((sum, i) => sum + i.price * (i.quantity || 1), 0);

  if (cart.length === 0) {
    return (
      <div className="page cart-page">
        <PageBanner title="Your Cart" subtitle="Your cart is empty" image={sareeImg} />
        <div className="empty-state">
          <p>Browse our collection and add items you love.</p>
          <Link to="/products" className="btn btn-primary">Continue shopping</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page cart-page">
      <PageBanner
        title="Your Cart"
        subtitle={`${cart.length} item${cart.length !== 1 ? "s" : ""}`}
        image={sareeImg}
      />

      <div className="cart-layout">
        <ul className="cart-list">
          {cart.map((item) => (
            <li key={item._id} className="cart-row">
              <Link to={`/product/${item._id}`} className="cart-thumb">
                <img src={getProductImageUrl(item.image)} alt="" />
              </Link>
              <div className="cart-details">
                <Link to={`/product/${item._id}`}>
                  <h3>{item.name}</h3>
                </Link>
                <p className="cart-price">₹{item.price?.toLocaleString()} each</p>
              </div>
              <div className="cart-qty">
                <button
                  type="button"
                  aria-label="Decrease"
                  onClick={() => updateCartQty(item._id, (item.quantity || 1) - 1)}
                >
                  −
                </button>
                <span>{item.quantity || 1}</span>
                <button
                  type="button"
                  aria-label="Increase"
                  onClick={() => updateCartQty(item._id, (item.quantity || 1) + 1)}
                >
                  +
                </button>
              </div>
              <p className="cart-line-total">
                ₹{(item.price * (item.quantity || 1)).toLocaleString()}
              </p>
              <button
                type="button"
                className="cart-remove"
                onClick={() => removeFromCart(item._id)}
                aria-label="Remove"
              >
                ×
              </button>
            </li>
          ))}
        </ul>

        <aside className="cart-summary">
          <h2>Order summary</h2>
          <div className="cart-summary-row">
            <span>Subtotal</span>
            <span>₹{subtotal.toLocaleString()}</span>
          </div>
          <p className="cart-note">Shipping calculated at checkout.</p>
          <button
            type="button"
            className="btn btn-primary btn-block checkout-btn"
            onClick={() => navigate("/checkout")}
          >
            Proceed to checkout
          </button>
          <Link to="/products" className="cart-continue">Continue shopping</Link>
        </aside>
      </div>
    </div>
  );
}

export default Cart;
