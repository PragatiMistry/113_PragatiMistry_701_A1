const express = require("express");

const app = express();

const PORT = 3000;

// To serve HTML files
app.use(express.static("public"));

// GET Route
app.get("/gethello", (req, res) => {
    res.send("Hello NodeJS!!");
});

app.listen(PORT, () => {
    console.log(`Server is listening at http://localhost:${PORT}`);
});