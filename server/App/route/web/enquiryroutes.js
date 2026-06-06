let express=require("express");
const { enquiryinsert ,enquiryview,enquirydelete, enquiryupdate} = require("../../controller/web/enquirycontroller");
const enquiryroutes=express.Router();

enquiryroutes.post("/insert",enquiryinsert)
enquiryroutes.get("/view",enquiryview)
enquiryroutes.delete("/delete/:id",enquirydelete)
enquiryroutes.put("/update/:id",enquiryupdate)

module.exports=enquiryroutes