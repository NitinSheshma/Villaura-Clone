const User = require("../models/user");


module.exports.renderSignupForm = (req,res)=>{
    res.render("users/signup.ejs")
}

module.exports.renderLoginForm = (req,res ,next)=>{
    req.logout((err)=>{
        if(err){
          return  next(err);
        }
        req.flash("success","you are logged out");
        res.redirect("/listings");
    })
}


module.exports.signup = async (req,res)=>{
    try{
let{username,password,email}=req.body;
    const newuser=new User({email,username});
   const registerUser=await  User.register(newuser,password);
  
   req.login(registerUser,(err)=>{
    if(err){
        return next(err);
    }
    req.flash("success","Successfully Sign up,Welcome to Villaura");
    res.redirect("/listings")
   })
    }
    catch(e){
        req.flash("error",e.message);
        res.redirect("/signup")
    }
    
}


module.exports.login = async (req,res)=>{

        req.flash("success","Welcome back to Villaura")
        const redirectUrl = res.locals.redirectUrl || "/listings";
        // delete req.session.redirectUrl;
        res.redirect(redirectUrl);
    

}