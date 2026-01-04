const path = require("path");
const LessonDao = require("../../dao/lesson-dao");
let dao = new LessonDao();

async function ListAbl(req, res) {
  try {
    const taken = req.query.taken ? req.query.taken : req.body ? req.body.taken : undefined;

    const lessonList = await dao.listLessons(taken);
    res.json(lessonList);
  } catch (e) {
    console.log(e);
    res.status(500).send(e);
  }
}
module.exports = ListAbl;
