
const Doctor = require("../models/Doctor");
const NodeCache = require("node-cache");

const cache = new NodeCache({ stdTTL: 60 });

exports.getDoctors = async (req, res, next) => {
  try {
    let doctors = cache.get("doctors");

    if (doctors) {
      res.set("X-Cache", "HIT");
    } else {
      doctors = await Doctor.find();
      cache.set("doctors", doctors);
      res.set("X-Cache", "MISS");
    }

    res.json(doctors);
  } catch (error) {
    next(error);
  }
};

exports.updateDoctor = async (req, res, next) => {
  try {
    const doctor = await Doctor.findByIdAndUpdate(
      req.params.id,
      { isAvailable: req.body.isAvailable },
      { new: true, runValidators: true }
    );

    if (!doctor) {
      return res.status(404).json({
        message: "Doctor not found"
      });
    }

    cache.del("doctors");

    res.json({
      message: "Doctor updated",
      doctor
    });
  } catch (error) {
    next(error);
  }
};
