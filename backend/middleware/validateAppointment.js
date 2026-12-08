
const slots = [
  "09:00", "09:30", "10:00", "10:30",
  "11:00", "11:30", "12:00", "12:30"
];

module.exports = (req, res, next) => {
  const { doctor, date, timeSlot, visitType } = req.body;

  if (!doctor || !date || !timeSlot || !visitType) {
    return res.status(400).json({ message: "All fields required" });
  }

  if (!slots.includes(timeSlot)) {
    return res.status(400).json({ message: "Invalid time slot" });
  }

  if (!["in-person", "video"].includes(visitType)) {
    return res.status(400).json({ message: "Invalid visit type" });
  }

  if (isNaN(Date.parse(date))) {
    return res.status(400).json({ message: "Invalid date" });
  }

  next();
};
