const bodyParser = require("body-parser");
const express = require("express");
const { loginRouter } = require("./route/login.route");
const session = require("express-session");
const { quard } = require("./middlewares/guard");
var MongoDBStore = require('connect-mongodb-session')(session);
const {join} = require("path")

const app = express();
require("dotenv").config()
app.use(express.static(join(__dirname,"assets")))
app.use(bodyParser.urlencoded({extended:true}))
app.use(bodyParser.json())
app.use(require("cors")())
app.set("view engine","ejs")
const oneDay = 1000 * 60 * 60 * 24; // 24 hours
var store = new MongoDBStore({
  uri: 'mongodb://127.0.0.1:27017/connect_mongodb_session_test',
  collection: 'mySessions'
});


app.use(session({
secret: 'thisismysecrctekey',
store:store,
saveUninitialized: false,
cookie: { maxAge: oneDay },
resave: false
}));


app.use("/auth",loginRouter)
app.use("/",quard,(req,res,next)=> {
    res.render("home")
})



app.listen(process.env.PORT,()=> {
    console.log(`welcome from port ${process.env.PORT}`)
})