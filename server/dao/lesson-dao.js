"use strict";
const fs = require("fs");
const path = require("path");

const crypto = require("crypto");

const rf = fs.promises.readFile;
const wf = fs.promises.writeFile;

const DEFAULT_STORAGE_PATH = path.join(
  __dirname,
  "..",
  "storage",
  "lessons.json"
);

class LessonDao {
  constructor(storagePath) {
    this.LessonstoragePath = storagePath
      ? storagePath
      : DEFAULT_STORAGE_PATH;
  }

  async createLesson(Lesson) {
    let LessonList = await this._loadAllLessons();
    Lesson.id = crypto.randomBytes(8).toString("hex");
    LessonList.push(Lesson);
    await wf(
      this._getStorageLocation(),
      JSON.stringify(LessonList, null, 2)
    );
    return Lesson;
  }

  async getLesson(id, studentId, includeAvailableLessons = false) {
    let Lesson = await this._loadAllLessons();
    if (id){
    const result = Lesson.find((lesson) => lesson.id === id);
    return result;
    } else {
      let result
if (includeAvailableLessons) {

  result = Lesson.filter((lesson) => lesson.studentId === undefined  || lesson.studentId === studentId );
} else {
  
 result =  Lesson.filter((lesson) =>  false  || lesson.studentId === studentId );
}
    return result;
    }
  }

 

  async updateLesson(Lesson) {
    let LessonList = await this._loadAllLessons();
    const LessonIndex = LessonList.findIndex(
      (b) => b.id === Lesson.id
    );
    if (LessonIndex < 0) {
      throw new Error(
        `Lesson with given id ${Lesson.id} does not exists`
      );
    } else {
      LessonList[LessonIndex] = {
        ...LessonList[LessonIndex],
        ...Lesson,
      };
    }
    await wf(
      this._getStorageLocation(),
      JSON.stringify(LessonList, null, 2)
    );
    return LessonList[LessonIndex];
  }

  async deleteLesson(id) {
    let LessonList = await this._loadAllLessons();
    const LessonIndex = LessonList.findIndex((lesson) => lesson.id === id);
    if (LessonIndex >= 0) {
      LessonList.splice(LessonIndex, 1);
    }
    await wf(
      this._getStorageLocation(),
      JSON.stringify(LessonList, null, 2)
    );
    return {};
  }

  async listLessons(taken = undefined) {
     let LessonList = await this._loadAllLessons();
    if (taken === undefined) {
     return LessonList; 
   
    } else {
      let  filteredLessonList
      if (taken) {
       filteredLessonList =  LessonList.filter(lesson =>  lesson.studentId  ) 
      } else{
        filteredLessonList =  LessonList.filter(lesson =>  lesson.studentId ===undefined ) 
      }
      return filteredLessonList
    } 
  }

  async _loadAllLessons() {
    let LessonList;
    try {
      LessonList = JSON.parse(await rf(this._getStorageLocation()));
    } catch (e) {
      if (e.code === "ENOENT") {
        console.info("No storage found, initializing new one...");
        LessonList = [];
      } else {
        throw new Error(
          "Unable to read from storage. Wrong data format. " +
            this._getStorageLocation()
        );
      }
    }
    return LessonList;
  }

  _getStorageLocation() {
    return this.LessonstoragePath;
  }
}

module.exports = LessonDao;
