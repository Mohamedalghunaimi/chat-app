const { User, main } = require("../model/user");
const bcrypt = require('bcryptjs');

require("dotenv").config()

const getLogin = async(req,res,next)=> {
    res.render("login")

}
const postLogin = async(req,res,next) => {
    const {email,password} = req.body ;
    try {
        await main();
        const user = await User.findOne({email})
        if(!user) {
            return res.json({success:"false",message:"user is already not exists"})
        }
        const checkPassword = await bcrypt.compare(password, user.password);
        if(!checkPassword)res.json({success:"false",message:"password is wrong"})
        req.session.userID = user._id
        res.redirect("/")

    }catch(err) {
        console.log(err);
    }
}

const logOut = async(req,res,next) => {
    req.session.destroy((err)=> {
        res.redirect("/auth/login")
    })
}



module.exports = {
    getLogin,postLogin,logOut
}