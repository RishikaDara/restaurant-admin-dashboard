function OrderRowComponent({ order }) {
  // Combine all item names with quantity
  const itemList = order.items
    .map(i => `${i.menuItem?.name || i.item} x${i.quantity}`)
    .join(", ");

  return (
    <tr>
      <td style={{ padding: "8px", borderBottom: "1px solid #ccc" }}>{order.orderNumber || order._id}</td>
      <td style={{ padding: "8px", borderBottom: "1px solid #ccc" }}>{order.customerName || order.customer}</td>
      <td style={{ padding: "8px", borderBottom: "1px solid #ccc" }}>{itemList}</td>
      <td style={{ padding: "8px", borderBottom: "1px solid #ccc" }}>₹{order.totalAmount || order.amount}</td>
      <td style={{ padding: "8px", borderBottom: "1px solid #ccc" }}>{order.status}</td>
    </tr>
  );
}

export default OrderRowComponent;




