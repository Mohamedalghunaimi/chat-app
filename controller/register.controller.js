const jwt = require("jsonwebtoken");
const { User, main } = require("../model/user");
const bcrypt = require('bcryptjs');

const getRegister = (req,res,next)=> {
    res.render("register")
}
const postRegister = async(req,res,next)=> {
    const {username,email,password} = req.body;
    await main();
    const user = await User.findOne({email})
    if(user){
        return res.json({sucess:"false",message:"user already exists"})
    }
    const salt = await bcrypt.genSalt(10);
    const hashPassword = await bcrypt.hash(password, salt);
    //var token = await jwt.sign({email}, 'shhhhh',{expiresIn:"1h"});
    const newUser = new User({
        username,
        email,
        password:hashPassword,
    })

    await newUser.save()
    res.redirect("/auth/login")


}

const forgetPasswordGet = async(req,res,next)=> {
    res.render("forgetpassword")

}

const forgetPasswordPost = async(req,res,next)=> {
    try {
        const {email} = req.body;
        await main();
        const user = await User.findOne({email})
        if(!user) {return res.json({sucess:false,message:"user is not exists"})}
        var token = jwt.sign({email}, 'shhhhh');
        res.redirect(`/auth/reset/${token}/${user._id}`)
    }catch(err) {

    }

}
const resetPasswordGet = async(req,res,next)=> {
  res.render("resetpassword")

}

const resetpasswordPost = async(req,res,next)=> {
  const {password} = req.body;
  const {userId} = req.params
  try {
    const user = await User.findById(userId)
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);
    user.password = hash;
    await user.save();
    res.redirect("/auth/login")
  }catch(err) {
      console.log(err.message)
  }

}
module.exports = {
    getRegister,
    postRegister,
    forgetPasswordGet,
    forgetPasswordPost,
    resetPasswordGet,
    resetpasswordPost
}