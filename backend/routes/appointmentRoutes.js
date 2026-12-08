
const express = require("express");
const router = express.Router();

const authGuard = require("../middleware/authGuard");
const authorize = require("../middleware/authorize");
const validateAppointment = require("../middleware/validateAppointment");

const appointment = require("../controllers/appointmentController");

router.use(authGuard);
router.get(
  "/doctor",
  authorize("doctor"),
  appointment.getDoctorAppointments
);

router.post(
  "/",
  authorize("patient"),
  validateAppointment,
  appointment.bookAppointment
);

router.get(
  "/my",
  authorize("patient"),
  appointment.getMyAppointments
);

router.patch(
  "/:id/cancel",
  authorize("patient"),
  appointment.cancelAppointment
);

router.patch(
  "/:id/status",
  authorize("doctor"),
  appointment.updateStatus
);



module.exports = router;
