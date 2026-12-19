import { useEffect, useState } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/react/daygrid";
import interactionPlugin from "@fullcalendar/react/interaction";
import themePlugin from "@fullcalendar/react/themes/monarch";
import "@fullcalendar/react/skeleton.css";
import "@fullcalendar/react/themes/monarch/theme.css";
import "@fullcalendar/react/themes/monarch/palettes/blue.css";
import { useNavigate } from "react-router-dom";
import { Calendar as CalendarIcon, Plus } from "lucide-react";
import api from "../api";


function CalendarView() {
  const [events, setEvents] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    api.get("/events")
      .then((res) => setEvents(res.data))
      .catch((err) => console.error("Error loading calendar events:", err));
  }, []);

  // Click an existing trip on the calendar -> go to Edit page
  const handleEventClick = (info) => {
    const id = info.event.extendedProps.passengerId;
    if (id) navigate(`/passenger/${id}`);
  };

  // Click any empty date -> go to Add Trip page
  const handleDateClick = (info) => {
  const today = new Date().toLocaleDateString("en-CA");
  if (info.dateStr < today) {
    alert("You cannot book a trip on a past date.");
    return;
  }
  navigate("/new");
};

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <div>
          <h2 className="page-title">
            <CalendarIcon size={24} /> Trip Schedule Calendar
          </h2>
          <p className="page-subtitle">Click any scheduled trip to edit, or click a date to book a new trip.</p>
        </div>
        <button onClick={() => navigate("/new")} className="btn btn-primary">
          <Plus size={18} /> New Trip
        </button>
      </div>

      <div className="card calendar-card">
        <FullCalendar
          plugins={[themePlugin, dayGridPlugin, interactionPlugin]}
          initialView="dayGridMonth"
          headerToolbar={{
            left: "prev,next today",
            center: "title",
            right: "dayGridMonth,dayGridWeek",
          }}
          events={events}
          eventClick={handleEventClick}
          dateClick={handleDateClick}
          height={650}
        />
      </div>
    </div>
  );
}

export default CalendarView;
