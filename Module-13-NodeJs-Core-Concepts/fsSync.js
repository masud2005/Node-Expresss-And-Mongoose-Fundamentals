// Synchronous

// Include the fs module
const fs = require("fs");

// Write the file synchronously
const newData = "Learning synchronous file system in NodeJs."
fs.writeFileSync("./helloWorld.txt", newData);

// Read the file synchronously
const data  = fs.readFileSync("./helloWorld.txt", {encoding: 'utf-8'});

// Display the file content
console.log(data);