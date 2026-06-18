import { useEffect, useState } from "react";
import API from "../services/api";  

function Orders() {
     const [orders, setOrders] = useState([]);

     useEffect(() => {
        const fetchOrders = async () => {
            const token = localStorage.getItem("token");

            const res = await API.get("/orders/my-orders", {
                headers: {
                    authorization: token,
                },
            }
        );
            setOrders(res.data);
            console.log(res.data);
        }
        fetchOrders();
     }, []);

     return (
         <div className="p-10">

            <h1 className="text-3xl font-bold mb-5">
                My Orders
            </h1>

                {orders.map((order) => (
                    <div key={order.id}
                    className="border p-4   rounded mb-4"
                    >
                        <h2 className="text-xl font-semibold mb-2">
                            Order ID: {order.id}
                        </h2>
                        <p>Total Amount: ${order.total_amount}</p>
                        <p>Status:
                            {order.status}
                        </p>
                    </div>
                ))}


         </div>
     )

}

export default Orders;