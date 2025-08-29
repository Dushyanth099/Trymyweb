import { useEffect, useState } from "react";
import axios from "axios";

function AdminView() {
  const [forms, setForms] = useState([]);
  const [editingForm, setEditingForm] = useState(null);
  const [editData, setEditData] = useState({
    name: "",
    dateOfBirth: "",
    place: "",
    phoneNumber: "",
    emailId: "",
  });

  // Fetch all forms
  const fetchForms = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/form");
      setForms(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchForms();
  }, []);

  // Handle delete
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this form?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/form/${id}`);
      fetchForms(); // refresh list
    } catch (err) {
      alert("Error deleting form");
    }
  };

  // Handle update (start editing)
  const startEdit = (form) => {
    setEditingForm(form._id);
    setEditData({
      name: form.name,
      dateOfBirth: form.dateOfBirth?.split("T")[0] || "",
      place: form.place,
      phoneNumber: form.phoneNumber,
      emailId: form.emailId,
    });
  };

  // Handle update submit
  const handleUpdate = async (id) => {
    try {
      await axios.put(`http://localhost:5000/api/form/${id}`, editData);
      setEditingForm(null);
      fetchForms();
    } catch (err) {
      alert("Error updating form");
    }
  };

  return (
    <div className="container my-5">
      <h2 className="text-center mb-4 fw-bold text-primary">
        All User Forms (Admin)
      </h2>

      <div className="row g-4">
        {forms.map((f) => (
          <div key={f._id} className="col-12 col-md-6">
            <div className="card shadow-sm border-0 rounded-3 h-100">
              <div className="card-body">
                {editingForm === f._id ? (
                  <>
                    {/* Edit Form */}
                    <input
                      className="form-control mb-2"
                      value={editData.name}
                      onChange={(e) =>
                        setEditData({ ...editData, name: e.target.value })
                      }
                      placeholder="Name"
                    />
                    <input
                      className="form-control mb-2"
                      type="date"
                      value={editData.dateOfBirth}
                      onChange={(e) =>
                        setEditData({
                          ...editData,
                          dateOfBirth: e.target.value,
                        })
                      }
                    />
                    <input
                      className="form-control mb-2"
                      value={editData.place}
                      onChange={(e) =>
                        setEditData({ ...editData, place: e.target.value })
                      }
                      placeholder="Place"
                    />
                    <input
                      className="form-control mb-2"
                      value={editData.phoneNumber}
                      onChange={(e) =>
                        setEditData({
                          ...editData,
                          phoneNumber: e.target.value,
                        })
                      }
                      placeholder="Phone Number"
                    />
                    <input
                      className="form-control mb-3"
                      type="email"
                      value={editData.emailId}
                      onChange={(e) =>
                        setEditData({ ...editData, emailId: e.target.value })
                      }
                      placeholder="Email ID"
                    />
                    <div className="d-flex gap-2">
                      <button
                        className="btn btn-success btn-sm"
                        onClick={() => handleUpdate(f._id)}
                      >
                        Save
                      </button>
                      <button
                        className="btn btn-secondary btn-sm"
                        onClick={() => setEditingForm(null)}
                      >
                        Cancel
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    {/* View Mode */}
                    <h5 className="card-title">{f.name}</h5>
                    <p className="mb-1">
                      <strong>DOB:</strong> {f.dateOfBirth?.split("T")[0]}
                    </p>
                    <p className="mb-1">
                      <strong>Place:</strong> {f.place}
                    </p>
                    <p className="mb-1">
                      <strong>Phone:</strong> {f.phoneNumber}
                    </p>
                    <p className="mb-3">
                      <strong>Email:</strong> {f.emailId}
                    </p>

                    {/* Images */}
                    <div className="d-flex gap-2 flex-wrap mb-3">
                      {f.photo && (
                        <img
                          src={`http://localhost:5000/${f.photo}`}
                          alt="user"
                          className="rounded border"
                          width="100"
                        />
                      )}
                      {f.aadhaarImage && (
                        <img
                          src={`http://localhost:5000/${f.aadhaarImage}`}
                          alt="aadhaar"
                          className="rounded border"
                          width="100"
                        />
                      )}
                      {f.panImage && (
                        <img
                          src={`http://localhost:5000/${f.panImage}`}
                          alt="pan"
                          className="rounded border"
                          width="100"
                        />
                      )}
                    </div>

                    {/* Buttons */}
                    <div className="d-flex gap-2">
                      <button
                        className="btn btn-primary btn-sm"
                        onClick={() => startEdit(f)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(f._id)}
                      >
                        Delete
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdminView;
