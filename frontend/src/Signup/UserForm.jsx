import { useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";

function FormPage() {
  const [formData, setFormData] = useState({
    name: "",
    dateOfBirth: "",
    place: "",
    phoneNumber: "",
    emailId: "",
  });
  const [files, setFiles] = useState({
    photo: null,
    aadhaarImage: null,
    panImage: null,
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setFiles({ ...files, [e.target.name]: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    Object.entries(formData).forEach(([key, value]) => data.append(key, value));
    Object.entries(files).forEach(([key, value]) => {
      if (value) data.append(key, value);
    });

    try {
      const res = await axios.post("http://localhost:5000/api/form", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert(res.data.message);
    } catch (err) {
      alert(err.response?.data?.message || "Error");
    }
  };

  return (
    <div className="container-fluid min-vh-100 d-flex justify-content-center align-items-center bg-light">
      <div
        className="card shadow-lg border-0 rounded-4"
        style={{ maxWidth: "600px", width: "100%" }}
      >
        <div className="card-body p-4 p-md-5">
          <h2 className="text-center mb-4 fw-bold text-primary">Create Form</h2>
          <form onSubmit={handleSubmit}>
            {/* Name */}
            <div className="mb-3">
              <label className="form-label fw-semibold">Name</label>
              <input
                type="text"
                className="form-control form-control-lg"
                name="name"
                placeholder="Enter your name"
                onChange={handleChange}
                required
              />
            </div>

            {/* DOB */}
            <div className="mb-3">
              <label className="form-label fw-semibold">Date of Birth</label>
              <input
                type="date"
                className="form-control form-control-lg"
                name="dateOfBirth"
                onChange={handleChange}
                required
              />
            </div>

            {/* Place */}
            <div className="mb-3">
              <label className="form-label fw-semibold">Place</label>
              <input
                type="text"
                className="form-control form-control-lg"
                name="place"
                placeholder="Enter your place"
                onChange={handleChange}
                required
              />
            </div>

            {/* Phone */}
            <div className="mb-3">
              <label className="form-label fw-semibold">Phone Number</label>
              <input
                type="tel"
                className="form-control form-control-lg"
                name="phoneNumber"
                placeholder="Enter your phone number"
                onChange={handleChange}
                required
              />
            </div>

            {/* Email */}
            <div className="mb-3">
              <label className="form-label fw-semibold">Email ID</label>
              <input
                type="email"
                className="form-control form-control-lg"
                name="emailId"
                placeholder="Enter your email"
                onChange={handleChange}
                required
              />
            </div>

            {/* Uploads */}
            <div className="mb-3">
              <label className="form-label fw-semibold">Upload Photo</label>
              <input
                className="form-control"
                type="file"
                name="photo"
                onChange={handleFileChange}
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Upload Aadhaar</label>
              <input
                className="form-control"
                type="file"
                name="aadhaarImage"
                onChange={handleFileChange}
              />
            </div>

            <div className="mb-4">
              <label className="form-label fw-semibold">Upload PAN</label>
              <input
                className="form-control"
                type="file"
                name="panImage"
                onChange={handleFileChange}
              />
            </div>

            {/* Submit */}
            <div className="text-center">
              <button
                type="submit"
                className="btn btn-primary w-100 py-2 fw-semibold rounded-3"
              >
                Submit
              </button>
            </div>
          </form>

          {/* Links */}
          <div className="d-flex justify-content-center gap-3 mt-4">
            <Link
              to="/login"
              className="btn btn-outline-primary px-4 rounded-3"
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="btn btn-outline-success px-4 rounded-3"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FormPage;
