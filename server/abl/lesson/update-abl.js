const LessonDao = require("../../dao/lesson-dao");

const Ajv = require("ajv");
const addFormats = require("ajv-formats").default;
const ajv = new Ajv();
addFormats(ajv);

let schema = {
  type: "object",
  properties: {
    id: { type: "string"},
    dateTimeStart: { type: "string", format: "date-time" },
  },
  required: ["id"],
  additionalProperties: false
};

async function UpdateAbl(req, res) {
  try {
    let lesson = req.body;
    const valid = ajv.validate(schema, lesson);

    if (valid) {
      const lessonDao = new LessonDao();
      lesson = await lessonDao.updateLesson(lesson);
      return res.json(lesson);
    } else {
      return res.status(400).send({
        errorMessage: "validation of input failed",
        params: lesson,
        reason: ajv.errors,
      });
    }
  } catch (e) {
    console.log(e);
    if (e.message.startsWith("lesson with given id")) {
      return res.status(400).json({ error: e.message });
    }
    return res.status(500).send(e);
  }
}

module.exports = UpdateAbl;
