const axios = require('axios');

async function removeRecord () {
    const id = "685e366d4c8850e33985d317";
    const url = `http://localhost:3999/api/instructors/${id}`;

    try{

        const responce = await axios.delete(url);
        console.log('deleted record', responce.data);
    }catch(err){
        console.log(err);
    }
}

removeRecord();