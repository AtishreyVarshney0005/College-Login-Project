const express = require("express");
const router = express.Router();

const {
  getFees,
  markPaid,
} = require("../controllers/feesController");

const authMiddleware = require("../middleware/authMiddleware");

router.get("/:studentId", authMiddleware, getFees);
router.put("/pay/:feeId", authMiddleware, markPaid);

module.exports = router;
