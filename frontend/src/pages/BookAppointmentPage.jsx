
import { useState } from "react";

function BookAppointmentPage() {
  const [doctor, setDoctor] = useState("");
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("");
  const [visitType, setVisitType] = useState("in-person");

  const doctors = [
    { name: "Rahul Sharma", fee: 500 },
    { name: "Priya Patel", fee: 700 },
    { name: "Amit Shah", fee: 600 }
  ];

  const selectedDoctor = doctors.find(
    (d) => d.name === doctor
  );

  const payableFee = selectedDoctor
    ? visitType === "video"
      ? Math.round(selectedDoctor.fee * 0.8)
      : selectedDoctor.fee
    : 0;

  const timeSlots = [
    "09:00", "09:30", "10:00", "10:30",
    "11:00", "11:30", "12:00", "12:30"
  ];

    
const handleSubmit = (e) => {
  e.preventDefault();

  if (!selectedDoctor) {
    alert("Please select a doctor");
    return;
  }

  const appointment = {
    appointmentNo: "MS" + Date.now(),
    doctorName: doctor,
    date: date,
    timeSlot: timeSlot,
    visitType: visitType,
    fee: payableFee,
    status: "booked"
  };

  const oldAppointments = JSON.parse(
    localStorage.getItem("appointments") || "[]"
  );

  oldAppointments.push(appointment);

  localStorage.setItem(
    "appointments",
    JSON.stringify(oldAppointments)
  );

  alert("Appointment booked successfully!");

  setDoctor("");
  setDate("");
  setTimeSlot("");
  setVisitType("in-person");
};


  return (
    <div className="page">
      <div className="form-box">
        <h1>Book Appointment</h1>

        <form onSubmit={handleSubmit}>
          <label>Select Doctor</label>
          <select
            value={doctor}
            onChange={(e) => setDoctor(e.target.value)}
            required
          >
            <option value="">Choose Doctor</option>

            {doctors.map((d) => (
              <option key={d.name} value={d.name}>
                Dr. {d.name} - ₹{d.fee}
              </option>
            ))}
          </select>

          <label>Select Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />

          <label>Select Time</label>
          <select
            value={timeSlot}
            onChange={(e) => setTimeSlot(e.target.value)}
            required
          >
            <option value="">Choose Time</option>

            {timeSlots.map((time) => (
              <option key={time} value={time}>
                {time}
              </option>
            ))}
          </select>

          <label>Visit Type</label>
          <select
            value={visitType}
            onChange={(e) => setVisitType(e.target.value)}
          >
            <option value="in-person">In-person</option>
            <option value="video">Video</option>
          </select>

          <h3>Payable fee: ₹{payableFee}</h3>

          <button type="submit">Book Appointment</button>
        </form>
      </div>
    </div>
  );
}

export default BookAppointmentPage;
