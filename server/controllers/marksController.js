const db = require("../config/db");


exports.getMarks = (req, res) => {
  const studentId = Number(req.params.studentId);

  if (studentId !== req.user.id) {
    return res.status(403).json({ message: "Forbidden." });
  }

  const sql =
    "SELECT id, subject_name, obtained_marks, total_marks FROM marks WHERE student_id = ?";

  db.query(sql, [studentId], (err, result) => {
    if (err) {
      return res.status(500).json({ message: "Server error." });
    }

    res.json(result);
  });
};

exports.addMarks = (req, res) => {
  const studentId = req.user.id;
  const { subject_name, obtained_marks, total_marks } = req.body;

  const sql =
    "INSERT INTO marks(student_id,subject_name,obtained_marks,total_marks) VALUES(?,?,?,?)";

  db.query(
    sql,
    [studentId, subject_name, obtained_marks, total_marks],
    (err, result) => {
      if (err) {
        return res.status(500).json({ message: "Server error." });
      }

      res.json({
        message: "Marks Added Successfully",
      });
    }
  );
};
