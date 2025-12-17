

import React, { useState } from "react";
import './Trackorder.css';
function Trackorder(){
    const [formData, setFormData] = useState({
    email: "",
    number: "",
  });

  const [errors, setErrors] = useState({});

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Simple validation
  const validateForm = () => {
    let newErrors = {};
    if (!formData.email.includes("@")) newErrors.email = "Valid email required";
    if (formData.number.length < 6)
      newErrors.number = "Enter correct Order Number";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle submit
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      console.log("✅ Submitted:", formData);
      alert("Track Order Successful!");
      // Reset form
      setFormData({  email: "", number: "" });
    }
  };
    return(
        <>
        <button type="button" class="btn button-login" data-bs-toggle="modal" data-bs-target="#exampleModal" data-bs-whatever="@mdo">Track Order</button>
    <div class="modal fade body" id="exampleModal" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
  <div class="modal-dialog ">
    <div class="modal-content cont">
      <button type="button" class="btn-close bt" data-bs-dismiss="modal" aria-label="Close"></button>
        <div className="form-box register">
           
      <h4 className="title animation" style={{ "--i": 17, "--j": 1 }}>
       TRACK ORDER
      </h4>
      <p className="p">Please enter your details to track your order</p>
       <div class="modal-body ">
      <form onSubmit={handleSubmit}>
        {/* Username */}
    

        {/* Email */}
        <div className="input-box animation" style={{ "--i": 19, "--j": 3 }}>
          <label></label>
          <input
            type="email"
            name="email"
            placeholder="Email Address*"
            value={formData.email}
            onChange={handleChange}
            required
          />
          
          <i className="bx bxs-envelope"></i>
          {errors.email && <span className="error">{errors.email}</span>}
        </div>

        {/* Password */}
        <div className="input-box animation" style={{ "--i": 20, "--j": 4 }}>
          <label></label>
          <input
            type="text"
            name="number"
            placeholder="Order Number*"
            value={formData.number}
            onChange={handleChange}
            required
          />
          
          <i className="bx bxs-lock-alt"></i>
          {errors.number && <span className="error">{errors.number}</span>}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="btn animation"
          style={{ "--i": 21, "--j": 5 }}
        >
          TRACK ORDER
        </button>
      </form></div>
    </div>
       </div></div></div>
        </>
    );
}
export default Trackorder;







