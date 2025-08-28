import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Sign() {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    role: "user",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:5000/api/User/signup",
        formData
      );
      alert(res.data.message);
      navigate("/login");
    } catch (err) {
      alert(err.response?.data?.message || "Error occurred");
    }
  };

  return (
    <div className="container-fluid min-vh-100 min-vw-100 -flex justify-content-center align-items-center bg-light">
      <div className="col-12 col-sm-8 col-md-6 col-lg-4">
        <div className="card shadow-lg border-0 rounded-4">
          <div className="card-body p-4 p-md-5">
            <h2 className="text-center mb-4 fw-bold text-primary">
              Create Account
            </h2>
            <form onSubmit={handleSubmit}>
              {/* Username */}
              <div className="mb-3">
                <label htmlFor="username" className="form-label">
                  Username
                </label>
                <input
                  type="text"
                  className="form-control rounded-3"
                  id="username"
                  name="username"
                  placeholder="Enter username"
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Password */}
              <div className="mb-3">
                <label htmlFor="password" className="form-label">
                  Password
                </label>
                <input
                  type="password"
                  className="form-control rounded-3"
                  id="password"
                  name="password"
                  placeholder="Enter password"
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Role */}
              <div className="mb-4">
                <label htmlFor="role" className="form-label">
                  Account Type
                </label>
                <select
                  className="form-select rounded-3"
                  id="role"
                  name="role"
                  onChange={handleChange}
                >
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                </select>
              </div>

              {/* Submit button */}
              <button
                type="submit"
                className="btn btn-primary w-100 py-2 rounded-3 fw-semibold"
              >
                Sign Up
              </button>

              {/* Login link */}
              <div className="text-center mt-3">
                <p className="mb-0">
                  Already have an account?{" "}
                  <Link
                    to="/login"
                    className="text-decoration-none fw-semibold"
                  >
                    Log In
                  </Link>
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Sign;
