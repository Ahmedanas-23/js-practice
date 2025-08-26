const Courses = require('../models/courses-model');
// const Instructors = require('../models/instructors-model');

const CoursesCtlr = {};

CoursesCtlr.list = async (req, res) => {
  try {
    const courses = await Courses.find().populate('instructor', ['_id', 'name'])
    res.status(200).json(courses);
    if (!courses) {
      return res.status(404).json({ error: "not found" });
    }
  } catch (err) {
    console.log(err);
    res.status(400).json({ error: "Something went wrong" });
  }
};

CoursesCtlr.create = async (req, res) => {
  const body = req.body;
  try {
    const courses = await Courses.create(body);
    res.status(200).json(courses);
  } catch (err) {
    console.log(err);
    res.status(400).json({ error: "Something went wrong" });
  }
};

CoursesCtlr.show =  async (req, res) => {
  const id = req.params.id;
  try {
    const courses = await Courses.findById(id).populate('instructor', ['_id', 'name'])
    // const instructor = await Instructors.findById(courses.instructor);
    /// Approach 1 - send objects - not recommended
    // res.json({course, instructor});
    // Apporach 2 - modify the course object to include instructor details - recommended (using spread)
    // const result = {...courses.toObject(), instructor : {_id : instructor._id, name : instructor.name}};
    res.json(courses);
    // alternate to the above process
    // const result = {...course.toObject()};
    // result.instructor = {
    // _id : instructor._id,
    // name : instructor.name
    // }
    if (!courses) {
      return res.status(404).json({ error: "not found" });
    }
  } catch (err) {
    console.log(err);
    res.status(400).json({ error: "Something went wrong" });
  }
};

CoursesCtlr.update =  async (req, res) => {
  const id = req.params.id;
  const body = req.body;
  try {
    const courses = await Courses.findByIdAndUpdate(
      id,
      body,
      { runValidators: true },
      { new: true }
    );
    res.json(courses);
  } catch (err) {
    console.log(err);
    res.status(400).json({ error: "Something went wrong" });
  }
};

CoursesCtlr.remove = async (req, res) => {
  const id = req.params.id;
  try {
    const courses = await Courses.findByIdAndDelete(id);
    res.json(courses);
    if (!courses) {
      return res.status(404).json({ error: "not found" });
    }
  } catch (err) {
    console.log(err);
    res.status(401).json({ error: "Something went wrong" });
  }
};

module.exports = CoursesCtlr;