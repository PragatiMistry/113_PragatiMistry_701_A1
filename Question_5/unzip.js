const fs = require("fs");
const unzipper = require("unzipper");

// Extract folder.zip into the "ExtractedFiles" folder
fs.createReadStream("folder.zip")
  .pipe(unzipper.Extract({ path: "ExtractedFiles" }))
  .on("close", () => {
    console.log("ZIP file extracted successfully!");
  })
  .on("error", (err) => {
    console.log("Error:", err);
  });