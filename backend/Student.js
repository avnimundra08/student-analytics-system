const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: String,
  marks: Number,
  attendance: Number,
  assignments: Number,
  result: Number,

  dob: String,
  father: String,
  mother: String,
  phone: String,
  altPhone: String,
  address: String
});

module.exports = mongoose.model("Student", studentSchema);