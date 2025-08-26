const Instructor = require('../models/instructors-model');
const Courses = require('../models/courses-model');

const InstructorCtlr = {};

InstructorCtlr.list = async(req, res) => {
    try {
    const instructors = await Instructor.find();
    if (!instructors) {
      return res.status(404).json({ error: "not found" });
    }
    res.json(instructors);
  } catch (err) {
    res.status(400).json({ error: "OOPS!, Something went wrong" });
  }
};

InstructorCtlr.create = async (req, res) => {
  const body = req.body;
  try {
    const instructors = await Instructor.create(body);
    res.json(instructors);
  } catch (err) {
    console.log(err);
    res.status(400).json({ error: "something went wrong" });
}};


InstructorCtlr.show =  async (req, res) => {
  const id = req.params.id;
  
  try {
    const instructors = await Instructor.findById(id);
    if (!instructors) {
      return res.status(404).json({});
    };
    const courses = await Courses.find({instructor : instructors._id});
    const result = {...instructors.toObject(), courses : courses.map((ele) => {
      return {
        _id : ele._id,
        title : ele.title
      }
    })};
     res.json(result);

  } catch (err) {
    console.log(err);
    res.status(400).json({ error: "something went wrong" });
  }
};

InstructorCtlr.update =  async (req, res) => {
  const id = req.params.id;
  const body = req.body;
  try {
    const instructors = await Instructor.findByIdAndUpdate(
      id,
      body,
      { new: true },
      { runValidator: true }
    );
    res.json(instructors);
  } catch (err) {
    console.log(err);
    res.status(400).json({ error: "Something went wrong!" });
  }
};

InstructorCtlr.remove =  async (req, res) => {
  const id = req.params.id;
  try {
    const instructors = await Instructor.findByIdAndDelete(id);
    if (!instructors) {
      return res.status(404).json({});
    }
    res.json(instructors);
  } catch (err) {
    console.log(err);
    res.status(400).json({ error: "Something went wrong!" });
  }
};

module.exports = InstructorCtlr;