
function AppointmentCard({
  appointmentNo,
  doctorName,
  date,
  timeSlot,
  visitType,
  status,
  fee,
  onCancel
}) {
  const colors = {
    booked: "blue",
    "checked-in": "teal",
    "in-consultation": "orange",
    completed: "green",
    cancelled: "grey"
  };

  const formattedDate = new Date(date).toLocaleDateString("en-GB");

  return (
    <div className="appointment-card">
      <div className="card-header">
        <h3>{appointmentNo}</h3>

        <span
          className="status-badge"
          style={{ backgroundColor: colors[status] || "grey" }}
        >
          {status}
        </span>
      </div>

      <h2>Dr. {doctorName}</h2>
      <p>Date: {formattedDate}</p>
      <p>Time: {timeSlot}</p>
      <p>Visit Type: {visitType}</p>
      <p>Fee: ₹{fee}</p>

      {visitType === "video" && (
        <span className="video-tag">VIDEO</span>
      )}

      {status === "booked" && (
        <button
          onClick={() => {
            if (window.confirm("Are you sure you want to cancel?")) {
              onCancel(appointmentNo);
            }
          }}
        >
          Cancel
        </button>
      )}
    </div>
  );
}

export default AppointmentCard;
