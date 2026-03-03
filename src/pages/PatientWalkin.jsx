import React, { useState } from "react";
import "../styles/patientWalkin.css";

const PatientWalkin = () => {
  const [formData, setFormData] = useState({
    consultationTime: "13:30",
    purpose: "",
    firstName: "",
    lastName: "",
    dob: "",
    age: "",
    ageType: "years",
    gender: "",
    address: "",
    mobile: "",
    email: "",
    note: ""
  });

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setFormData({
      ...formData,
      [name]: type === "radio" ? value : value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    alert("Form Submitted");
  };

  const handleClear = () => {
    setFormData({
      consultationTime: "",
      purpose: "",
      firstName: "",
      lastName: "",
      dob: "",
      age: "",
      ageType: "years",
      gender: "",
      address: "",
      mobile: "",
      email: "",
      note: ""
    });
  };

  return (
    <div className="container mt-5 mb-5">
      <div className="card shadow p-4">
        <h4 className="text-center mb-4">Patient - Walkin</h4>

        <div className="row">
        
          <div className="col-md-3 text-center border-end">
            <div className="border p-3 mb-3">
              <p>[Doctor Image]</p>
            </div>
            <h6>Dr. Kumaravel</h6>
            <p className="text-muted">MBBS, FRCS</p>
          </div>

        
          <div className="col-md-9">
            <form onSubmit={handleSubmit}>
        
              <div className="mb-3 row">
                <label className="col-sm-4 col-form-label">
                  Consultation Time
                </label>
                <div className="col-sm-8">
                  <input
                    type="time"
                    className="form-control"
                    name="consultationTime"
                    value={formData.consultationTime}
                    onChange={handleChange}
                  />
                </div>
              </div>


              <div className="mb-3 row">
                <label className="col-sm-4 col-form-label">Purpose</label>
                <div className="col-sm-8">
                  <div className="form-check form-check-inline">
                    <input
                      type="radio"
                      className="form-check-input"
                      name="purpose"
                      value="Wellness"
                      onChange={handleChange}
                    />
                    <label className="form-check-label">Wellness</label>
                  </div>
                  <div className="form-check form-check-inline">
                    <input
                      type="radio"
                      className="form-check-input"
                      name="purpose"
                      value="Illness"
                      onChange={handleChange}
                    />
                    <label className="form-check-label">Illness</label>
                  </div>
                </div>
              </div>

            
              <div className="mb-3 row">
                <label className="col-sm-4 col-form-label">First Name</label>
                <div className="col-sm-8">
                  <input
                    type="text"
                    className="form-control"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="mb-3 row">
                <label className="col-sm-4 col-form-label">Last Name</label>
                <div className="col-sm-8">
                  <input
                    type="text"
                    className="form-control"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                  />
                </div>
              </div>

            
              <div className="mb-3 row">
                <label className="col-sm-4 col-form-label">Date of Birth</label>
                <div className="col-sm-8">
                  <input
                    type="date"
                    className="form-control"
                    name="dob"
                    value={formData.dob}
                    onChange={handleChange}
                  />
                </div>
              </div>

             
              <div className="mb-3 row">
                <label className="col-sm-4 col-form-label">Age</label>
                <div className="col-sm-4">
                  <input
                    type="number"
                    className="form-control"
                    name="age"
                    value={formData.age}
                    onChange={handleChange}
                  />
                </div>
                <div className="col-sm-4">
                  <select
                    className="form-select"
                    name="ageType"
                    value={formData.ageType}
                    onChange={handleChange}
                  >
                    <option value="years">Years</option>
                    <option value="months">Months</option>
                  </select>
                </div>
              </div>
 
              <div className="mb-3 row">
                <label className="col-sm-4 col-form-label">Gender</label>
                <div className="col-sm-8">
                  <div className="form-check form-check-inline">
                    <input
                      type="radio"
                      className="form-check-input"
                      name="gender"
                      value="Male"
                      onChange={handleChange}
                    />
                    <label className="form-check-label">Male</label>
                  </div>
                  <div className="form-check form-check-inline">
                    <input
                      type="radio"
                      className="form-check-input"
                      name="gender"
                      value="Female"
                      onChange={handleChange}
                    />
                    <label className="form-check-label">Female</label>
                  </div>
                </div>
              </div>

        
              <div className="mb-3 row">
                <label className="col-sm-4 col-form-label">
                  Primary Address
                </label>
                <div className="col-sm-8">
                  <textarea
                    className="form-control"
                    rows="2"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                  />
                </div>
              </div>

         
              <div className="mb-3 row">
                <label className="col-sm-4 col-form-label">
                  Mobile Number
                </label>
                <div className="col-sm-8">
                  <input
                    type="text"
                    className="form-control"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleChange}
                  />
                </div>
              </div>

         
              <div className="mb-3 row">
                <label className="col-sm-4 col-form-label">
                  Email Address
                </label>
                <div className="col-sm-8">
                  <input
                    type="email"
                    className="form-control"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>
              </div>

           
              <div className="mb-3 row">
                <label className="col-sm-4 col-form-label">
                  Compliance Note
                </label>
                <div className="col-sm-8">
                  <textarea
                    className="form-control"
                    rows="3"
                    name="note"
                    value={formData.note}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="text-center mt-4">
                <button type="submit" className="btn btn-primary me-3">
                  Ok
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleClear}
                >
                  Clear
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientWalkin;