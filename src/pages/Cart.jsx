import React, { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';

function Cart() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));
  const [cart, setCart] = useState(null);
  const [message, setMessage] = useState('');
  const [loadingId, setLoadingId] = useState(null);

  const loadCart = useCallback(async () => {
    try {
      if (!user?.userId) return;

      setMessage('');
      const res = await api.get(`/cart/${user.userId}`);
      setCart(res.data);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Could not load cart.');
    }
  }, [user?.userId]);

  useEffect(() => {
    loadCart();
  }, [loadCart]);

  const updateQty = async (cartItemId, quantity) => {
    if (!Number.isInteger(quantity) || quantity < 1) {
      setMessage('Quantity must be a positive integer.');
      return;
    }

    try {
      setLoadingId(cartItemId);
      await api.put(`/cart/${user.userId}/${cartItemId}`, { quantity });
      await loadCart();
    } catch (err) {
      setMessage(err.response?.data?.message || 'Could not update quantity.');
    } finally {
      setLoadingId(null);
    }
  };

  const removeItem = async (cartItemId) => {
    try {
      setLoadingId(cartItemId);
      await api.delete(`/cart/${user.userId}/${cartItemId}`);
      await loadCart();
    } catch (err) {
      setMessage(err.response?.data?.message || 'Could not remove item.');
    } finally {
      setLoadingId(null);
    }
  };

  if (!cart) return <div>Loading cart...</div>;

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
        <h2 className="section-title mb-0">My Cart</h2>
        <div className="text-soft">
          Items: <strong>{cart.totalItems}</strong> | Total: <strong>₹{cart.totalAmount}</strong>
        </div>
      </div>

      {message && <div className="alert alert-info">{message}</div>}

      {cart.items.length === 0 ? (
        <div className="alert alert-warning">Cart is empty.</div>
      ) : (
        <>
          <div className="table-responsive">
            <table className="table table-bordered bg-white align-middle">
              <thead className="table-light">
                <tr>
                  <th>Product</th>
                  <th style={{ width: 120 }}>Price</th>
                  <th style={{ width: 140 }}>Quantity</th>
                  <th style={{ width: 140 }}>Line Total</th>
                  <th style={{ width: 120 }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {cart.items.map((item) => (
                  <tr key={item.cartItemId}>
                    <td>{item.productName}</td>
                    <td>₹{item.price}</td>
                    <td>
                      <input
                        type="number"
                        min="1"
                        className="form-control"
                        defaultValue={item.quantity}
                        onBlur={(e) => updateQty(item.cartItemId, Number(e.target.value))}
                      />
                    </td>
                    <td>₹{item.lineTotal}</td>
                    <td>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => removeItem(item.cartItemId)}
                        disabled={loadingId === item.cartItemId}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="d-flex justify-content-end gap-2">
            <Link to="/products" className="btn btn-outline-dark">
              Continue Shopping
            </Link>
            <button
              className="btn btn-success"
              onClick={() => navigate('/checkout')}
              disabled={cart.items.length === 0}
            >
              Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;
