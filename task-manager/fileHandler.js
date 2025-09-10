const fs = require('fs');
//const { TextEncoder, TextDecoder } = require('util');


function saveTasks(filePath, tasks) {
    fs.writeFileSync(filePath, JSON.stringify(tasks,null,2) ,'utf8');
}
function loadTasks(filePath) {
    try{
        //if(!fs.existsSync(example.txt))
            //throw error;
    const data = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(data);
    }catch(error){
        return[];
    }
}

module.exports = {
    saveTasks,
    loadTasks
};