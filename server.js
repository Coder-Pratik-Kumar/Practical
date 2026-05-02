const express = require("express");
const mongoose = require("mongoose");
const studentRoutes = require("./routes/studentRoutes");

const app = express();
app.use(express.json());

app.use("/students", studentRoutes);

mongoose.connect("mongodb://localhost:27017/studentdb")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.listen(5000, () => {
    console.log(`Server running on port 5000`);
});