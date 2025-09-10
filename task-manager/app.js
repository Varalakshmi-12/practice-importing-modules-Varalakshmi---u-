//importing modules
const path = require('path');
const taskManager = require('./taskManager.js');
const fileHandler = require('./fileHandler.js');
//defining json file path
const tasksFilePath =path.join(__dirname,'tasks.json');
//loading existing tasks
let tasks = fileHandler.loadTasks(tasksFilePath);

//add new tasks
taskManager.addTask(tasks, 'readingLesson');
taskManager.addTask(tasks, 'practiceLesson');
//list all tasks
taskManager.listTasks(tasks);

//save updated tasks
fileHandler.saveTasks(tasksFilePath,tasks);