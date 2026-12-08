
const express = require("express");
const router = express.Router();
const doctor = require("../controllers/doctorController");
const authGuard = require("../middleware/authGuard");
const authorize = require("../middleware/authorize");

router.get("/", doctor.getDoctors);
router.patch("/:id", authGuard, authorize("doctor"), doctor.updateDoctor);

module.exports = router;
