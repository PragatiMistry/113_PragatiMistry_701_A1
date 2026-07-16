const fs = require("fs");
const archiver = require("archiver");

const output = fs.createWriteStream("folder.zip");

const archive = archiver("zip", {
    zlib: { level: 9 }
});

archive.pipe(output);

archive.directory("folderToZip/", false);

archive.finalize();

output.on("close", () => {
    console.log("ZIP created successfully!");
});