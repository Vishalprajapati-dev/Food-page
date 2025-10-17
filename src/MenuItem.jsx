import React, { useState } from "react";
import "./MenuItem.css";

export default function MenuItem({ item }) {
  const [count, setCount] = useState(0);

  return (
    <div className="menu-card">
      <img src={item.image} alt={item.name} className="food-img" />
      <div className="menu-info">
        <h3>{item.name}</h3>
        <p>Price: ₹{item.price}</p>
        <div className="button-group">
          <button onClick={() => setCount(count + 1)}>+</button>
          <span>{count}</span>
          <button onClick={() => setCount(count > 0 ? count - 1 : 0)}>-</button>
        </div>
      </div>
    </div>
  );
}
