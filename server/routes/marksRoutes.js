const express = require("express");
const router = express.Router();

const {
  getMarks,
  addMarks,
} = require("../controllers/marksController");

const authMiddleware = require("../middleware/authMiddleware");

router.get(
  "/:studentId",
  authMiddleware,
  getMarks
);

router.post(
  "/add",
  authMiddleware,
  addMarks
);

module.exports = router;