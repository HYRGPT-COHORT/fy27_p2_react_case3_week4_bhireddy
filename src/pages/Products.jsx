import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';

function Products() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [message, setMessage] = useState('');

  const loadProducts = async (keyword = '') => {
    try {
      setMessage('');
      const res = keyword.trim()
        ? await api.get('/products/search', { params: { search: keyword } })
        : await api.get('/products');
      setProducts(res.data);
    } catch {
      setMessage('Could not load products.');
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadProducts(search);
    }, 300);

    return () => clearTimeout(timer);
  }, [search]);

  const addToCart = async (productId) => {
    const user = JSON.parse(localStorage.getItem('user'));

    if (!user) {
      navigate('/login');
      return;
    }

    try {
      await api.post(
        '/cart/add',
        { productId, quantity: 1 },
        { params: { userId: user.userId } }
      );
      alert('Added to cart.');
    } catch (err) {
      alert(err.response?.data?.message || 'Could not add to cart.');
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
        <h2 className="section-title mb-0">Products</h2>
        <input
          className="form-control"
          style={{ maxWidth: 360 }}
          placeholder="Search by name or category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {message && <div className="alert alert-warning">{message}</div>}

      <div className="row g-3">
        {products.map((product) => (
          <div className="col-md-6 col-lg-4" key={product.productId}>
            <div className="card h-100">
              <img
                src={product.productUrl}
                alt={product.productName}
                className="card-img-top"
                style={{ height: '220px', objectFit: 'cover' }}
              />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{product.productName}</h5>
                <p className="text-soft small mb-2">{product.categoryName}</p>
                <p className="card-text flex-grow-1">{product.description}</p>

                <div className="d-flex justify-content-between align-items-center mb-3">
                  <strong>₹{product.price}</strong>
                  <span className={`badge ${product.availableQuantity > 0 ? 'bg-success' : 'bg-danger'}`}>
                    {product.availableQuantity > 0 ? `${product.availableQuantity} in stock` : 'Out of Stock'}
                  </span>
                </div>

                <div className="d-flex gap-2">
                  <Link to={`/products/${product.productId}`} className="btn btn-outline-dark btn-sm flex-fill">
                    View
                  </Link>
                  <button
                    className="btn btn-success btn-sm flex-fill"
                    disabled={product.availableQuantity <= 0}
                    onClick={() => addToCart(product.productId)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;
