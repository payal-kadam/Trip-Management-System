const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const passport = require("passport");
const User = require("../model/User.js");
const { verifyToken, JWT_SECRET } = require("../middleware/auth.js");

function createToken(user) {
  return jwt.sign(
    { id: user._id, username: user.username, email: user.email },
    JWT_SECRET,
    { expiresIn: "7d" }
  );
}

// POST Signup -> returns JWT token + user
router.post("/signup", async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const newUser = new User({ email, username });
    const registeredUser = await User.register(newUser, password);
    const token = createToken(registeredUser);

    res.status(201).json({
      token,
      user: { id: registeredUser._id, username: registeredUser.username, email: registeredUser.email },
    });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// POST Login -> returns JWT token + user
router.post("/login", (req, res, next) => {
  passport.authenticate("local", { session: false }, (err, user, info) => {
    if (err) return next(err);
    if (!user) {
      return res.status(401).json({ error: info?.message || "Invalid username or password" });
    }
    const token = createToken(user);
    return res.json({
      token,
      user: { id: user._id, username: user.username, email: user.email },
    });
  })(req, res, next);
});

// GET Current User (verifies stored JWT on page refresh)
router.get("/current-user", verifyToken, (req, res) => {
  res.json({ user: req.user });
});

module.exports = router;
