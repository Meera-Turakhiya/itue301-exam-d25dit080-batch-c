
require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const User = require("./models/User");

async function createDoctor() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const hashedPassword = await bcrypt.hash("doctor123", 10);

    await User.findOneAndUpdate(
      { email: "doctor@medislot.com" },
      {
        name: "Doctor Admin",
        email: "doctor@medislot.com",
        password: hashedPassword,
        role: "doctor"
      },
      { upsert: true, new: true, runValidators: true }
    );

    console.log("Doctor account created successfully");
  } catch (error) {
    console.log(error.message);
  } finally {
    await mongoose.disconnect();
  }
}

createDoctor();
