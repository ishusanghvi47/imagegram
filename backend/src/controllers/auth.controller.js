const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
  res.status(201).json({ message: "User registered" });
};

exports.login = async (req, res) => {
  const token = jwt.sign({ userId: 1 }, "secret", { expiresIn: "1h" });
  res.json({ token });
};
