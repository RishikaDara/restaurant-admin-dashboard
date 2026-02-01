import { useState, useEffect } from "react";

function MenuModal({ isOpen, onClose, onSave, item }) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Appetizer");
  const [price, setPrice] = useState("");
  const [ingredients, setIngredients] = useState("");

  useEffect(() => {
    if (item) {
      setName(item.name || "");
      setCategory(item.category || "Appetizer");
      setPrice(item.price || "");
      setIngredients(item.ingredients ? item.ingredients.join(", ") : "");
    } else {
      setName("");
      setCategory("Appetizer");
      setPrice("");
      setIngredients("");
    }
  }, [item]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !price) {
      alert("Name and Price are required!");
      return;
    }

    const data = {
      name,
      category,
      price: Number(price),
      ingredients: ingredients.split(",").map(i => i.trim()).filter(Boolean),
    };

    onSave(data);
  };

  if (!isOpen) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: 0, left: 0,
        width: "100%", height: "100%",
        backgroundColor: "rgba(0,0,0,0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1000
      }}
    >
      <div
        style={{
          backgroundColor: "#fff",
          padding: "20px",
          borderRadius: "8px",
          width: "400px",
          maxHeight: "90vh",
          overflowY: "auto"
        }}
      >
        <h3>{item ? "Edit Menu Item" : "Add Menu Item"}</h3>
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <label>
            Name:
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              style={{ width: "100%", padding: "6px" }}
            />
          </label>

          <label>
            Category:
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              style={{ width: "100%", padding: "6px" }}
            >
              <option>Appetizer</option>
              <option>Main Course</option>
              <option>Dessert</option>
              <option>Beverage</option>
            </select>
          </label>

          <label>
            Price:
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
              style={{ width: "100%", padding: "6px" }}
            />
          </label>

          <label>
            Ingredients (comma separated):
            <input
              type="text"
              value={ingredients}
              onChange={(e) => setIngredients(e.target.value)}
              style={{ width: "100%", padding: "6px" }}
            />
          </label>

          <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px", marginTop: "10px" }}>
            <button type="button" onClick={onClose} style={{ padding: "6px 12px" }}>Cancel</button>
            <button type="submit" style={{ padding: "6px 12px" }}>{item ? "Update" : "Add"}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default MenuModal;
