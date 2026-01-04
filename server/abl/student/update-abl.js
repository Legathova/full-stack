const path = require("path");
const Ajv = require("ajv").default;
const StudentDao = require("../../dao/student-dao");
let dao = new StudentDao();

const schema = {
  type: "object",
  properties: {
    id: { type: "string" },
    name: { type: "string" },
    contact: { type: "string" },
    level: { type: "string" }
  },
  required: ["id"],
  additionalProperties: false,
};

async function UpdateAbl(req, res) {
  try {
    const ajv = new Ajv();
    let student = req.body;
    const valid = ajv.validate(schema, student);
    if (valid) {
      student = await dao.updateStudent(student);
      res.json(student);
    } else {
      res.status(400).send({
        errorMessage: "validation of input failed",
        params: student,
        reason: ajv.errors,
      });
    }
  } catch (e) {
    if (e.message.startsWith("student with given id")) {
      res.status(400).json({ error: e.message });
    }
    res.status(500).send(e);
  }
}

module.exports = UpdateAbl;
