// src/components/MenuCardComponent.jsx
import React from "react";

function MenuCardComponent({ item }) {
  return (
    <div
      className="menu-card"
      style={{
        border: "1px solid #ccc",
        borderRadius: "8px",
        padding: "12px",
        margin: "8px",
        width: "200px",
        boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
        position: "relative",
        backgroundColor: "#fff",
      }}
    >
      <h3 style={{ marginBottom: "4px" }}>{item.name}</h3>
      <p style={{ fontWeight: "bold", marginBottom: "4px" }}>₹{item.price}</p>
      <small style={{ color: "#555", marginBottom: "8px", display: "block" }}>
        {item.category}
      </small>
      {item.description && (
        <p style={{ fontSize: "14px", marginBottom: "6px", color: "#333" }}>
          {item.description}
        </p>
      )}
      {item.ingredients && item.ingredients.length > 0 && (
        <p style={{ fontSize: "12px", color: "#777" }}>
          Ingredients: {item.ingredients.join(", ")}
        </p>
      )}
      <div
        style={{
          position: "absolute",
          top: "8px",
          right: "8px",
          fontSize: "12px",
          padding: "4px 6px",
          borderRadius: "4px",
          backgroundColor: item.isAvailable ? "#4caf50" : "#f44336",
          color: "#fff",
        }}
      >
        {item.isAvailable ? "Available" : "Unavailable"}
      </div>
    </div>
  );
}

export default MenuCardComponent;



