const express = require("express");
const app = express();
const mongoose = require("mongoose");
const cors = require("cors");
const session = require("express-session");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const { verifyToken } = require("./middleware/auth.js");
const Passenger = require("./model/passenger.js");
const User = require("./model/User.js");
const passengerRouter = require("./routes/passenger.js");
const userRouter = require("./routes/user.js");

const port = 8080;

// 1. Database Connection
async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/TripAppointment");
}
main()
  .then(() => console.log("Connection successful"))
  .catch((err) => console.log(err));

// 2. Middleware (CORS & JSON parsing MUST come after `const app = express()`)
app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 3. Session & Passport Setup
const sessionOptions = {
  secret: "mysupersecret",
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    maxAge: 1000 * 60 * 60 * 24 * 7, // 1 week
  },
};
app.use(session(sessionOptions));

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

// 4. API Routes
app.use("/api/passengers", passengerRouter);
app.use("/api", userRouter);

// Your calendar events route was already returning JSON!
app.get("/api/events",verifyToken, async (req, res) => {
  const passengers = await Passenger.find({});
  const events = passengers.map((p) => ({
    title: p.name,
    start: p.date.toISOString(),
    extendedProps: {
      passengerId: p._id,
      email: p.email,
      phoneNo: p.phoneNo,
    },
  }));
  res.json(events);
});

app.listen(port, () => {
  console.log(`Listening to port ${port}`);
});
