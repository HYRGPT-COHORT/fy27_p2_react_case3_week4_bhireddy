import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="bg-white rounded-4 shadow-sm overflow-hidden">
      <div className="row align-items-center g-4">
        <div className="col-lg-6 ps-4 pe-4 py-4 py-md-5">
          <h1 className="section-title display-6 mb-3">Welcome to CartVerse..!</h1>
          <p className="lead text-soft mb-4">
            A place to discover what you need. Shop clothes,electronics and books.
      
          </p>

          <div className="d-flex gap-2 flex-wrap">
            <Link to="/products" className="btn btn-success">
              Browse Products
            </Link>
          </div>

          <div className="row mt-4 g-3">
            <div className="col-sm-4">
              <div className="bg-light rounded-4 p-3 h-100">
                <h6 className="mb-2">Easy Shopping</h6>
                <p className="text-soft mb-0 small">Find products quickly with simple search.</p>
              </div>
            </div>
            <div className="col-sm-4">
              <div className="bg-light rounded-4 p-3 h-100">
                <h6 className="mb-2">Quick Checkout</h6>
                <p className="text-soft mb-0 small">Add items to cart and purchase with ease.</p>
              </div>
            </div>
            <div className="col-sm-4">
              <div className="bg-light rounded-4 p-3 h-100">
                <h6 className="mb-2">Order History</h6>
                <p className="text-soft mb-0 small">View order details and stay updated on every purchase.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-6 pe-lg-4">
          <img
            src="/images/home-banner.jpg"
            alt="Online Shopping Banner"
            className="img-fluid w-100 rounded-4"
            style={{
              minHeight: '420px',
              objectFit: 'cover'
            }}
          />
        </div>
      </div>
    </div>
  );
}

export default Home;
