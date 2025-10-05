const mongoose = require("mongoose");
const path =require("path");
const express =require ("express");
const app = express();
const port =8080;
const Passenger =require("./model/passenger.js");
const ejsMate = require("ejs-mate");
const methodOverride = require("method-override");
const { data: passengers } = require("./init/data.js");
const session = require("express-session");
const flash =require("connect-flash");

app.set("views" ,path.join(__dirname ,"views"));
app.set("view engine" ,"ejs");
app.use(express.static(path.join(__dirname ,"/public")));
app.engine("ejs" ,ejsMate);
app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));

const passport =require("passport");
const LocalStrategy =require("passport-local");
const User = require("./model/User.js");
main()
.then(() =>{
    console.log("connection successful");
})
.catch((err)=>{
    console.log(err);
});

async function main(){
    await mongoose.connect('mongodb://127.0.0.1:27017/TripAppointment');
}
const sessionOptions ={
    secret :"mysupersecret",
    resave:false,
    saveUninitialized:true,
};
app.use(session(sessionOptions));
app.use(flash());

const passengerRouter =require("./routes/passenger.js");
const userRouter =require("./routes/user.js");

app.use((req,res ,next)=>{
    res.locals.success =req.flash("success");
    res.locals.error =req.flash("error");
    // console.log(res.locals.success);
    next();
});

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser()); //store
passport.deserializeUser(User.deserializeUser()); //remove

app.use("/passengers" ,passengerRouter);
app.use("/" ,userRouter);
app.get("/events", async (req, res) => {
  const passengers = await Passenger.find({});
  const events = passengers.map(p => ({
    title: p.name,
    start: p.date.toISOString(),          // the date of travel
    extendedProps: {
      passengerId: p._id,  // THIS IS IMPORTANT
      email: p.email,
      phoneNo: p.phoneNo
    }
  }));
  res.json(events);
});
app.get("/home", (req, res) => {
  res.render("tripManager/calender");  // looks for views/calendar.ejs
});
app.listen(port,(req,res)=>{
    console.log(`listening to port ${port}`);
});
