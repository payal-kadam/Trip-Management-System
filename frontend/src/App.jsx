import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, NavLink, Navigate } from "react-router-dom";
import { Car, Calendar, PlusCircle, List, LogOut, LogIn, UserPlus, User } from "lucide-react";
import api from "./api";
import PassengerList from "./pages/PassengerList";
import AddPassenger from "./pages/AddPassenger";
import EditPassenger from "./pages/EditPassenger";
import CalendarView from "./pages/CalendarView";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ViewPassenger from "./pages/ViewPassenger";

function ProtectedRoute({ user, loading, children }) {
  if (loading) return <div className="main-content">Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      setLoading(false);
      return;
    }
    api.get("/current-user")
      .then((res) => setUser(res.data.user))
      .catch(() => {
        localStorage.removeItem("token");
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  return (
    <BrowserRouter>
      <div className="app-layout">
        {/* Left Sidebar */}
        <aside className="sidebar">
          <div className="sidebar-top">
            <div className="sidebar-brand">
              <Car size={26} className="brand-icon" />
              <span>TripManager</span>
            </div>

            {user && (
              <nav className="sidebar-nav">
                <NavLink to="/" end className={({ isActive }) => (isActive ? "sidebar-link active" : "sidebar-link")}>
                  <List size={19} /> All Trips
                </NavLink>
                <NavLink to="/calendar" className={({ isActive }) => (isActive ? "sidebar-link active" : "sidebar-link")}>
                  <Calendar size={19} /> Calendar
                </NavLink>
                <NavLink to="/new" className={({ isActive }) => (isActive ? "sidebar-link active" : "sidebar-link")}>
                  <PlusCircle size={19} /> Add Trip
                </NavLink>
              </nav>
            )}
          </div>

          <div className="sidebar-bottom">
            {user ? (
              <>
                <div className="user-profile">
                  <div className="user-avatar"><User size={18} /></div>
                  <div className="user-info">
                    <span className="user-name">{user.username}</span>
                    <span className="user-email">{user.email}</span>
                  </div>
                </div>
                <button onClick={handleLogout} className="btn btn-danger sidebar-btn">
                  <LogOut size={17} /> Logout
                </button>
              </>
            ) : (
              <div className="sidebar-auth-btns">
                <NavLink to="/login" className="btn btn-primary sidebar-btn">
                  <LogIn size={17} /> Login
                </NavLink>
                <NavLink to="/signup" className="btn btn-outline sidebar-btn">
                  <UserPlus size={17} /> Sign Up
                </NavLink>
              </div>
            )}
          </div>
        </aside>

        {/* Right Main Content */}
        <main className="main-content">
          <Routes>
            <Route path="/" element={<ProtectedRoute user={user} loading={loading}><PassengerList /></ProtectedRoute>} />
            <Route path="/calendar" element={<ProtectedRoute user={user} loading={loading}><CalendarView /></ProtectedRoute>} />
            <Route path="/new" element={<ProtectedRoute user={user} loading={loading}><AddPassenger /></ProtectedRoute>} />
            <Route path="/edit/:id" element={<ProtectedRoute user={user} loading={loading}><EditPassenger /></ProtectedRoute>} />
            <Route path="/login" element={user ? <Navigate to="/" replace /> : <Login setUser={setUser} />} />
            <Route path="/signup" element={user ? <Navigate to="/" replace /> : <Signup setUser={setUser} />} />
            <Route path="/passenger/:id" element={<ProtectedRoute user={user} loading={loading}><ViewPassenger /></ProtectedRoute>} />

          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
