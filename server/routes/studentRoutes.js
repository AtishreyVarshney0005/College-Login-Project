const express = require("express");
const router = express.Router();

const {
  getStudent,
  updateStudent,
} = require("../controllers/studentController");

const authMiddleware = require("../middleware/authMiddleware");

router.get("/:studentId", authMiddleware, getStudent);
router.put("/update", authMiddleware, updateStudent);

module.exports = router;
