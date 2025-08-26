const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    min: 3,
    unique: true,
  },
  description: {
    type: String,
    required: true,
    min: 5,
  },
  instructor: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: "Instructors",
  },
});

const Courses = mongoose.model("Courses", courseSchema);

module.exports = Courses ;