
import React, { useState ,useEffect} from "react";
import axios from "axios";
  import { ToastContainer, toast } from 'react-toastify';




//user enquirt form..?

export default function Enquiry() {

//insert state.. 
const [formData, setFormData] = useState({
  name: "",
  email: "",
  phone: "",
  message: ""
});

//change value handler..?
const getValue = (e) => {
  const { name, value } = e.target;
  

  setFormData({
    ...formData,
    [name]: value
  });
};

//submit handler when click on submit..?
const saveEnquiry = async (e) => {
  e.preventDefault();

  try {

    let response;

    if (editId !== "") {

      response = await axios.put(
        `http://localhost:8000/website/api/enquiry/update/${editId}`,
        formData
      );

    } else {

      response = await axios.post(
        "http://localhost:8000/website/api/enquiry/insert",
        formData
      );

    }

    toast.success(response.data.msg);

    setFormData({
      name: "",
      email: "",
      phone: "",
      message: ""
    });

    setEditId("");

    getEnquiry();

  } catch (error) {
    console.log(error);
    toast.error("Something went wrong");
  }
};



//view state..

const [enquiryList, setEnquiryList] = useState([]);

//view function..

const getEnquiry = async () => {
  try {
    let response = await axios.get(
      "http://localhost:8000/website/api/enquiry/view"
    );


    console.log(response.data);

    setEnquiryList(response.data.data);
  } catch (error) {
    console.log(error);
    toast.error("Failed to load enquiries");
  }
};

useEffect(() => {
  getEnquiry();
}, []);


//delete logic..?
 const deleteEnquiry = async (id) => {
  console.log("Delete clicked", id);
  let confirmDelete = window.confirm(
    "Are you sure you want to delete this enquiry?"
  );

  if (!confirmDelete) return;

  try {
    let response = await axios.delete(
      `http://localhost:8000/website/api/enquiry/delete/${id}`
    );

    toast.success(response.data.msg);

    getEnquiry(); // table refresh
  } catch (error) {
    console.log(error);
    toast.error("Delete Failed");
  }
};

//update state..?
const [editId, setEditId] = useState("");

//update function
const editRow = (item) => {
  setFormData({
    name: item.name,
    email: item.email,
    phone: item.phone,
    message: item.message
  });

  setEditId(item._id);
};
//our code of form and table...?

  return (
    <>
    <ToastContainer/>
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-center mb-8">
        Enquiry Now
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-[35%_auto] gap-8">

        {/* Left Side Form */}
        <div className="bg-white shadow-lg rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">
            Enquiry Form
          </h2>

          <form className="space-y-4" onSubmit={saveEnquiry}>


            <div>
              <label className="block mb-1 font-medium">
                Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={getValue}
                placeholder="Enter Name"
                className="w-full border border-gray-300 rounded-md p-2"/>
              
            </div>


            <div>
              <label className="block mb-1 font-medium">
                Email
              </label>
             <input
              type="email"
              name="email"
              value={formData.email}
              onChange={getValue}
              placeholder="Enter Email"
              className="w-full border border-gray-300 rounded-md p-2"/>
            
            </div>


            <div>
              <label className="block mb-1 font-medium">
                Phone
              </label>
              <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={getValue}
              placeholder="Enter Phone Number"
              className="w-full border border-gray-300 rounded-md p-2"/>
            
            </div>


            <div>
              <label className="block mb-1 font-medium">
                Message
              </label>
             <textarea
              rows="4"
              name="message"
              value={formData.message}
              onChange={getValue}
              placeholder="Enter Message"
              className="w-full border border-gray-300 rounded-md p-2">
            </textarea>
            </div>


             <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700"
              >
                {editId ? "Update Enquiry" : "Save Enquiry"}
              </button>

          </form>
        </div>

        {/* Right Side Table */}
        <div className="bg-white shadow-lg rounded-lg p-6 overflow-x-auto">
          <h2 className="text-xl font-semibold mb-4">
            Enquiry List
          </h2>

          <table className="w-full border border-gray-300">
            <thead>
              <tr className="bg-gray-200">
                <th className="border p-3">Sr No</th>
                <th className="border p-3">Name</th>
                <th className="border p-3">Email</th>
                <th className="border p-3">Phone</th>
                <th className="border p-3">Message</th>
                <th className="border p-3">Action</th>
              </tr>
            </thead>

            <tbody>
                {
                  enquiryList.length > 0
                  ?
                  enquiryList.map((item, index) => (
                    <tr key={item._id}>
                      <td className="border p-3">{index + 1}</td>
                      <td className="border p-3">{item.name}</td>
                      <td className="border p-3">{item.email}</td>
                      <td className="border p-3">{item.phone}</td>
                      <td className="border p-3">{item.message}</td>
                      <td className="border p-3">
                       <button
                          onClick={() => deleteEnquiry(item._id)}
                          className="bg-red-500 text-white px-3 py-1 rounded">
                                       Delete
                        </button>
                          <button
                              type="button"
                            className="bg-green-500 text-white px-3 py-1 rounded mr-2"
                            onClick={() => editRow(item)}
                          >
                            Edit
                          </button>

                      </td>
                    </tr>
                  ))
                  :
                  <tr>
                    <td colSpan="6" className="text-center p-3">
                      No Enquiry Found
                    </td>
                  </tr>
                }
          </tbody>

        </table>
        </div>

      </div>
    </div>
    </>
  );
}
