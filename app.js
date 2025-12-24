const express=require("express")
const mongoose=require("mongoose")
const userRouter=require("./Routers/userRouter")
const app=express()
app.use(express.json())
app.use("/user",userRouter)
app.get("/",(req,res)=>{
    res.send("hello world")
})
mongoose.connect("mongodb://127.0.0.1:27017/test").then(()=>{
    console.log("connected to mongodb");
    
})

app.listen(3000,()=>{
    console.log("server is running  at http://localhost:3000")
})