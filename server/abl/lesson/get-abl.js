const path = require("path");
const Ajv = require("ajv").default;
const LessonDao = require("../../dao/lesson-dao");
let dao = new LessonDao();



let schema = {
  type: "object",
  properties: {
    id: { type: "string" },
    studentId: { type: "string" },
    includeAvailableLessons: {type:"boolean"}
  },
  required: [],
};

async function GetAbl(req, res) {
  try {   
    
    const ajv = new Ajv();
   
    const valid = ajv.validate(schema, req.body);
    if (valid) {
    const body = req.query.id ? req.query.id : req.body.id ? req.body.id : req.body;

      const lesson = await dao.getLesson(body);
      if (!lesson) {
        res
          .status(400)
          .send({
            error: `lesson with id '${lessonId}' doesn't exist`,
          });
      }
      res.json(lesson);
    } else {
      res.status(400).send({
        errorMessage: "validation of input failed",
        params: body,
        reason: ajv.errors,
      });
    }
  } catch (e) {
    res.status(500).send(e);
  }
}

module.exports = GetAbl;
