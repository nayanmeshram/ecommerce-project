import { useEffect, useState } from "react";

import API from "../services/api";

function AdminOrders() {
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    const token = localStorage.getItem("token");

    const res = await API.get(
      "/orders/all",

      {
        headers: {
          authorization: token,
        },
      },
    );
    setOrders(res.data);
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const updateStatus = async (id, status) => {
    const token = localStorage.getItem("token");

    await API.put(
      `/orders/status/${id}`,
      { status },
      {
        headers: {
          authorization: token,
        },
      },
    );
    fetchOrders();
  };

  return (
    <div className="p-10">
      <h1 className="text-4xl font-bold mb-10">Admin Orders</h1>
      {orders.map((order) => (
        <div key={order.id} className="border p-5 mb-5">
          <h2>Order #{order.id}</h2>

          <p>customer : {order.name}</p>

          <p>Email : {order.email}</p>

          <p>Amount : ₹{order.total_amount}</p>

          <p>Status : {order.status}</p>

          <select
            value={order.status}
            onChange={(e) => updateStatus(order.id, e.target.value)}
            className="
                border
                p-2
                mt-3
              "
          >
            <option>Pending</option>

            <option>Processing</option>

            <option>Shipped</option>

            <option>Delivered</option>
          </select>
        </div>
      ))}
    </div>
  );
}

export default AdminOrders;
