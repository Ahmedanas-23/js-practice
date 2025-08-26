const axios = require('axios');

const data = {
    title : "cyber security",
    description : "6 month duration cyber security",
    instructor : '685e366d4c8850e33985d317'
}

const url = 'http://localhost:3999/api/courses';

async function addCourse (data){
    try{
        const response = await axios.post(url, data);
        console.log(response.data);
    }catch(err){
        console.log(err);
    }finally{
        console.log('api operation completed');
    }
}

addCourse(data);