
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";

function DoctorPanel() {
  const { token } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [message, setMessage] = useState("");

  const loadAppointments = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/v1/appointments/doctor",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) throw new Error(data.message);

      setAppointments(data);
    } catch (error) {
      setMessage(error.message || "Unable to load appointments");
    }
  };

  useEffect(() => {
    loadAppointments();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/v1/appointments/${id}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({ status })
        }
      );

      const data = await response.json();

      if (!response.ok) throw new Error(data.message);

      setMessage("Appointment status updated");
      loadAppointments();
    } catch (error) {
      setMessage(error.message || "Update failed");
    }
  };

  return (
    <div className="page">
      <h1>Doctor Panel</h1>
      <p>Manage patient appointments here.</p>

      {message && <p>{message}</p>}

      {appointments.map(a => (
        <div className="appointment-card" key={a._id}>
          <h3>{a.appointmentNo}</h3>
          <p>Patient: {a.patientId?.name}</p>
          <p>Date: {new Date(a.date).toLocaleDateString()}</p>
          <p>Time: {a.timeSlot}</p>
          <p>Status: {a.status}</p>

          {a.status === "booked" && (
            <button onClick={() => updateStatus(a._id, "checked-in")}>
              Check In
            </button>
          )}

          {a.status === "checked-in" && (
            <button onClick={() => updateStatus(a._id, "in-consultation")}>
              Start Consultation
            </button>
          )}

          {a.status === "in-consultation" && (
            <button onClick={() => updateStatus(a._id, "completed")}>
              Complete
            </button>
          )}
        </div>
      ))}
    </div>
  );
}

export default DoctorPanel;
