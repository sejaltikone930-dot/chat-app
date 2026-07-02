const db = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// Register
exports.register = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    db.query(
      "INSERT INTO users(username,email,password) VALUES(?,?,?)",
      [username, email, hashedPassword],
      (err) => {
        if (err) {
          if (err.code === "ER_DUP_ENTRY") {
            return res.status(400).json({
              message: "Email or Username already exists",
            });
          }

          return res.status(500).json(err);
        }

        res.status(201).json({
          message: "User Registered Successfully",
        });
      }
    );
  } catch (error) {
    res.status(500).json(error);
  }
};

// Login
exports.login = (req, res) => {
  const { email, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE email=?",
    [email],
    async (err, result) => {
      if (err) return res.status(500).json(err);

      if (result.length === 0) {
        return res.status(404).json({
          message: "User Not Found",
        });
      }

      const valid = await bcrypt.compare(
        password,
        result[0].password
      );

      if (!valid) {
        return res.status(400).json({
          message: "Wrong Password",
        });
      }

      const token = jwt.sign(
        { id: result[0].id },
        "secretkey",
        { expiresIn: "1d" }
      );

      res.json({
        token,
        user: {
          id: result[0].id,
          username: result[0].username,
          email: result[0].email,
        },
      });
    }
  );
};