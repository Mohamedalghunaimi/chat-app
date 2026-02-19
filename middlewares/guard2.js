const guard2 = (req,res,next) => {
    if(req.session.userID) {
        res.redirect("/")
    }
    else {
        next()
    }
}
module.exports = {
    guard2
}