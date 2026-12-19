import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Plus, Search, MapPin, ArrowRight, Phone, Mail, Calendar, Edit2, Trash2, Users, Eye } from "lucide-react";

import api from "../api";

function PassengerList() {
  const [passengers, setPassengers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    api.get("/passengers")
      .then((res) => setPassengers(res.data))
      .catch((err) => console.error("Error fetching trips:", err));
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this trip?")) return;
    try {
      await api.delete(`/passengers/${id}`);
      setPassengers(passengers.filter((p) => p._id !== id));
    } catch (err) {
      console.error("Error deleting trip:", err);
    }
  };

  // Filter trips by passenger name, start location, or destination
  const filteredPassengers = passengers.filter((p) =>
    [p.name, p.startLocation, p.destination]
      .join(" ")
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  // Count upcoming trips (today or later)
  const today = new Date().setHours(0, 0, 0, 0);
  const upcomingCount = passengers.filter(
    (p) => new Date(p.date).setHours(0, 0, 0, 0) >= today
  ).length;

  return (
    <div className="page-wrapper">
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h2 className="page-title">
            <Users size={24} /> Scheduled Trips
          </h2>
          <p className="page-subtitle">Manage passenger bookings, routes, and travel dates</p>
        </div>
        <button onClick={() => navigate("/new")} className="btn btn-primary">
          <Plus size={18} /> Book New Trip
        </button>
      </div>

      {/* Summary Stats & Search Bar */}
      <div className="toolbar-row">
        <div className="stats-group">
          <div className="stat-pill">
            <span className="stat-label">Total Bookings</span>
            <span className="stat-value">{passengers.length}</span>
          </div>
          <div className="stat-pill stat-upcoming">
            <span className="stat-label">Upcoming</span>
            <span className="stat-value">{upcomingCount}</span>
          </div>
        </div>

        <div className="search-box">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            placeholder="Search by passenger or city..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Trips Table */}
      {filteredPassengers.length === 0 ? (
        <div className="card empty-state">
          <MapPin size={40} className="empty-icon" />
          <h3>No trips found</h3>
          <p>{searchTerm ? "Try a different search keyword." : "Get started by booking your first passenger trip."}</p>
          {!searchTerm && (
            <button onClick={() => navigate("/new")} className="btn btn-primary" style={{ marginTop: "1rem" }}>
              <Plus size={18} /> Add First Trip
            </button>
          )}
        </div>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Passenger</th>
                <th>Contact</th>
                <th>Route</th>
                <th>Travel Date</th>
                <th style={{ textAlign: "right" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredPassengers.map((p) => (
                <tr key={p._id}>
                  <td>
                    <div className="passenger-cell">
                      <div className="passenger-avatar">{p.name.charAt(0).toUpperCase()}</div>
                      <span className="passenger-name">{p.name}</span>
                    </div>
                  </td>
                  <td>
                    <div className="contact-cell">
                      <span><Phone size={13} /> {p.phoneNo}</span>
                      {p.email && <span className="contact-email"><Mail size={13} /> {p.email}</span>}
                    </div>
                  </td>
                  <td>
                    <div className="route-badge">
                      <span>{p.startLocation}</span>
                      <ArrowRight size={14} className="route-arrow" />
                      <span>{p.destination}</span>
                    </div>
                  </td>
                  <td>
                    <span className="date-badge">
                      <Calendar size={14} /> {new Date(p.date).toLocaleDateString()}
                    </span>
                  </td>
                  <td style={{ textAlign: "right" }}>
                    <Link to={`/passenger/${p._id}`} className="btn btn-sm btn-secondary" style={{ marginRight: "0.5rem" }}>
                    <Eye size={14} /> View
                    </Link>

                    <Link to={`/edit/${p._id}`} className="btn btn-sm btn-edit" title="Edit Trip">
                      <Edit2 size={14} /> Edit
                    </Link>
                    <button onClick={() => handleDelete(p._id)} className="btn-sm btn-danger" title="Delete Trip">
                      <Trash2 size={14} /> Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default PassengerList;
