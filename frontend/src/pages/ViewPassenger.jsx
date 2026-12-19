import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { ArrowLeft, User, Phone, Mail, MapPin, Navigation, Calendar, Clock, Edit2, Trash2 } from "lucide-react";
import api from "../api";

function ViewPassenger() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [passenger, setPassenger] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get(`/passengers/${id}`)
      .then((res) => setPassenger(res.data))
      .catch(() => setError("Could not load trip details."));
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this trip?")) return;
    try {
      await api.delete(`/passengers/${id}`);
      navigate("/");
    } catch (err) {
      setError("Failed to delete trip.");
    }
  };

  if (error) return <div className="error-text">{error}</div>;
  if (!passenger) return <div className="page-wrapper">Loading trip details...</div>;

  // Calculate days difference from today
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const tripDate = new Date(passenger.date);
  tripDate.setHours(0, 0, 0, 0);
  const diffDays = Math.round((tripDate - today) / (1000 * 60 * 60 * 24));

  let daysStatus = "";
  let statusClass = "status-upcoming";
  if (diffDays === 0) {
    daysStatus = "Trip is Today!";
    statusClass = "status-today";
  } else if (diffDays > 0) {
    daysStatus = `In ${diffDays} ${diffDays === 1 ? "day" : "days"}`;
  } else {
    daysStatus = `Completed ${Math.abs(diffDays)} ${Math.abs(diffDays) === 1 ? "day" : "days"} ago`;
    statusClass = "status-past";
  }

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <div>
          <h2 className="page-title">Trip Details</h2>
          <p className="page-subtitle">View your passenger details</p>
        </div>
        <button onClick={() => navigate("/")} className="btn btn-secondary">
          <ArrowLeft size={18} /> Back to Trips
        </button>
      </div>

      <div className="card details-card">
        {/* Top Banner with Passenger & Days Countdown */}
        <div className="details-header">
          <div className="passenger-cell">
            <div className="passenger-avatar" style={{ width: "48px", height: "48px", fontSize: "1.25rem" }}>
              {passenger.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <h3 style={{ fontSize: "1.3rem", color: "#0f172a" }}>{passenger.name}</h3>
              <span className="page-subtitle">Booking ID: {passenger._id.slice(-6).toUpperCase()}</span>
            </div>
          </div>

          <span className={`days-pill ${statusClass}`}>
            <Clock size={16} /> {daysStatus}
          </span>
        </div>

        {/* Route Visual Box */}
        <div className="route-showcase">
          <div className="route-point">
            <span className="field-label"><MapPin size={15} /> From</span>
            <strong>{passenger.startLocation}</strong>
          </div>
          <div className="route-line">➝</div>
          <div className="route-point">
            <span className="field-label"><Navigation size={15} /> To</span>
            <strong>{passenger.destination}</strong>
          </div>
        </div>

        {/* Info Grid */}
        <div className="details-grid">
          <div className="detail-item">
            <span className="field-label"><Calendar size={15} /> Travel Date</span>
            <p>{tripDate.toDateString()}</p>
          </div>
          <div className="detail-item">
            <span className="field-label"><Phone size={15} /> Phone Number</span>
            <p>{passenger.phoneNo}</p>
          </div>
          <div className="detail-item">
            <span className="field-label"><Mail size={15} /> Email Address</span>
            <p>{passenger.email || "Not provided"}</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="details-actions">
          <Link to={`/edit/${passenger._id}`} className="btn btn-edit">
            <Edit2 size={16} /> Edit Trip
          </Link>
          <button onClick={handleDelete} className="btn btn-danger">
            <Trash2 size={16} /> Delete Trip
          </button>
        </div>
      </div>
    </div>
  );
}

export default ViewPassenger;
