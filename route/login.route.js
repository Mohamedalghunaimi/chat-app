const { getLogin, postLogin, logOut } = require("../controller/login.controller")
const { getRegister, postRegister, forgetPasswordGet, forgetPasswordPost, resetPasswordGet, resetpasswordPost } = require("../controller/register.controller")
const { guard2 } = require("../middlewares/guard2")

const loginRouter = require("express").Router()

loginRouter.route("/login").get(guard2,getLogin).post(postLogin)
loginRouter.route("/register").get(guard2,getRegister).post(postRegister)
loginRouter.route("/destroy").post(logOut)
loginRouter.route("/forgetpassword").get(forgetPasswordGet).post(forgetPasswordPost)
loginRouter.route("/reset/:token/:userId").get(resetPasswordGet).post(resetpasswordPost)

module.exports={
    loginRouter
}