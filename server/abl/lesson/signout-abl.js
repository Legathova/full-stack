const LessonDao = require("../../dao/lesson-dao");

const Ajv = require("ajv");
const addFormats = require("ajv-formats").default;
const ajv = new Ajv();
addFormats(ajv);

let schema = {
  type: "object",
  properties: {
    studentId: { type: "string"},
    lessonId: { type: "string" },
  },
  required: ["studentId","lessonId"],
  additionalProperties: false
};

async function SignOutAbl(req, res) {
  try {
    let ids ={studentId: req.query.studentId ? req.query.studentId : req.body.studentId ? req.body.studentId:undefined,
        lessonId: req.query.lessonId ? req.query.lessonId : req.body.lessonId ? req.body.lessonId:undefined
    };
    const valid = ajv.validate(schema, ids);

    if (valid) {
      const lessonDao = new LessonDao();

       const allLessons = await lessonDao.listLessons()
       const lessonIndex = allLessons.findIndex(lesson => lesson.id === ids.lessonId)
       
        if (lessonIndex < 0){
return res.status(400).send({
        errorMessage: "lessonIndex does not exist",
        params: ids,
      });
        } 

       let lesson = allLessons[lessonIndex]
      lesson = await lessonDao.updateLesson({ ...lesson, studentId: undefined});
      return res.json(lesson);
    } else {
      return res.status(400).send({
        errorMessage: "validation of input failed",
        params: ids,
        reason: ajv.errors,
      });
    }
  } catch (e) {
    console.log(e);
   
    return res.status(500).send(e);
  }
}

module.exports = SignOutAbl;
