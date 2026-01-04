"use strict";
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const rf = fs.promises.readFile;
const wf = fs.promises.writeFile;

const DEFAULT_STORAGE_PATH = path.join(__dirname, "..", "storage", "students.json");

class StudentDao {
  constructor(storagePath) {
    this.StudentstoragePath = storagePath
      ? storagePath
      : DEFAULT_STORAGE_PATH;
  }

  async createStudent(Student) {
    let StudentList = await this._loadAllStudents();
   
    Student.id = crypto.randomBytes(8).toString("hex");
    StudentList.push(Student);
    await wf(this._getStorageLocation(), JSON.stringify(StudentList, null, 2));
    return Student;
  }

  async getStudent(id) {
    let Student = await this._loadAllStudents();
    const result = Student.find((b) => b.id === id);
    return result;
  }

  async updateStudent(Student) {
    let StudentList = await this._loadAllStudents();
    const StudentIndex = StudentList.findIndex((b) => b.id === Student.id);
    if (StudentIndex < 0) {
      throw new Error(`Student with given id ${Student.id} does not exists`);
    } else {
      StudentList[StudentIndex] = {
        ...StudentList[StudentIndex],
        ...Student,
      };
    }
    await wf(this._getStorageLocation(), JSON.stringify(StudentList, null, 2));
    return StudentList[StudentIndex];
  }

  async deleteStudent(id) {
    let StudentList = await this._loadAllStudents();
    const StudentIndex = StudentList.findIndex((b) => b.id === id);
    if (StudentIndex >= 0) {
      StudentList.splice(StudentIndex, 1);
    }
    await wf(this._getStorageLocation(), JSON.stringify(StudentList, null, 2));
    return {};
  }

  async listStudents() {
    let StudentList = await this._loadAllStudents();
    return StudentList;
  }

  async _loadAllStudents() {
    let StudentList;
    try {
      StudentList = JSON.parse(await rf(this._getStorageLocation()));
    } catch (e) {
      if (e.code === "ENOENT") {
        console.info("No storage found, initializing new one...");
        StudentList = [];
      } else {
        throw new Error(
          "Unable to read from storage. Wrong data format. " +
            this._getStorageLocation()
        );
      }
    }
    return StudentList;
  }

  _getStorageLocation() {
    return this.StudentstoragePath;
  }
}

module.exports = StudentDao;
