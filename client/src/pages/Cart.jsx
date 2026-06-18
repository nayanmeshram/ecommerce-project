import { useContext } from "react";

import { CartContext } from "../context/CartContext";
import API from "../services/api";

function Cart() {
  const { cart, increaseQty, decreaseQty, removeFromCart, clearCart } =
    useContext(CartContext);

  // TOTAL PRICE
  const total = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,

    0,
  );

  const handleCheckout = async () => {
    try {
      const token = localStorage.getItem("token");

      const totalAmount = cart.reduce(
        (acc, item) => acc + item.price * item.quantity,
        0,
      );

      const orderData = {
        totalAmount,
        items: cart,
      };

      await API.post("/orders/place", orderData, {
        headers: {
          Authorization: token,
        },
      });

      alert("Order placed successfully!");
      clearCart();
      
    } catch (error) {
      console.log(error);

      alert("Checkout failed");
    }
  };
  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-10">Cart Page</h1>

      {cart.length === 0 ? (
        <h2>Your Cart is Empty</h2>
      ) : (
        <div className="space-y-6">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-5 border p-5 rounded"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-32 h-32 object-cover"
              />

              <div className="flex-1">
                <h2 className="text-2xl font-bold">{item.title}</h2>

                <p>₹ {item.price}</p>

                <div className="flex gap-3 items-center mt-3">
                  <button
                    onClick={() => decreaseQty(item.id)}
                    className="bg-gray-200 px-3 py-1"
                  >
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() => increaseQty(item.id)}
                    className="bg-gray-200 px-3 py-1"
                  >
                    +
                  </button>
                </div>
              </div>

              <button
                onClick={() => removeFromCart(item.id)}
                className="bg-red-500 text-white px-4 py-2 rounded"
              >
                Remove
              </button>
            </div>
          ))}

          <div className="mt-10">
            <h1 className="text-3xl font-bold">Total: ₹ {total}</h1>
          </div>

          <button
            onClick={handleCheckout}
            className="bg-green-600 text-white px-6 py-3 rounded mt-5"
          >
            Place Order
          </button>
        </div>
      )}
    </div>
  );
}

export default Cart;
