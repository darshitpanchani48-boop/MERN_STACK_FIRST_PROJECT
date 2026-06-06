let mongoose=require("mongoose")
let schema=mongoose.Schema;

let enquiryschema=new schema({

    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    phone:{
        type:String,
        required:true,
        unique:true
    },
    message:{
        type:String,
        required:true
    }
});

let enquirymodel=mongoose.model('Enquiry',enquiryschema);
module.exports=enquirymodel