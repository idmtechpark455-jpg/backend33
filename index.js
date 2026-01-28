let express = require("express")
let app = express()
let mongoose = require("mongoose")
let body = require("body-parser")
app.use(body.json())
let port = 2005
let cors = require("cors")
app.use(cors())

mongoose.connect("mongodb+srv://idm:root@cluster0.lj3ph6g.mongodb.net/bhaarath?appName=Cluster0").then(()=>{
    console.log("db connected")
})

let signup = mongoose.model("Signup",{
    Name:String,
    Email:String,
    Password:String,
    Age:Number
})

app.post("/signup",async(req,res)=>{
    let {Name,Email,Password,Age} = req.body
    let data = new signup({Name,Email,Password,Age})
    await data.save()
    res.json({msg:"data saved crt",data})
})

app.get("/get",async(req,res)=>{
    let data = await signup.find()
    res.json({msg:"data get successfully",data})
})

app.put("/puts/:id",async(req,res)=>{
    let {id} = req.params
    let data = await signup.findByIdAndUpdate(id)
    data.Name = req.body.Name
    await data.save()
    res.json({msg:"data updated successfully",data})
})

app.delete("/del/:id",async(req,res)=>{
    let {id}=req.params
    let data = await signup.findByIdAndDelete(id)
    res.json({msg:"data deleted",data})
})

app.listen(port,()=>{
    console.log("server running",port)
})
