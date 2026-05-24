import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Jobs from "./pages/Jobs";
import MyApplications from "./pages/MyApplications";
import AdminApplications from "./pages/AdminApplications";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/";
  };

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "null");

  return (
    <BrowserRouter>
      <div style={{ padding: "20px" }}>
        <nav className="navbar">
          {!token && <Link to="/">Login</Link>}
          {!token && <Link to="/signup">Signup</Link>}

          {token && <Link to="/jobs">Jobs</Link>}

          {token && user?.role === "student" && (
            <Link to="/applications">My Applications</Link>
          )}

          {token && user?.role === "admin" && (
            <>
              <Link to="/admin/applications">Admin Applications</Link>
              <Link to="/dashboard">Dashboard</Link>
            </>
          )}

          {token && (
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          )}
        </nav>

        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          <Route
            path="/jobs"
            element={
              <ProtectedRoute>
                <Jobs />
              </ProtectedRoute>
            }
          />

          <Route
            path="/applications"
            element={
              <ProtectedRoute allowedRoles={["student"]}>
                <MyApplications />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/applications"
            element={
              <ProtectedRoute allowedRoles={["admin", "recruiter"]}>
                <AdminApplications />
              </ProtectedRoute>
            }
          />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute allowedRoles={["admin", "recruiter"]}>
                <Dashboard />
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;