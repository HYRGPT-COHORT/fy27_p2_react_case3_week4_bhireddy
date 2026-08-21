import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

function Checkout() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));
  const [paymentMethod, setPaymentMethod] = useState(1);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const handleCheckout = async () => {
    try {
      setSubmitting(true);
      const res = await api.post('/orders/checkout', {
        userId: user.userId,
        paymentMethod: Number(paymentMethod),
      });

      setMessage(res.data?.message || 'Order placed successfully.');
      setOrderPlaced(true);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Checkout failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-lg-6 col-md-8">
        <div className="card">
          <div className="card-body p-4">
            <h2 className="section-title mb-3">Checkout</h2>

            {!orderPlaced ? (
              <>
                <div className="mb-3">
                  <label className="form-label">Payment Method</label>
                  <select
                    className="form-select"
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  >
                    <option value={1}>Credit Card</option>
                    <option value={2}>Cash On Delivery</option>
                  </select>
                </div>

                <button className="btn btn-success w-100" onClick={handleCheckout} disabled={submitting}>
                  {submitting ? 'Placing Order...' : 'Place Order'}
                </button>
              </>
            ) : (
              <div className="text-center">
                <div className="alert alert-success">{message}</div>
                <button className="btn btn-primary" onClick={() => navigate('/orders')}>
                  View Orders
                </button>
              </div>
            )}

            {message && !orderPlaced && <div className="alert alert-info mt-3 mb-0">{message}</div>}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
