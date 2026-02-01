import { useState, useEffect } from "react";
import MenuCardComponent from "../components/MenuCardComponent";
import OrderRowComponent from "../components/OrderRowComponent";
import useDebounceHook from "../hooks/useDebounceHook";
import {
  fetchMenuItems,
  createMenuItem,
  toggleMenuAvailability,
  deleteMenuItem
} from "../api/menuApi";
import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

function DashboardPage() {
  const [menuItems, setMenuItems] = useState([]);
  const [orders, setOrders] = useState([]);
  const [searchText, setSearchText] = useState("");
  const debouncedSearch = useDebounceHook(searchText, 500);

  // New state for Add Menu Form
  const [showForm, setShowForm] = useState(false);
  const [newMenu, setNewMenu] = useState({
    name: "",
    category: "Appetizer",
    price: "",
    description: "",
    ingredients: ""
  });

  // Fetch menu and orders
  const fetchMenu = async () => {
    try {
      const data = await fetchMenuItems();
      setMenuItems(data);
    } catch (err) {
      console.error("Error fetching menu:", err);
    }
  };

  const fetchOrders = async () => {
    try {
      const res = await axios.get(`${API_URL}/orders`);
      setOrders(res.data);
    } catch (err) {
      console.error("Error fetching orders:", err);
    }
  };

  useEffect(() => {
    fetchMenu();
    fetchOrders();
  }, []);

  // Filter menu items by search
  const filteredMenu = menuItems.filter(item =>
    item.name.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  // Handle input changes for add menu form
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewMenu(prev => ({ ...prev, [name]: value }));
  };

  // Submit new menu item
  const handleAddMenu = async (e) => {
    e.preventDefault();
    if (!newMenu.name || !newMenu.category || !newMenu.price) {
      return alert("Name, Category, and Price are required");
    }

    try {
      const ingredientsArray = newMenu.ingredients
        .split(",")
        .map(i => i.trim())
        .filter(i => i);
      await createMenuItem({
        name: newMenu.name,
        category: newMenu.category,
        price: parseFloat(newMenu.price),
        description: newMenu.description,
        ingredients: ingredientsArray
      });
      setNewMenu({
        name: "",
        category: "Appetizer",
        price: "",
        description: "",
        ingredients: ""
      });
      setShowForm(false);
      fetchMenu(); // Refresh list
    } catch (err) {
      console.error("Error adding menu item:", err);
    }
  };

  // Toggle availability
  const handleToggleAvailability = async (id) => {
    try {
      await toggleMenuAvailability(id);
      fetchMenu();
    } catch (err) {
      console.error("Error toggling availability:", err);
    }
  };

  // Delete menu item
  const handleDeleteMenu = async (id) => {
    if (!window.confirm("Are you sure you want to delete this menu item?")) return;
    try {
      await deleteMenuItem(id);
      fetchMenu();
    } catch (err) {
      console.error("Error deleting menu item:", err);
    }
  };

  return (
    <div className="container">
      <h2>Menu</h2>

      <div style={{ marginBottom: "16px" }}>
        <input
          type="text"
          placeholder="Search menu..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          style={{ padding: "8px", width: "250px", marginRight: "8px" }}
        />
        <button onClick={() => setShowForm(!showForm)} style={{ padding: "8px 12px" }}>
          {showForm ? "Cancel" : "+ Add Menu Item"}
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleAddMenu}
          style={{
            marginBottom: "16px",
            padding: "12px",
            border: "1px solid #ccc",
            borderRadius: "6px"
          }}
        >
          <div style={{ marginBottom: "8px" }}>
            <input
              type="text"
              name="name"
              placeholder="Menu Name"
              value={newMenu.name}
              onChange={handleInputChange}
              required
              style={{ padding: "6px", width: "200px", marginRight: "8px" }}
            />
            <select
              name="category"
              value={newMenu.category}
              onChange={handleInputChange}
              style={{ padding: "6px", marginRight: "8px" }}
            >
              <option>Appetizer</option>
              <option>Main Course</option>
              <option>Dessert</option>
              <option>Beverage</option>
            </select>
            <input
              type="number"
              name="price"
              placeholder="Price"
              value={newMenu.price}
              onChange={handleInputChange}
              required
              style={{ padding: "6px", width: "100px" }}
            />
          </div>

          <div style={{ marginBottom: "8px" }}>
            <input
              type="text"
              name="description"
              placeholder="Description"
              value={newMenu.description}
              onChange={handleInputChange}
              style={{ padding: "6px", width: "420px" }}
            />
          </div>

          <div style={{ marginBottom: "8px" }}>
            <input
              type="text"
              name="ingredients"
              placeholder="Ingredients (comma separated)"
              value={newMenu.ingredients}
              onChange={handleInputChange}
              style={{ padding: "6px", width: "420px" }}
            />
          </div>

          <button type="submit" style={{ padding: "8px 12px" }}>
            Add Menu Item
          </button>
        </form>
      )}

      <div className="menu-grid">
        {filteredMenu.length > 0 ? (
          filteredMenu.map(item => (
            <div key={item._id} style={{ position: "relative" }}>
              <MenuCardComponent item={item} />
              <button
                onClick={() => handleToggleAvailability(item._id)}
                style={{ position: "absolute", top: 0, right: 0 }}
              >
                {item.isAvailable ? "Available" : "Unavailable"}
              </button>
              <button
                onClick={() => handleDeleteMenu(item._id)}
                style={{ position: "absolute", bottom: 0, right: 0 }}
              >
                Delete
              </button>
            </div>
          ))
        ) : (
          <p>No menu items found.</p>
        )}
      </div>

      <h2>Orders</h2>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Customer</th>
            <th>Item</th>
            <th>Amount</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {orders.map(order => (
            <OrderRowComponent key={order._id} order={order} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default DashboardPage;



