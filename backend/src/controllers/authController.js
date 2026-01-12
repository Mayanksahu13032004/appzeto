const User = require("../models/User");
const jwt = require("jsonwebtoken");

// helper to send jwt cookie
const sendToken = (res, payload) => {
  const token = jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: "7d"
  });

  res.cookie("token", token, {
    httpOnly: true,
    sameSite: "strict"
  });
};

// USER SIGNUP
const signup = async (req, res) => {
  const { name, email, password } = req.body;

  const userExists = await User.findOne({ email });
  if (userExists) {
    return res.status(400).json({ message: "User already exists" });
  }

  const user = await User.create({ name, email, password });

  sendToken(res, { id: user._id, role: "user" });

  res.json({
    message: "Signup successful",
    user
  });
};

// LOGIN (USER + HARDCODED ADMIN)
const login = async (req, res) => {
  const { email, password } = req.body;

  // ✅ HARDCODED ADMIN
  if (
    email === process.env.ADMIN_EMAIL &&
    password === process.env.ADMIN_PASSWORD
  ) {
    sendToken(res, { role: "admin" });

    return res.json({
      message: "Admin logged in",
      role: "admin"
    });
  }

  // 👤 NORMAL USER
  const user = await User.findOne({ email });
  if (!user || !(await user.matchPassword(password))) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  sendToken(res, { id: user._id, role: "user" });

  res.json({
    message: "User logged in",
    role: "user",
    user
  });
};

module.exports = {
  signup,
  login
};
