const enquirymodel = require("../../model/userenquirymodel");

// INSERT
let enquiryinsert = async (req, res) => {

    let { name, email, phone, message } = req.body;

    try {

        let enquiry = new enquirymodel({
            name,
            email,
            phone,
            message
        });

        await enquiry.save();

        res.send({
            status: 1,
            msg: "Inserted Successfully"
        });

    } catch (err) {

        res.send({
            status: 0,
            msg: "Error",
            error: err.message
        });

    }
};

// VIEW
let enquiryview = async (req, res) => {

    try {

        let enquirylist = await enquirymodel.find();

        res.send({
            status: 1,
            data: enquirylist
        });

    } catch (err) {

        res.send({
            status: 0,
            msg: "Error",
            error: err.message
        });

    }
};

// DELETE
let enquirydelete = async (req, res) => {

    try {

        let enquiryid = req.params.id;

        let deleteres = await enquirymodel.deleteOne({
            _id: enquiryid
        });

        res.send({
            status: 1,
            msg: "Deleted Successfully",
            data: deleteres
        });

    } catch (err) {

        res.send({
            status: 0,
            msg: "Error",
            error: err.message
        });

    }
};

// UPDATE
let enquiryupdate = async (req, res) => {

    try {

        let enquiryid = req.params.id;

        let { name, email, phone, message } = req.body;

        let updateres = await enquirymodel.updateOne(
            { _id: enquiryid },
            {
                $set: {
                    name,
                    email,
                    phone,
                    message
                }
            }
        );

        res.send({
            status: 1,
            msg: "Updated Successfully",
            data: updateres
        });

    } catch (err) {

        res.send({
            status: 0,
            msg: "Error",
            error: err.message
        });

    }
};

module.exports = {
    enquiryinsert,
    enquiryview,
    enquirydelete,
    enquiryupdate
};