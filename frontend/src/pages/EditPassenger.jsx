import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { User, Mail, Phone, MapPin, Navigation, Calendar, ArrowLeft, Save, Edit3 } from "lucide-react";
import api from "../api";

function EditPassenger() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phoneNo: "",
    startLocation: "",
    destination: "",
    date: "",
  });

  useEffect(() => {
    api.get(`/passengers/${id}`)
      .then((res) => {
        const data = res.data;
        setFormData({
          ...data,
          date: data.date ? data.date.split("T")[0] : "",
        });
      })
      .catch(() => setError("Failed to load trip details."));
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await api.put(`/passengers/${id}`, formData);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.error || "Failed to update trip.");
    }
  };

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <div>
          <h2 className="page-title">
            <Edit3 size={24} /> Edit Trip Details
          </h2>
          <p className="page-subtitle">Update passenger information, route, or travel date</p>
        </div>
        <button onClick={() => navigate("/")} className="btn btn-secondary">
          <ArrowLeft size={18} /> Back to Trips
        </button>
      </div>

      <div className="card form-card" style={{ maxWidth: "560px" }}>
        {error && <p className="error-text">{error}</p>}

        <form onSubmit={handleSubmit} className="form-group">
          <div className="field-block">
            <label className="field-label">Passenger Name *</label>
            <div className="input-icon-wrapper">
              <User size={18} className="input-icon" />
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-row-2">
            <div className="field-block">
              <label className="field-label">Phone Number *</label>
              <div className="input-icon-wrapper">
                <Phone size={18} className="input-icon" />
                <input
                  name="phoneNo"
                  type="tel"
                  maxLength="10"
                  value={formData.phoneNo}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="field-block">
              <label className="field-label">Email (Optional)</label>
              <div className="input-icon-wrapper">
                <Mail size={18} className="input-icon" />
                <input
                  name="email"
                  type="email"
                  value={formData.email || ""}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          <div className="form-row-2">
            <div className="field-block">
              <label className="field-label">Start Location *</label>
              <div className="input-icon-wrapper">
                <MapPin size={18} className="input-icon" />
                <input
                  name="startLocation"
                  value={formData.startLocation}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="field-block">
              <label className="field-label">Destination *</label>
              <div className="input-icon-wrapper">
                <Navigation size={18} className="input-icon" />
                <input
                  name="destination"
                  value={formData.destination}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
          </div>

          <div className="field-block">
            <label className="field-label">Travel Date *</label>
            <div className="input-icon-wrapper">
              <Calendar size={18} className="input-icon" />
              <input
                name="date"
                type="date"
                value={formData.date}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <button type="submit" className="btn-auth">
            <Save size={18} /> Save Changes
          </button>
        </form>
      </div>
    </div>
  );
}

export default EditPassenger;
