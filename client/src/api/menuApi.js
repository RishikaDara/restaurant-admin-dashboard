import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

// Fetch all menu items
export const fetchMenuItems = async () => {
  try {
    const res = await axios.get(`${API_URL}/menu`);
    return res.data;
  } catch (err) {
    console.error("Error fetching menu items:", err.response?.data || err.message);
    return [];
  }
};

// Search menu items
export const searchMenuItems = async (query) => {
  try {
    const res = await axios.get(`${API_URL}/menu/search?q=${query}`);
    return res.data;
  } catch (err) {
    console.error("Error searching menu items:", err.response?.data || err.message);
    return [];
  }
};

// Create menu item
export const createMenuItem = async (item) => {
  try {
    const res = await axios.post(`${API_URL}/menu`, item, {
      headers: { "Content-Type": "application/json" }
    });
    return res.data;
  } catch (err) {
    console.error("Error creating menu item:", err.response?.data || err.message);
    throw err; // re-throw to handle in UI
  }
};

// Update menu item availability
export const toggleMenuAvailability = async (id) => {
  try {
    const res = await axios.patch(`${API_URL}/menu/${id}/availability`, {}, {
      headers: { "Content-Type": "application/json" }
    });
    return res.data;
  } catch (err) {
    console.error("Error toggling availability:", err.response?.data || err.message);
    throw err;
  }
};

// Delete menu item
export const deleteMenuItem = async (id) => {
  try {
    const res = await axios.delete(`${API_URL}/menu/${id}`);
    return res.data;
  } catch (err) {
    console.error("Error deleting menu item:", err.response?.data || err.message);
    throw err;
  }
};



