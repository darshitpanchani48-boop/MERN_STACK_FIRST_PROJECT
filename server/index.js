let express=require("express")
require('dotenv').config();
let mongoose=require("mongoose");
const enquiryroutes = require("./App/route/web/enquiryroutes");
let app=express()
const cors = require("cors");

app.use(cors());//for api handeling....?
app.use(express.json())

//routes

app.use("/website/api/enquiry",enquiryroutes);

mongoose.connect(process.env.dburl).then(()=>
{
    console.log("connection done...")
    app.listen(process.env.port || 3000,()=>
    {
        console.log("server os running at" + process.env.port)
    })
}).catch((err)=>
{
    console.log(err)
})