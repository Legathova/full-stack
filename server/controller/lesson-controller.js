const express = require("express");
const router = express.Router();

const CreateAbl = require("../abl/lesson/create-abl");
const GetAbl = require("../abl/lesson/get-abl");
const ListAbl = require("../abl/lesson/list-abl");
const UpdateAbl = require("../abl/lesson/update-abl");
const DeleteAbl = require("../abl/lesson/delete-abl");
const SignInAbl = require("../abl/lesson/signin-abl");
const SignOutAbl = require("../abl/lesson/signout-abl");

router.post("/create", async (req, res) => {
  await CreateAbl(req, res);
});

router.get("/get", async (req, res) => {
  await GetAbl(req, res);
});

router.post("/update", async (req, res) => {
  await UpdateAbl(req, res);
});

router.get("/list", async (req, res) => {
  await ListAbl(req, res);
});

router.post("/delete", async (req, res) => {
  await DeleteAbl(req, res);
});

router.post("/signin", async (req, res) => {
  await SignInAbl(req, res);
});

router.post("/signout", async (req, res) => {
  await SignOutAbl(req, res);
});

module.exports = router;
