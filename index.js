const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const app = express();
const port = 3999;

app.use(cors());
app.use(express.json());

// async function configDb() {
//   try {
//     await mongoose.connect("mongodb://127.0.0.1:27017/course-april25");
//     console.log("connected to db");
//   } catch (err) {
//     console.log("error with connecting db", err);
//   }
// }
// configDb();

const configureDB = require('./config/db');
configureDB();

const InstructorCtlr = require('./app/controllers/instructors-controllers');
const CoursesCtlr = require('./app/controllers/courses-controllers');
const StudentsCtlr = require('./app/controllers/students-controllers');

// const instructorSchema = new mongoose.Schema(
//   {
//     name: {
//       type: String,
//       required: true,
//     },
//     email: {
//       type: String,
//       required: true,
//       unique: true,
//     },
//     expertise: {
//       type: String,
//     },
//   },
//   { timestamps: true }
// );

// const courseSchema = new mongoose.Schema({
//   title: {
//     type: String,
//     required: true,
//     min: 3,
//     unique: true,
//   },
//   description: {
//     type: String,
//     required: true,
//     min: 5,
//   },
//   instructor: {
//     type: mongoose.Schema.Types.ObjectId,
//     required: true,
//     ref: "Instructors",
//   },
// });

// const studentSchema = new mongoose.Schema({
//     name : {
//         type : String,
//         required : true,
//         min : 2
//     },
//     email : {
//         type : String,
//         required : true,
//         unique : true
//     },
//     enrolledCourses : {
//         type : [mongoose.Schema.Types.ObjectId],
//         required : true,
//         ref : "Courses"
//     }
// });

/// method for instructors

// const Instructor = mongoose.model("Instructors", instructorSchema);

app.get("/api/instructors", InstructorCtlr.list);

app.post("/api/instructors", InstructorCtlr.create);

app.get("/api/instructors/:id", InstructorCtlr.show);

app.put("/api/instructors/:id", InstructorCtlr.update);

app.delete("/api/instructors/:id",InstructorCtlr.remove);

/// methods for courses

// const Courses = mongoose.model("Courses", courseSchema);

app.get("/api/courses", CoursesCtlr.list);

app.post("/api/courses", CoursesCtlr.create);

app.get("/api/courses/:id", CoursesCtlr.show);

app.put("/api/courses/:id", CoursesCtlr.update);

app.delete("/api/courses/:id", CoursesCtlr.remove);


/// method to get students

// const Students = mongoose.model("Students", studentSchema);

app.get("/api/students", StudentsCtlr.list);

app.post("/api/students", StudentsCtlr.create );

app.get("/api/students/:id", StudentsCtlr.show);

app.put("/api/students/:id", StudentsCtlr.update);

app.delete("/api/students/:id", StudentsCtlr.remove);

app.listen(port, () => {
  console.log("app is listen to port", port);
});
