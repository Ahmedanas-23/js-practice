const axios = require('axios');
const data = {
    name : "john smith",
    email : "john@gmail.com",
    expertise : "front-end"
}
const url = 'http://localhost:3999/api/instructors';
async function addInstructor(data) {
    try{
        const response = await axios.post(url, data);
        console.log(response.data);
    }catch(err){
        console.log(err);
    }finally{
        console.log('api operation completed');
    }
    
}
addInstructor(data);

