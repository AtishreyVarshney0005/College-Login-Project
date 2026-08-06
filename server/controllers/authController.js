const db = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const jwtSecret = process.env.JWT_SECRET || "SECRET_KEY";

exports.signup = async (req, res) => {
  const { full_name, email, password } = req.body;

  if (!full_name || !email || !password) {
    return res.status(400).json({ message: "All fields are required." });
  }

  const checkSql = "SELECT id FROM students WHERE email = ?";

  db.query(checkSql, [email], async (err, result) => {
    if (err) {
      return res.status(500).json({ message: "Server error" });
    }

    if (result.length) {
      return res.status(409).json({ message: "Email already registered." });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const sql = "INSERT INTO students(full_name,email,password) VALUES(?,?,?)";

    db.query(sql, [full_name, email, hashedPassword], (err, result) => {
      if (err) {
        return res.status(500).json({ message: "Server error" });
      }

      res.json({
        message: "Student Registered Successfully",
      });
    });
  });
};

exports.login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required." });
  }

  const sql = "SELECT * FROM students WHERE email = ?";

  db.query(sql, [email], async (err, result) => {
    if (err) {
      return res.status(500).json({ message: "Server error" });
    }

    if (!result.length) {
      return res.status(404).json({ message: "User not found." });
    }

    const user = result[0];
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials." });
    }

    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
      },
      jwtSecret,
      {
        expiresIn: "12h",
      }
    );

    const safeUser = {
      id: user.id,
      full_name: user.full_name,
      email: user.email,
      roll_number: user.roll_number,
      branch: user.branch,
      semester: user.semester,
      phone: user.phone,
      address: user.address,
    };

    res.json({ token, user: safeUser });
  });
};