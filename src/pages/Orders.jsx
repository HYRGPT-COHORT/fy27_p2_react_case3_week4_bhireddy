import React, { useEffect, useState } from 'react';
import api from '../services/api';

function Orders() {
  const user = JSON.parse(localStorage.getItem('user'));
  const [orders, setOrders] = useState([]);
  const [message, setMessage] = useState('');
  const [openOrderId, setOpenOrderId] = useState(null);

  useEffect(() => {
    const loadOrders = async () => {
      try {
        const res = await api.get(`/orders/${user.userId}`);
        setOrders(res.data);
      } catch (err) {
        setMessage(err.response?.data?.message || 'No orders found.');
      }
    };

    loadOrders();
  }, []);

  if (message && orders.length === 0) {
    return <div className="alert alert-warning">{message}</div>;
  }

  return (
    <div>
      <h2 className="section-title mb-3">Order History</h2>

      {orders.length === 0 ? (
        <div className="alert alert-warning">No orders found.</div>
      ) : (
        <div className="d-grid gap-3">
          {orders.map((order) => (
            <div className="card" key={order.orderId}>
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
                  <div>
                    <h5 className="mb-1">Order #{order.orderId}</h5>
                    <div className="text-soft small">{new Date(order.orderDate).toLocaleString()}</div>
                  </div>
                  <div className="text-end">
                    <div>
                      <strong>₹{order.totalAmount}</strong>
                    </div>
                    <div className="text-soft small">{order.paymentMethod}</div>
                  </div>
                </div>

                <button
                  className="btn btn-outline-dark btn-sm mt-3"
                  onClick={() => setOpenOrderId(openOrderId === order.orderId ? null : order.orderId)}
                >
                  {openOrderId === order.orderId ? 'Hide Details' : 'View Details'}
                </button>

                {openOrderId === order.orderId && (
                  <div className="mt-3 table-responsive">
                    <table className="table table-sm table-bordered mb-0">
                      <thead className="table-light">
                        <tr>
                          <th>Product</th>
                          <th>Qty</th>
                          <th>Price</th>
                          <th>Line Total</th>
                        </tr>
                      </thead>
                      <tbody>
                        {order.items.map((item) => (
                          <tr key={item.orderDetailId}>
                            <td>{item.productName}</td>
                            <td>{item.quantity}</td>
                            <td>₹{item.price}</td>
                            <td>₹{item.lineTotal}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Orders;
