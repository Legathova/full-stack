const { error } = require("ajv/dist/vocabularies/applicator/dependencies");
const StudentDao = require("../../dao/student-dao");

const Ajv = require("ajv");
const ajv = new Ajv();

const schema = {
  type: "object",
  properties: {
    name: { type: "string" },
    contact: { type: "string" },
    level: { type: "string" }
  },
  required: ["name","contact"],
  additionalProperties: false,
};

async function CreateAbl(req, res) {
  try {
    const body = req.body;
    const valid = ajv.validate(schema, body);

    let student;
    if (valid) {const studentDao = new StudentDao();
      const StudentList = await studentDao.listStudents()
            const Student = StudentList.find(student => student.name === body.name)
            if (Student !== undefined) {
              res.status(400).json({ error: "name already exists" })
            } else {

          // create new student in DB
      student = await studentDao.createStudent({
        ...body,
      });
      res.json(student)}
    } else {
      res.status(400).send({
        errorMessage: "validation of input failed",
        params: req.body,
        reason: ajv.errors,
      });
    }
   
  } catch (e) {
    console.log(e);
    res.status(500).send(e);
  }
}

module.exports = CreateAbl;

