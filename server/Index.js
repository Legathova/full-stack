const express = require("express");
const app = express();
const port = 3000;

const studentController = require("./controller/student-controller");
const lessonController = require("./controller/lesson-controller");

app.use(express.json()); 
app.use(express.urlencoded({ extended: true })); 

app.use("/student", studentController);
app.use("/lesson", lessonController);

app.listen(port, () => {
  console.log(`app listening on port ${port}`);
});
