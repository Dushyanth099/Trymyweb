import { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Sign from "./Signup/Sign";

import Login from "./Signup/Login";
import UserForm from "./Signup/UserForm";
import AdminView from "./Signup/AdminView";

function App() {
  const [user, setUser] = useState(null); // keep user state in memory only

  return (
    <Router>
      <Routes>
        {/* Default route should open signup first */}
        <Route path="/" element={<Sign setUser={setUser} />} />

        {/* Public routes */}
        <Route path="/signup" element={<Sign setUser={setUser} />} />
        <Route path="/login" element={<Login setUser={setUser} />} />

        {/* Protected routes */}
        <Route
          path="/user"
          element={
            user?.role === "user" ? (
              <UserForm userId={user.userId} />
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        <Route
          path="/admin"
          element={
            user?.role === "admin" ? <AdminView /> : <Navigate to="/login" />
          }
        />

        {/* 404 fallback */}
        <Route path="*" element={<h2>404 - Page Not Found</h2>} />
      </Routes>
    </Router>
  );
}

export default App;
