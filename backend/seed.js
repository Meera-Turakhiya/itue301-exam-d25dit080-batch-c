
require("dotenv").config();

const mongoose = require("mongoose");
const Doctor = require("./models/Doctor");

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    await Doctor.deleteMany({});

    await Doctor.insertMany([
      {
        name: "Rahul Sharma",
        specialization: "Cardiologist",
        consultationFee: 500,
        isAvailable: true
      },
      {
        name: "Priya Patel",
        specialization: "Dermatologist",
        consultationFee: 700,
        isAvailable: true
      },
      {
        name: "Amit Shah",
        specialization: "Neurologist",
        consultationFee: 600,
        isAvailable: false
      }
    ]);

    console.log("Doctors added successfully");
  } catch (error) {
    console.log(error.message);
  } finally {
    await mongoose.disconnect();
  }
}

seed();
