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
    <div style={{ maxWidth: "800px", margin: "auto" }}>
      <h2>All User Forms (Admin)</h2>

      {forms.map((f) => (
        <div
          key={f._id}
          style={{
            border: "1px solid gray",
            margin: "10px",
            padding: "10px",
            borderRadius: "8px",
          }}
        >
          {editingForm === f._id ? (
            <>
              <input
                value={editData.name}
                onChange={(e) =>
                  setEditData({ ...editData, name: e.target.value })
                }
                placeholder="Name"
              />
              <input
                type="date"
                value={editData.dateOfBirth}
                onChange={(e) =>
                  setEditData({ ...editData, dateOfBirth: e.target.value })
                }
              />
              <input
                value={editData.place}
                onChange={(e) =>
                  setEditData({ ...editData, place: e.target.value })
                }
                placeholder="Place"
              />
              <input
                value={editData.phoneNumber}
                onChange={(e) =>
                  setEditData({ ...editData, phoneNumber: e.target.value })
                }
                placeholder="Phone Number"
              />
              <input
                type="email"
                value={editData.emailId}
                onChange={(e) =>
                  setEditData({ ...editData, emailId: e.target.value })
                }
                placeholder="Email ID"
              />
              <button onClick={() => handleUpdate(f._id)}>Save</button>
              <button onClick={() => setEditingForm(null)}>Cancel</button>
            </>
          ) : (
            <>
              <h3>{f.name}</h3>
              <p>DOB: {f.dateOfBirth?.split("T")[0]}</p>
              <p>Place: {f.place}</p>
              <p>Phone: {f.phoneNumber}</p>
              <p>Email: {f.emailId}</p>

              {f.photo && (
                <img
                  src={`http://localhost:5000/${f.photo}`}
                  alt="user"
                  width="100"
                />
              )}
              {f.aadhaarImage && (
                <img
                  src={`http://localhost:5000/${f.aadhaarImage}`}
                  alt="aadhaar"
                  width="100"
                />
              )}
              {f.panImage && (
                <img
                  src={`http://localhost:5000/${f.panImage}`}
                  alt="pan"
                  width="100"
                />
              )}

              <br />
              <button onClick={() => startEdit(f)}>Edit</button>
              <button onClick={() => handleDelete(f._id)}>Delete</button>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

export default AdminView;
