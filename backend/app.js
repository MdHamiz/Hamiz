const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectedDB = require("./config/connectionDb");

const app = express();
const PORT = process.env.PORT || 3000;
const Contact = require("./models/contactSchema"); // adjust path


app.use(cors());
app.use(express.json()); 
app.use(express.static("public"));


connectedDB();


app.get("/", (req, res) => {
    res.send("hello server start");
});



app.use("/api/contact", require("./routes/contactRoutes"));



app.listen(PORT, () => {
    console.log(`server is running on http://localhost:${PORT}`);
});
