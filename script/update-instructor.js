const axios = require('axios');

async function updateRecord () {
    const id = '685e366d4c8850e33985d317';
    const data = {name : 'john bosco', expertise : 'DBMS', email : "johnbosco@gmail.com"};

    try{
        const response = await axios.put(`http://localhost:3999/api/instructors/${id}`, data);
        console.log(response.data)
    }catch(err){
        console.log(err);
    }
}

updateRecord();