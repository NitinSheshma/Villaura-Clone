// =================== The Villaura ===================
if(process.env.NODE_ENV !="production"){
    require('dotenv').config()
  
}



// =============== REQUIRE ===============
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const ExpressError = require("./utils/ExpressEgitrror.js");
const listingsRouter=require("./routes/listing.js");
const reviewsRouter=require("./routes/review.js");
const session=require("express-session");

const flash=require("connect-flash");
const passport=require("passport");
const LocalStrategy=require("passport-local");
const User=require("./models/user.js"); //S chema
const userRouter=require("./routes/user.js");//route

const MongoStore = require('connect-mongo');



// =============== DATABASE ===============
// const MONGO_URL = "mongodb://localhost:27017/villaura";
const dbUrl=process.env.ATLASDB_URL;

async function main() {
    await mongoose.connect(dbUrl);
    console.log("Connected to MongoDB");
}
main().catch((err) => {
    console.error("MongoDB connection error:", err);
});


const store=MongoStore.create({
    mongoUrl:dbUrl,
    crypto:{
        secret:process.env.SECRET,
        
    },
    touchAfter:24* 3600,

})

store.on("error",(err)=>{
    console.log("Error in mongo server Store",err)
})

const sessionOption={
    store,
    secret:process.env.SECRET,
    resave:false,
    saveUninitialized:true,
    cookie:{
        expires:Date.now()+7*60*60*60*1000,
        maxAge:7*60*60*60*1000,
        httpOnly:true
    }
    
}

// Home Route
// app.get("/", (req, res) => {
//     res.send("Hi, I am root");
// });


app.use(session(sessionOption));
app.use(flash());
app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());



app.use((req,res,next)=>{
res.locals.success=req.flash("success");
res.locals.error=req.flash("error");
res.locals.currUser=req.user;
next();
})





// =============== APP CONFIG ===============
app.engine("ejs", ejsMate);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// =============== MIDDLEWARE ===============
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "/public")));




app.use("/listings",listingsRouter);
app.use("/listings/:id/reviews",reviewsRouter);
app.use("/",userRouter);


// =============== 404 Catch-All ===============
app.all(/.*/, (req, res, next) => {
    next(new ExpressError(404, "Page Not Found"));
});

// =============== GLOBAL ERROR HANDLER ===============
app.use((err, req, res, next) => {
    let { statusCode = 500, message = "Something went wrong!" } = err;
    // console.error("Error:", err);
    res.render("error.ejs",{err})
});

// =============== SERVER START ===============
app.listen(8080, () => {
    console.log("Villaura: Server started on http://localhost:8080");
});
