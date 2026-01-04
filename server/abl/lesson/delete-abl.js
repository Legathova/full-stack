const path = require("path");
const Ajv = require("ajv").default;
const LessonDao = require("../../dao/lesson-dao");
let dao = new LessonDao();

let schema = {
  type: "object",
  properties: {
    id: { type: "string" },
  },
  required: ["id"],
};

async function DeleteAbl(req, res) {
  const ajv = new Ajv();
  const valid = ajv.validate(schema, req.body);
  try {
    if (valid) {
      const lessonId = req.body.id;
        const lesson = dao.getLesson(lessonId)
        if (lesson.studentId === undefined){
      await dao.deleteLesson(lessonId);
      res.json({});
        }else {
        res.status(400).send({
        errorMessage: "lesson can not be deleted because student has already signed in",
        params: req.body,
        reason: ajv.errors,
      });  
        }
    } else {
      res.status(400).send({
        errorMessage: "validation of input failed",
        params: req.body,
        reason: ajv.errors,
      });
    }
  } catch (e) {
    res.status(500).send(e.message);
  }
}

module.exports = DeleteAbl;
