const mongoose = require("mongoose")
require("dotenv").config

const main = async()=> {
    await mongoose.connect(process.env.db_url)
}

const schema = new mongoose.Schema({
    username:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password :{
        type:String,
        required:true,
    },
    token :{
        type:String,
    }
})
const User = mongoose.model("user",schema)

module.exports = {
    User,main
}