const mongoose= require("mongoose");
const userSchema= new mongoose.Schema({
    name:{
        type:String,
        required:[true,"enter your name"]
    },
    gmail:{
        type:String,
        required:[true,"enter your gmail"

        ]
    },
    password:{
        type:String,
        required:[true,"enter your password"],
        minlength:[6,"must contain 6 characters"]
    }
})

module.exports = mongoose.model("User",userSchema)