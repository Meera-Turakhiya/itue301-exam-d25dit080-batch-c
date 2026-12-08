
const Appointment = require("../models/Appointment");
const Doctor = require("../models/Doctor");
const events = require("../events/appointmentEvents");

exports.getDoctorAppointments = async (req, res, next) => {
  try {
    const appointments = await Appointment.find()
      .populate("patientId", "name email")
      .populate("doctorId", "name specialization")
      .sort({ date: 1 });

    res.json(appointments);
  } catch (error) {
    next(error);
  }
};

exports.bookAppointment = async (req, res, next) => {
  try {
    const { doctor, date, timeSlot, visitType } = req.body;

    const doctorData = await Doctor.findById(doctor);

    if (!doctorData || !doctorData.isAvailable) {
      return res.status(400).json({
        message: "Doctor is not available"
      });
    }

    const existing = await Appointment.findOne({
      doctorId: doctor,
      date,
      timeSlot,
      status: { $ne: "cancelled" }
    });

    if (existing) {
      return res.status(409).json({
        message: "Time slot already booked"
      });
    }

    let fee = doctorData.consultationFee;

    if (visitType === "video") {
      fee = Math.round(fee * 0.8);
    }

    const appointment = await Appointment.create({
      appointmentNo: "MS" + Date.now(),
      patientId: req.user.id,
      doctorId: doctor,
      date,
      timeSlot,
      visitType,
      fee
    });

    events.emit("appointmentBooked", appointment);

    res.status(201).json(appointment);
  } catch (error) {
    next(error);
  }
};

exports.getMyAppointments = async (req, res, next) => {
  try {
    const appointments = await Appointment.find({
      patientId: req.user.id
    })
      .populate("doctorId", "name specialization")
      .sort({ date: 1 });

    res.json(appointments);
  } catch (error) {
    next(error);
  }
};

exports.cancelAppointment = async (req, res, next) => {
  try {
    const appointment = await Appointment.findOne({
      _id: req.params.id,
      patientId: req.user.id
    });

    if (!appointment) {
      return res.status(404).json({
        message: "Appointment not found"
      });
    }

    if (appointment.status !== "booked") {
      return res.status(400).json({
        message: "Appointment cannot be cancelled"
      });
    }

    appointment.status = "cancelled";
    await appointment.save();

    res.json({
      message: "Appointment cancelled",
      appointment
    });
  } catch (error) {
    next(error);
  }
};

exports.updateStatus = async (req, res, next) => {
  try {
    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({
        message: "Appointment not found"
      });
    }

    const statuses = [
      "booked",
      "checked-in",
      "in-consultation",
      "completed"
    ];

    const current = statuses.indexOf(appointment.status);
    const nextStatus = statuses[current + 1];

    if (req.body.status !== nextStatus) {
      return res.status(400).json({
        message: "Invalid status transition"
      });
    }

    appointment.status = nextStatus;
    await appointment.save();

    res.json(appointment);
  } catch (error) {
    next(error);
  }
};
