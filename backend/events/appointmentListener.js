
const events = require("./appointmentEvents");

events.on("appointmentBooked", async (appointment) => {
  try {
    await new Promise(resolve => setTimeout(resolve, 2000));

    console.log("SMS Reminder sent for:", appointment.appointmentNo);
  } catch (error) {
    console.log("SMS Error:", error.message);
  }
});
