
const fs = require("fs");

const readStream = fs.createReadStream("./text.txt", { encoding: 'utf-8' });
const writeStream = fs.createWriteStream("./text1.txt", { encoding: 'utf-8' });

readStream.on("data", (data) => {
    console.log(data);

    writeStream.write(data, (err) => {
        if (err) {
            throw Error("Error", err)
        }
    })
})

readStream.on("end", () => {
    console.log("Reading Ended");
    writeStream.end();
})

writeStream.on("finish", () => {
    console.log("Written successfully.");
})