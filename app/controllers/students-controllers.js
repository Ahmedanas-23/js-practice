const Students = require('../models/students-model');

const StudentsCtlr = {};

StudentsCtlr.list =  async(req, res) => {
    try{
        const students = await Students.find()
        res.json(students);
        if(!students){
            return res.status(404).json({error : "not found"})
        }
    }catch(err){
        console.log(err)
        res.status(400).json({error : "Something went wrong" });
    }
};

StudentsCtlr.create = async(req, res) => {
    const body = req.body;
    try{
        const students = await Students.create(body);
        res.json(students)
    }catch(err){
        console.log(err);
        res.status(400).json({error : "Something went wrong"})
    }
};

StudentsCtlr.show =  async(req, res) => {
    const id = req.params.id;
    try{
        const students = await Students.findById(id);
        res.json(students);
        if(!students){
            return res.status(404).json({error : "not found"})
        }
    }catch(err){
        console.log(err);
        res.status(400).json({error : "Something went wrong "});
    }
};

StudentsCtlr.update =  async(req, res) => {
    const body = req.body;
    const id = req.params.id;
    try{
        const students = await Students.findByIdAndUpdate(id, body, {runValidators : true}, {new : true});
        res.json(students);
    }catch(err){
        console.log(err);
        res.status(400).json({error : "Something went wrong"});
    }
};

StudentsCtlr.remove =  async(req, res) => {
    const id = req.params.id;
    try{
        const students = await Students.findByIdAndDelete(id);
        res.json(students)
        if(!students){
            return res.status(404).json({error : "not found"})
        }
    }catch(err){
        console.log(err);
        res.status(400).json({error : "Something went wrong"});
    }
};

module.exports = StudentsCtlr;