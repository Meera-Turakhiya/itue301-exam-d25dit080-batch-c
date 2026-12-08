
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AppointmentCard from "../components/AppointmentCard";
import { useAuth } from "../context/AuthContext";

function MyAppointmentsPage() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  const [appointments, setAppointments] = useState([]);
  const [statusFilter, setStatusFilter] = useState("all");
  const [visitFilter, setVisitFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchAppointments = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/v1/appointments/my",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      if (response.status === 401) {
        logout();
        navigate("/");
        return;
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to fetch appointments");
      }

      setAppointments(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const handleCancel = async (appointmentNo) => {
    const appointment = appointments.find(
      a => a.appointmentNo === appointmentNo
    );

    if (!appointment) return;

    try {
      const response = await fetch(
        `http://localhost:5000/api/v1/appointments/${appointment._id}/cancel`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Cancellation failed");
      }

      setAppointments(prev =>
        prev.map(a =>
          a._id === appointment._id
            ? { ...a, status: "cancelled" }
            : a
        )
      );
    } catch (err) {
      setError(err.message);
    }
  };

  const filteredAppointments = appointments.filter(a =>
    (statusFilter === "all" || a.status === statusFilter) &&
    (visitFilter === "all" || a.visitType === visitFilter)
  );

  if (loading) return <div className="page"><p>Loading appointments...</p></div>;

  return (
    <div className="page">
      <h1>My Appointments</h1>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <label>Filter by Status</label>
      <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
        <option value="all">All</option>
        <option value="booked">Booked</option>
        <option value="checked-in">Checked-in</option>
        <option value="in-consultation">In Consultation</option>
        <option value="completed">Completed</option>
        <option value="cancelled">Cancelled</option>
      </select>

      <label>Filter by Visit Type</label>
      <select value={visitFilter} onChange={e => setVisitFilter(e.target.value)}>
        <option value="all">All</option>
        <option value="in-person">In-person</option>
        <option value="video">Video</option>
      </select>

      {filteredAppointments.length === 0 ? (
        <p>No appointments found.</p>
      ) : (
        filteredAppointments.map(appointment => (
          <AppointmentCard
            key={appointment._id}
            appointmentNo={appointment.appointmentNo}
            doctorName={appointment.doctorId?.name}
            date={appointment.date}
            timeSlot={appointment.timeSlot}
            visitType={appointment.visitType}
            status={appointment.status}
            fee={appointment.fee}
            onCancel={handleCancel}
          />
        ))
      )}
    </div>
  );
}

export default MyAppointmentsPage;
