const quard = (req,res,next)=> {
    if(req.session.userID) {
        next()
    }
    else {
        res.redirect("/auth/login")
    }

}

module.exports = {
    quard
}