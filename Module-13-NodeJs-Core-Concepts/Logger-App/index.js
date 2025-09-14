/*
    এই কোডটা ছোট একটি Logger App যা টার্মিনাল থেকে কোনো ম্যাসেজ নিয়ে log.txt ফাইলে সেই ম্যাসেজ ও টাইমস্ট্যাম্পসহ সংরক্ষণ করে।
*/


// Importing the 'path' module to handle file paths
const path = require("path");

// Importing the 'fs' (File System) module to interact with the file system
const fs = require("fs");

// Getting command-line arguments, excluding 'node' and filename
const inputArguments = process.argv.slice(2);

// Joining the input arguments into a single string
const text = inputArguments.join(" ");

// Getting the current timestamp in ISO format
const timestamp = new Date().toISOString();

// Creating the final message with the input text and timestamp
const message = `${text}, ${timestamp} \n`;

// If no text is provided, show an error message with usage instruction
if (!text) {
    console.log("❌ Please provide a message to log.");
    console.log("Example: node index.js Hello World.");
}

// Creating an absolute path to the log.txt file in the current directory
const pathName = path.join(__dirname, "log.txt");

// Appending the message to the log.txt file with UTF-8 encoding
fs.appendFile(pathName, message, { encoding: 'utf-8' }, () => {
    console.log("Your log has been added successfully.");
});
