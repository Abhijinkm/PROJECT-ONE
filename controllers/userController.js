// const mongoose=require("mongoose");
const User=require("../models/userModel") 
exports.register=async (req,res)=>{
    const{name,gmail,password,age}=req.body
    const extUser= await User.findOne({gmail:gmail})
    if(extUser){
        res.status(400).json({message:"user already exist"})
        return
    }
    const user=new User({
        name,
        gmail,
        password
    })
    await user.save()
    res.status(200).json({message:"user registered successfully",user})
}