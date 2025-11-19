import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './Orders.css';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (loading) return;

    const savedOrders = JSON.parse(localStorage.getItem('orders') || '[]');
    if (!user) {
      setOrders([]);
      return;
    }

    const currentUserId = user?.id ?? user?.email ?? user?.name ?? 'guest';
    const userOrders = savedOrders.filter(
      (order) => (order?.userId ?? 'guest') === currentUserId,
    );
    setOrders(userOrders);
  }, [loading, user]);

  if (orders.length === 0) {
    return (
      <div className="orders-container">
        <div className="empty-orders">
          <div className="empty-orders-icon">📦</div>
          <h2>No orders yet</h2>
          <p>Your order history will appear here once you place an order.</p>
          <button onClick={() => navigate('/products')} className="shop-now-btn">
            Start Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="orders-container">
      <h1>My Orders</h1>
      <div className="orders-list">
        {orders.map((order) => (
          <div key={order.id} className="order-card">
            <div className="order-header">
              <div>
                <h3>Order #{order.id}</h3>
                <p className="order-date">{new Date(order.date).toLocaleDateString()}</p>
              </div>
              <div className="order-status">{order.status}</div>
            </div>
            <div className="order-items">
              {order.items.map((item) => (
                <div key={item.id} className="order-item">
                  <img src={item.image} alt={item.name} />
                  <div className="order-item-details">
                    <h4>{item.name}</h4>
                    <p>Quantity: {item.quantity}</p>
                    <p>Price: ₹{item.price.toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="order-footer">
              <div className="order-total">
                Total: ₹{order.total.toLocaleString()}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;


