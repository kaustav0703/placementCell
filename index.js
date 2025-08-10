import express from "express";
import bodyParser from "body-parser";
import cookieParser from "cookie-parser";
const app = express();
const port = process.env.PORT || 8000;
import connectToDB from "./config/mongoose.js";
import dotenv from "dotenv";

dotenv.config();

app.use(
  bodyParser.urlencoded({
    extended: false,
  })
);

// used for sessions
import session from "express-session";
import passport from "passport";
import passportLocal from "./config/passport.js";

import MongoStore from "connect-mongo";

app.use(cookieParser());

// set up view engine
app.set("view engine", "ejs");
app.set("views", "./views");

// 1️⃣ Session middleware must be added BEFORE passport.session()
app.use(
  session({
    secret: process.env.SESSION_SECRET || "someRandomSecret",
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false }, // secure: true only with HTTPS
  })
);

// 2️⃣ Passport initialization
app.use(passport.initialize());
app.use(passport.session());

// sets the authenticated user in the response
app.use(passport.setAuthenticatedUser);

// using express routers
import appRoutes from "./routes/index.js"
app.use('/', appRoutes);

// using bodyParser
app.use(bodyParser.json());

// connecting to the database
connectToDB()
  .then(() => {
    console.log("succesfully connected to database");
    // listening to the port 8000;
    app.listen(port, (err) => {
      if (err) {
        console.log("error in starting the server", err);
        return;
      }
      console.log("server is succesfully running on port 8000");
    });
  })
  .catch((err) => {
    console.log("error in connecting to database", err);
  })
