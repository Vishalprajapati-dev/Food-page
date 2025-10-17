import React from "react";
import MenuItem from "./MenuItem.jsx";
import "./Menu.css";

export default function Menu() {
  const items = [
    {
      id: 1,
      name: "Hamburger",
      price: 200,
      image: "https://images.unsplash.com/photo-1550547660-d9450f859349",
    },
    {
      id: 2,
      name: "Fries",
      price: 100,
      image: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZnJpZXN8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600",
    },
    {
      id: 3,
      name: "Coke",
      price: 50,
      image: "https://images.unsplash.com/photo-1592892111425-15e04305f961?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGNva2V8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600",
    },
    {
      id: 4,
      name: "Pepsi",
      price: 50,
      image: "https://images.unsplash.com/photo-1646122042791-657527e8aee5?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHBlcHNpfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600",
    },
  ];

  return (
    <section className="menu-section">
      <header className="menu-header">
        <h2>🍴 Food's Restaurant</h2>
      </header>

      <div className="menu-grid">
        {items.map((item) => (
          <MenuItem key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
