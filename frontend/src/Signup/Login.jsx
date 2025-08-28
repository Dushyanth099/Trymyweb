import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
function Login({ setUser }) {
  const [formData, setFormData] = useState({ username: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:5000/api/user/login",
        formData
      );

      alert(res.data.message);

      // Save user info in state
      const loggedInUser = { role: res.data.role, userId: res.data.userId };
      setUser(loggedInUser);

      // ✅ Redirect based on role
      if (res.data.role === "user") {
        navigate("/user");
      } else if (res.data.role === "admin") {
        navigate("/admin");
      }
    } catch (err) {
      alert(err.response?.data?.message || "Error occurred");
    }
  };

  return (
    <div className="container d-flex align-items-center justify-content-center vh-100">
      <div className="card shadow p-4" style={{ width: "400px" }}>
        <h2 className="text-center mb-4">Login</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Username</label>
            <input
              name="username"
              type="text"
              className="form-control"
              placeholder="Enter your username"
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              name="password"
              type="password"
              className="form-control"
              placeholder="Enter your password"
              onChange={handleChange}
              required
            />
          </div>
          <button type="submit" className="btn btn-primary w-100">
            Login
          </button>
        </form>
        {/* Login link */}
        <div className="text-center mt-3">
          <p className="mb-0">
            Create Account?{" "}
            <Link to="/signUp" className="text-decoration-none fw-semibold">
              Click here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
