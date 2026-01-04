const path = require("path");
const StudentDao = require("../../dao/student-dao");
let dao = new StudentDao();

async function ListAbl(req, res) {
  try {
    const studentList = await dao.listStudents();
    res.json(studentList);
  } catch (e) {
    console.log(e);
    res.status(500).send(e);
  }
}

module.exports = ListAbl;
