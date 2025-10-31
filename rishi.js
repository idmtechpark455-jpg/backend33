let express = require("express");
let app = express();
let port = 2000;
let mongoose = require("mongoose");
let cors = require("cors");
let bcrypt = require("bcrypt");
let body = require("body-parser")
app.use(express.json());
app.use(cors());


mongoose.connect("mongodb+srv://idm:root@cluster0.lj3ph6g.mongodb.net/Idm?retryWrites=true&w=majority&appName=Cluster0").then(() => {
        console.log("database connected");
    });


let sign = mongoose.model("form",{
    Name:String,
    Email:String,
    Phone:Number,
    Password:String
})

app.post("/main",async(req,res)=>{
    let data = new sign(req.body)
    await data.save()
    res.json({msg:"data saved",data})
})


app.listen(port, () => {
    console.log("Server running on port", port);
});

/*          */