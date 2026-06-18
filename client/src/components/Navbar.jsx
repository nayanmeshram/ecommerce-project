import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useContext(AuthContext);

  const { cart } = useContext(CartContext);

  return (
    <div className="flex justify-between items-center px-10 py-4 shadow-md">
      <Link to="/">
        <h1 className="text-2xl font-bold">E-Commerce</h1>
      </Link>

      <div className="flex gap-5">
        <Link to="/">Home</Link>

        <Link to="/cart">Cart ({cart.length})</Link>

        {user?.role === "admin" && <Link to="/admin">Admin</Link>}

        {user ? (
          <>
            <span>Hello, {user.name}</span>

            <button
              onClick={() => {
                logout();
                window.location.href = "/login";
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>

            <Link to="/signup">Signup</Link>
          </>
        )}
        <Link to="/orders">Orders</Link>

        <Link to="/admin/orders">Manage Orders</Link>
      </div>
    </div>
  );
}

export default Navbar;
