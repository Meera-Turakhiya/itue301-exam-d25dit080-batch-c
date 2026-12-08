
const events = require("./appointmentEvents");

events.on("appointmentBooked", async (appointment) => {
  try {
    await new Promise(resolve => setTimeout(resolve, 2000));

    console.log("[REMINDER] done", appointment.appointmentNo);
  } catch (error) {
    console.log("[REMINDER] error", error.message);
  }
});
