import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000/api/orders";

// Fetch all orders
export const fetchOrders = async () => {
  const res = await axios.get(API_URL);
  return res.data;
};

// Update order status
export const updateOrderStatus = async (orderId, status) => {
  const res = await axios.patch(`${API_URL}/${orderId}/status`, { status });
  return res.data;
};
