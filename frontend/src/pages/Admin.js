import { useState } from "react";
import PageBanner from "../components/PageBanner";
import { API_URL } from "../config";
import { getProductImageUrl } from "../utils/imageUrl";
import suitsImg from "../assets/suits.png";

function Admin() {
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [authed, setAuthed] = useState(false);
  const [orders, setOrders] = useState([]);

  const loadOrders = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_URL}/admin/orders`, {
        headers: {
          "x-admin-password": password
        }
      });

      const data = await res.json().catch(() => null);
      if (!res.ok) {
        throw new Error(data?.message || "Unauthorized");
      }

      setOrders(Array.isArray(data) ? data : []);
      setAuthed(true);
    } catch (err) {
      setError(err?.message || "Unauthorized");
      setAuthed(false);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page admin-page">
      <PageBanner
        title="Admin Dashboard"
        subtitle="View COD orders and manage confirmations"
        image={suitsImg}
      />

      {!authed ? (
        <section className="admin-login">
          <h2>Admin Login</h2>
          <p className="admin-subtitle">Enter admin password to view orders.</p>
          <div className="admin-form">
            <label>
              Admin Password
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
              />
            </label>
            {error && <p className="admin-error">{error}</p>}
            <button type="button" className="btn btn-primary" onClick={loadOrders} disabled={loading}>
              {loading ? "Loading..." : "Login"}
            </button>
          </div>
        </section>
      ) : (
        <section className="admin-orders">
          <div className="admin-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                setAuthed(false);
                setOrders([]);
                setPassword("");
              }}
            >
              Logout
            </button>
          </div>

          <h2>Latest Orders</h2>
          {orders.length === 0 ? (
            <div className="empty-state">
              <p>No orders found.</p>
            </div>
          ) : (
            <div className="admin-orders-grid">
              {orders.map((order) => (
                <div key={order._id} className="admin-order-card">
                  <div className="admin-order-header">
                    <div>
                      <h3>Order #{order.orderNumber}</h3>
                      <p className="muted">
                        {new Date(order.createdAt).toLocaleString()}
                      </p>
                    </div>
                    <div className="admin-order-meta">
                      <p>
                        <strong>Status:</strong> {order.status}
                      </p>
                      <p>
                        <strong>Payment:</strong> {order.paymentMethod || "COD"}
                      </p>
                      <p>
                        <strong>Total:</strong> ₹{(order.total || 0).toLocaleString()}
                      </p>
                    </div>
                  </div>

                  <div className="admin-order-customer">
                    <p>
                      <strong>Customer:</strong> {order.customer?.name}
                    </p>
                    <p className="muted">{order.customer?.email}</p>
                    <p>{order.customer?.phone}</p>
                    <p>{order.customer?.address}</p>
                    <p>
                      {order.customer?.city} {order.customer?.pincode}
                    </p>
                  </div>

                  <div className="admin-order-items">
                    {order.items?.map((it, idx) => (
                      <div className="admin-order-item" key={`${order._id}-${idx}`}>
                        <img src={getProductImageUrl(it.image)} alt={it.name || ""} />
                        <div>
                          <p className="admin-order-item-name">{it.name}</p>
                          <p className="muted">
                            Qty: {it.quantity || 1} • ₹{(it.price || 0).toLocaleString()} each
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}

export default Admin;

