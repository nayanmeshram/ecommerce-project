import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { Navigate } from "react-router-dom";

import API from "../services/api";
import { AuthContext } from "../context/AuthContext";

function Login() {
  const token = localStorage.getItem("token");

  if (token) {
    return <Navigate to="/" />;
  }
  const navigate = useNavigate();
  const [ error, setError ] = useState("");

  const { login } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/auth/login", formData);

      setError("");

      login(res.data.user, res.data.token);
      navigate("/");
    } catch (error) {

      setError(error.response.data.message || "Invalid email or password");

      console.log("Full Error:", error);
      console.log("Response:", error.response);
      console.log("Data:", error.response?.data);
    }
  };

  return (
    <div className="p-10 max-w-md mx-auto">
      <h1 className="text-3xl font-bold mb-5">Login Page</h1>

      <form onSubmit={handleSubmit} className="space-y-4">


          
        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
          className="border p-2 w-full"
        />
        {error && <p className="text-red-500"> {error}</p>}
        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          className="border p-2 w-full"
        />

        <button className="bg-black text-white px-5 py-2">Login</button>
      </form>
    </div>
  );
}

export default Login;
