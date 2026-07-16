// Global Objects in Node.js

console.log("Current File:", __filename);

console.log("Current Directory:", __dirname);

console.log("Node Version:", process.version);

console.log("Platform:", process.platform);

console.log("\nCommand Line Arguments:");

process.argv.forEach((value, index) => {
    console.log(index + " : " + value);
});