import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const loadProduct = async () => {
      try {
        const res = await api.get(`/products/${id}`);
        setProduct(res.data);
      } catch {
        setMessage('Product not found.');
      }
    };

    loadProduct();
  }, [id]);

  const addToCart = async () => {
    const user = JSON.parse(localStorage.getItem('user'));

    if (!user) {
      navigate('/login');
      return;
    }

    try {
      await api.post(
        '/cart/add',
        { productId: product.productId, quantity: Number(qty) },
        { params: { userId: user.userId } }
      );
      alert('Added to cart.');
    } catch (err) {
      alert(err.response?.data?.message || 'Could not add to cart.');
    }
  };

  if (message) return <div className="alert alert-danger">{message}</div>;
  if (!product) return <div>Loading...</div>;

  return (
    <div className="row justify-content-center">
      <div className="col-lg-8">
        <div className="card">
          <img
            src={product.productUrl}
            alt={product.productName}
            className="card-img-top"
            style={{ height: '350px', objectFit: 'cover' }}
          />

          <div className="card-body p-4">
            <h2 className="section-title mb-2">{product.productName}</h2>
            <p className="text-soft mb-2">{product.categoryName}</p>
            <p className="mb-3">{product.description}</p>

            <div className="row g-3 mb-4">
              <div className="col-sm-4">
                <strong>Price:</strong> ₹{product.price}
              </div>
              <div className="col-sm-4">
                <strong>Stock:</strong> {product.availableQuantity}
              </div>
              <div className="col-sm-4">
                <strong>ID:</strong> {product.productId}
              </div>
            </div>

            <div className="d-flex gap-2 align-items-center">
              <input
                type="number"
                min="1"
                max={product.availableQuantity}
                className="form-control"
                style={{ maxWidth: 120 }}
                value={qty}
                onChange={(e) => setQty(e.target.value)}
              />
              <button
                className="btn btn-success"
                onClick={addToCart}
                disabled={product.availableQuantity <= 0}
              >
                Add to Cart
              </button>
              <Link to="/products" className="btn btn-outline-dark">
                Back
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
