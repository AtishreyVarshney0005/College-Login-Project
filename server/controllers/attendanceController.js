const db = require("../config/db");

// ================= GET ATTENDANCE =================

exports.getAttendance = (req, res) => {

  const studentId = req.params.studentId;

  const sql =
    "SELECT * FROM attendance WHERE student_id=?";

  db.query(sql, [studentId], (err, result) => {

    if (err) {
      return res.status(500).json(err);
    }

    res.json(result);

  });

};

// ================= ADD ATTENDANCE =================

exports.addAttendance = (req, res) => {

  const {
    student_id,
    subject_name,
    present_classes,
    total_classes
  } = req.body;

  const sql =
    "INSERT INTO attendance(student_id,subject_name,present_classes,total_classes) VALUES(?,?,?,?)";

  db.query(
    sql,
    [
      student_id,
      subject_name,
      present_classes,
      total_classes
    ],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        message: "Attendance Added Successfully",
      });

    }
  );

};
