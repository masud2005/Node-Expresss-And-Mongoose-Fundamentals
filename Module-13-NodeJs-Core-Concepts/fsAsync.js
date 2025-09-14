// Asynchronous

// Include the fs module
const fs = require("fs");

console.log("Task-1");

const data = "Learning asynchronous file system in NodeJs";

// Write file Asynchronously
fs.writeFile("./helloWorld.txt", data, {encoding: 'utf-8'}, (err) => {
    if(err){
        console.log("Error writing file: ", err);
    }
    console.log("File writing successfully.");
})

// Read the file Asynchronously
fs.readFile("./helloWorld.txt", {encoding: 'utf-8'}, (err, data) => {
    if(err){
        console.log("Error reading file: ", err);
    }
    console.log('File contents: ', data);
})

console.log("Task-4");