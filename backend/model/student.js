const mongoose = require("mongoose");
const { Schema } = mongoose;

const studentSchema = new Schema({
  role: {
    type: String,
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true, // optional: prevent duplicate emails
  },
  program: {
    type: String,
    required: true,
  },
  studentID: {
    type: String,
    required: true,
  },
  Class: {
    type: String,
    required: true,
  },
  contactNo: {
    type: String,
    required: true,
  },
  gender: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true
  },
  Profile: {
    type: String
  }
}, { timestamps: true });

module.exports = mongoose.model("Student", studentSchema);
