import React from 'react';
import './CheckOut.css';

const CheckOut = () => {
  return (
    <div className="checkout-container">
      <nav className="navbar">
        <h1>🍴 Food's Restaurant</h1>
      </nav>

      <main className="checkout-box">
        <h2 style={{color: "black"}}>Checkout</h2>
        <p style={{color: "black"}}>Thank you for your order.</p>
      </main>
    </div>
  );
};

export default CheckOut;
