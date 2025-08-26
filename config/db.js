const mongoose = require('mongoose');

async function configureDB() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/course-april25");
    console.log("connected to db");
  } catch (err) {
    console.log("error with connecting db", err);
  }
}

module.exports = configureDB;