const LessonDao = require("../../dao/lesson-dao");
const Ajv = require("ajv");
const addFormats = require("ajv-formats").default;
const ajv = new Ajv();
addFormats(ajv);

const schema = {
  type: "object",
  properties: {
    dateTimeStart: { type: "string", format: "date-time" },
  },
  required: ["dateTimeStart"],
  additionalProperties: false,
};

async function CreateAbl(req, res) {
  try {
    let lesson = req.body;
    const valid = ajv.validate(schema, lesson);

    if (valid) {
      const lessonDao = new LessonDao();

      lesson = await lessonDao.createLesson({
        ...lesson,
      });
        res.json(lesson);
    } else {
      res.status(400).send({
        errorMessage: "validation of input failed",
        params: lesson,
        reason: ajv.errors,
      });
    }

  
  } catch (e) {
    console.log(e);
    res.status(500).send(e);
  }
}

module.exports = CreateAbl;
