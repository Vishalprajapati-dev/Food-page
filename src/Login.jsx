import React from "react";
import "./Login.css";

const Login = () => {
  return (
    <div className="login-page">
      <nav className="navbar">
        <h2>🍴 Foot's Restaurant</h2>
        <div className="nav-links">
          <a href="#">Sign</a>
          <a href="#">Login</a>
        </div>
      </nav>

      <div className="login-container">
        <div className="login-card">
          <h2>Login</h2>
          <form>
            
            <label style={{color: "black"}}>Email Address</label>
            <input type="email" placeholder="Enter your email" />
            <label style={{color: "black"}}>Password</label>
            <input type="password" placeholder="Enter your password" />
            <button type="submit">Login</button>

            <p className="register-link">
              If not registered, please <a href="#">Register!</a>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
