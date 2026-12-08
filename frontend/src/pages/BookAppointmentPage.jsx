
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";

function BookAppointmentPage() {
  const { token } = useAuth();

  const [doctors, setDoctors] = useState([]);
  const [doctor, setDoctor] = useState("");
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("");
  const [visitType, setVisitType] = useState("in-person");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const timeSlots = [
    "09:00", "09:30", "10:00", "10:30",
    "11:00", "11:30", "12:00", "12:30"
  ];

  useEffect(() => {
    fetch("http://localhost:5000/api/v1/doctors")
      .then(res => res.json())
      .then(data => setDoctors(data.filter(d => d.isAvailable)))
      .catch(() => setMessage("Unable to load doctors"));
  }, []);

  const selectedDoctor = doctors.find(d => d._id === doctor);

  const payableFee = selectedDoctor
    ? visitType === "video"
      ? Math.round(selectedDoctor.consultationFee * 0.8)
      : selectedDoctor.consultationFee
    : 0;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(
        "http://localhost:5000/api/v1/appointments",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            doctor,
            date,
            timeSlot,
            visitType
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Booking failed");
      }

      setMessage("Appointment booked successfully! Appointment No: " + data.appointmentNo);

      setDoctor("");
      setDate("");
      setTimeSlot("");
      setVisitType("in-person");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <div className="form-box">
        <h1>Book Appointment</h1>

        <form onSubmit={handleSubmit}>
          <label>Select Doctor</label>
          <select value={doctor} onChange={e => setDoctor(e.target.value)} required>
            <option value="">Choose Doctor</option>
            {doctors.map(d => (
              <option key={d._id} value={d._id}>
                Dr. {d.name} - ₹{d.consultationFee}
              </option>
            ))}
          </select>

          <label>Select Date</label>
          <input
            type="date"
            min={new Date().toISOString().split("T")[0]}
            value={date}
            onChange={e => setDate(e.target.value)}
            required
          />

          <label>Select Time</label>
          <select value={timeSlot} onChange={e => setTimeSlot(e.target.value)} required>
            <option value="">Choose Time</option>
            {timeSlots.map(time => (
              <option key={time} value={time}>{time}</option>
            ))}
          </select>

          <label>Visit Type</label>
          <select value={visitType} onChange={e => setVisitType(e.target.value)}>
            <option value="in-person">In-person</option>
            <option value="video">Video</option>
          </select>

          <h3>Payable fee: ₹{payableFee}</h3>

          {message && <p>{message}</p>}

          <button type="submit" disabled={loading}>
            {loading ? "Booking..." : "Book Appointment"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default BookAppointmentPage;
