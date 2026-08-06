const express = require("express");
const router = express.Router();

const {
  getAttendance,
  addAttendance,
} = require("../controllers/attendanceController");

const authMiddleware = require("../middleware/authMiddleware");

router.get("/:studentId", authMiddleware, getAttendance);
router.post("/add", authMiddleware, addAttendance);

module.exports = router;
