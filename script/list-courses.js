const axios = require("axios");
const url = 'http://localhost:3999/api/courses/';

async function allCourses() {
    try{
    const response = await axios.get(url);
    const result = response.data;
    result.forEach((ele) => {
        console.log(`${ele.title} - ${ele.instructor}`)
    })
    }catch(err){
    console.log(err)
    }   
}

allCourses();