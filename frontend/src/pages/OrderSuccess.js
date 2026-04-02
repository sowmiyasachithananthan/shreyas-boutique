import { Link, useSearchParams } from "react-router-dom";
import PageBanner from "../components/PageBanner";

import gownImg from "../assets/gown.png";

function OrderSuccess() {
  const [searchParams] = useSearchParams();
  const orderNumber = searchParams.get("order");

  return (
    <div className="page order-success-page">
      <PageBanner
        title="COD Order Placed Successfully!"
        subtitle={orderNumber ? `Order #${orderNumber} confirmed. A confirmation email has been sent to your registered email address.` : "A confirmation email has been sent to your registered email address."}
        image={gownImg}
      />
      <div className="success-content">
        <div className="success-message">
          <h3>🎉 Thank You for Your Order!</h3>
          <p>Your Cash on Delivery order has been successfully placed. You will receive an order confirmation email shortly with all the details.</p>
          <div className="order-details">
            <h4>Order Information:</h4>
            <ul>
              <li><strong>Order Number:</strong> #{orderNumber || "Processing"}</li>
              <li><strong>Payment Method:</strong> Cash on Delivery</li>
              <li><strong>Estimated Delivery:</strong> 5-7 business days</li>
              <li><strong>Email Confirmation:</strong> Sent to your registered email</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="success-actions">
        <Link to="/products" className="btn btn-primary">
          Continue Shopping
        </Link>
        <Link to="/" className="btn btn-secondary">
          Back to Home
        </Link>
      </div>
    </div>
  );
}

export default OrderSuccess;
