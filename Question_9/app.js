const fs = require("fs");

// 1. Create and write to a file
fs.writeFileSync("fileSys.txt", "Hello NodeJS!");

// 2. Read the file
const data = fs.readFileSync("fileSys.txt", "utf8");
console.log("File Content:", data);

// 3. Append data to the file
fs.appendFileSync("fileSys.txt", "\nWelcome to File System Module.");

// 4. Read updated file
const updatedData = fs.readFileSync("fileSys.txt", "utf8");
console.log("\nUpdated File Content:\n", updatedData);

// 5. Check if file exists
if (fs.existsSync("fileSys.txt")) {
    console.log("\nFile exists.");
}

// 6. Get file information
const stats = fs.statSync("fileSys.txt");
console.log("\nFile Size:", stats.size, "bytes");

// 7. Rename the file
fs.renameSync("fileSys.txt", "newFileSys.txt");
console.log("\nFile renamed successfully!");

// 8. Delete the file
fs.unlinkSync("newFileSys.txt");
console.log("File deleted successfully!");