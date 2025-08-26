const axios = require('axios');
const url = 'http://localhost:3999/api/instructors';
// Promise
// states - pending, fullfilled, rejected

// axios.get(url)
//     .then((response) => {
//         const result = response.data
//         console.log(`Total Instructors : ${result.length}`);
//         result.forEach((ele) => {
//             console.log(`${ele.name} - ${ele._id}`)
//         })
//     })
//     .catch((err) => {
//         console.log(err)
//     });


async function allInstructors(){
    try{
        const response = await axios.get(url);
        console.log(response.data);
    }catch(err){
        console.log('error', err);
    }finally{
        console.log('API interaction completed');
    }
}

allInstructors();

/// async / await syntax  