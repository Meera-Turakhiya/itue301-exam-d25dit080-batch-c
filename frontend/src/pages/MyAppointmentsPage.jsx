
import { useState } from "react";
import AppointmentCard from "../components/AppointmentCard";

function MyAppointmentsPage() {

  const [appointments, setAppointments] = useState(
    JSON.parse(localStorage.getItem("appointments") || "[]")
  );

  const handleCancel = (appointmentNo) => {

    const updatedAppointments = appointments.map((a) =>
      a.appointmentNo === appointmentNo
        ? { ...a, status: "cancelled" }
        : a
    );

    setAppointments(updatedAppointments);

    localStorage.setItem(
      "appointments",
      JSON.stringify(updatedAppointments)
    );
  };

  return (
    <div className="page">

      <h1>My Appointments</h1>

      {appointments.length === 0 ? (
        <p>No appointments found.</p>
      ) : (

        appointments.map((appointment) => (
          <AppointmentCard
            key={appointment.appointmentNo}
            {...appointment}
            onCancel={handleCancel}
          />
        ))

      )}

    </div>
  );
}

export default MyAppointmentsPage;
