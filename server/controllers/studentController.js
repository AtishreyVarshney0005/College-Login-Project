const db = require("../config/db");

exports.getStudent = (req, res) => {
  const studentId = Number(req.params.studentId);

  if (studentId !== req.user.id) {
    return res.status(403).json({ message: "Forbidden." });
  }

  const sql =
    "SELECT id, full_name, email, roll_number, branch, semester, phone, address FROM students WHERE id = ?";

  db.query(sql, [studentId], (err, result) => {
    if (err) {
      return res.status(500).json({ message: "Server error." });
    }

    if (!result.length) {
      return res.status(404).json({ message: "Student not found." });
    }

    res.json(result[0]);
  });
};

exports.updateStudent = (req, res) => {
  const studentId = req.user.id;
  const {
    full_name,
    roll_number,
    branch,
    semester,
    phone,
    address,
  } = req.body;

  const sql =
    "UPDATE students SET full_name = ?, roll_number = ?, branch = ?, semester = ?, phone = ?, address = ? WHERE id = ?";

  db.query(
    sql,
    [full_name, roll_number, branch, semester, phone, address, studentId],
    (err, result) => {
      if (err) {
        return res.status(500).json({ message: "Server error." });
      }

      if (!result.affectedRows) {
        return res.status(404).json({ message: "Student not found." });
      }

      res.json({ message: "Profile updated successfully." });
    }
  );
};
