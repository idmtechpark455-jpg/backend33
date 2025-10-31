let express = require("express")
let app = express();
let port = 2005;
let mongoose = require("mongoose")
let cors = require("cors")
let bcyprt = require("bcrypt")
let body = require("body-parser")

app.use(express.json())
app.use(cors())

mongoose.connect("mongodb+srv://idm:root@cluster0.lj3ph6g.mongodb.net/Idm?retryWrites=true&w=majority&appName=Cluster0").then(()=>{
    console.log("Db connected")
})
let signup =mongoose.model("signup",{
    Name:String,
    Age:Number,
    Gender:String
})

// app.post("/home",async(req,res)=>{
//     // let {Name,Age,Gender}=req.body
//     let data = new signup(req.body)
//     await data.save()
//     res.json({msg:"data saved",data})
// })

// app.get("/",async(req,res)=>{
//     // let data = await signup.findOne({Name:"Rishi"})
//     let data = await  signup.find()
//     res.json({msg:"Data get successfull",data})
// })
// app.delete("/del/:id",async(req,res)=>{
//     let {id} = req.params
//     let data = await signup.findByIdAndDelete(id)
//     res.json({msg:"data deleted okay",data})
// })

// app.put("/update/:id",async(req,res)=>{
//     let {id}=req.params
//     let data = await signup.findByIdAndUpdate(id)
//     data.Name=req.body.Name
//     data.Age=req.body.Age
//     data.save()
//     res.json({msg:"data updated successfull",data})
// })


// let fornt = mongoose.model("fornt",{
//     Name:String
// })

// app.post("/main",async(req,res)=>{
//     let data = new fornt(req.body)
//     await data.save()
//     res.json({msg:"data saved",data})
// })


let signup2 =new mongoose.model("newsign",{
    Name:String,
    Email:String,
    Password:String
})

app.post("/",async(req,res)=>{
    let {Name,Email,Password}=req.body
    let user = await signup2.findOne({Email})
    if(user){
        res.json({msg:"user Email already exits"})
    }
    else{
        let hashed = await bcyprt.hash(Password,10)
        let data = new signup2({Name,Email,Password:hashed})
        await data.save()
        res.json({msg:"data post successfull",data})
    }
})

app.post("/get",async(req,res)=>{
    let {Email,Password}=req.body
    let user = await signup2.findOne({Email})
    if(user){
        let compared = await bcyprt.compare(Password,user.Password)
        if(compared){
            res.json({Msg:"login user successfully"})
        }else{
            res.json({msg:"wrong password user"})
        }
    }else{
        res.json({msg:"no user email found"})
    }
})
app.listen(port,()=>{
    console.log("Server running",port)
})