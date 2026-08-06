const db = require("../config/db");

exports.getFees = (req, res) => {
  const studentId = Number(req.params.studentId);

  if (studentId !== req.user.id) {
    return res.status(403).json({ message: "Forbidden." });
  }

  const sql =
    "SELECT id, description, amount_due, due_date, status FROM fees WHERE student_id = ?";

  db.query(sql, [studentId], (err, result) => {
    if (err) {
      return res.status(500).json({ message: "Server error." });
    }

    res.json(result);
  });
};

exports.markPaid = (req, res) => {
  const { feeId } = req.params;
  const studentId = req.user.id;

  const sql = "UPDATE fees SET status = 'Paid' WHERE id = ? AND student_id = ?";

  db.query(sql, [feeId, studentId], (err, result) => {
    if (err) {
      return res.status(500).json({ message: "Server error." });
    }

    if (!result.affectedRows) {
      return res.status(404).json({ message: "Fee not found or access denied." });
    }

    res.json({ message: "Fee marked as paid." });
  });
};
