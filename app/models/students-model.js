const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    name : {
        type : String,
        required : true,
        min : 2
    },
    email : {
        type : String,
        required : true,
        unique : true
    },
    enrolledCourses : {
        type : [mongoose.Schema.Types.ObjectId],
        required : true,
        ref : "Courses"
    }
});

const Students = mongoose.model("Students", studentSchema);

module.exports = Students ;