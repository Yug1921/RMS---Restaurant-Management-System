import React, { useState } from "react";
import "./AddNewStaff.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";


function AddNewStaff() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [emailaddress, setEmailAddress] = useState("");
  const [password, setPassword] = useState("");
  const [contact, setContact] = useState("");
  const [shift, setShift] = useState("");
  const [role, setRole] = useState("");
  const [dob, setDob] = useState("");
  const [salary, setSalary] = useState("");
  const [address, setAddress] = useState("");
  const [gender, setGender] = useState("");
  const [message, setMessage] = useState(false);
  const [img,setImg] = useState();
  const [fillupmessage, setFillupMessage] = useState(false);

  const staffDetails = async (e) => {
    e.preventDefault();
    if (
      !name ||
      !emailaddress ||
      !password ||
      !contact ||
      !shift ||
      !role ||
      !dob ||
      !salary ||
      !address ||
      !gender
    ) {
      setFillupMessage(true);
    } else {
      setFillupMessage(false);
      const response = await axios.post("http://localhost:8080/addnewstaffdb", {
        name,
        emailaddress,
        password,
        contact,
        shift,
        role,
        dob,
        salary,
        address,
        gender,
      });
      if (response.data.success) {
        navigate("/managestaff");
      } else {
        setMessage(true);
      }
    }
  };

  return (
    <>
      {message === false ? (
        <div className="container-fluid mt-3" id="main">
          {fillupmessage && <h1>Please Fill all the details</h1>}
          <form>
            <div className="form-floating" id="input-width">
              <input
                type="text"
                className="form-control"
                id="floatingPassword"
                placeholder="Enter Name"
                onChange={(e) => setName(e.target.value)}
              />
              <label htmlFor="floatingInput">Name</label>
            </div>
            <div className="form-floating" id="input-width">
              <input
                type="email"
                className="form-control"
                id="floatingInput"
                placeholder="name@example.com"
                onChange={(e) => setEmailAddress(e.target.value)}
              />
              <label htmlFor="floatingInput">Email address</label>
            </div>
            <div className="form-floating" id="input-width">
              <input
                type="password"
                className="form-control"
                id="floatingPassword"
                placeholder="Password"
                onChange={(e) => setPassword(e.target.value)}
              />
              <label htmlFor="floatingPassword">Password</label>
            </div>
            <div className="form-floating" id="input-width">
              <input
                type="number"
                className="form-control"
                id="floatingInput"
                placeholder="Enter Contact"
                onChange={(e) => setContact(e.target.value)}
              />
              <label htmlFor="floatingInput">Contact</label>
            </div>
            <div className="form-floating" id="input-width">
              <input
                type="text"
                className="form-control"
                id="floatingInput"
                placeholder="Enter shift"
                onChange={(e) => setShift(e.target.value)}
              />
              <label htmlFor="floatingInput">Shift</label>
            </div>
            <div className="form-floating" id="input-width">
              <input
                type="text"
                className="form-control"
                id="floatingInput"
                placeholder="Enter role"
                onChange={(e) => setRole(e.target.value)}
              />
              <label htmlFor="floatingInput">Role</label>
            </div>
            <div className="form-floating" id="input-width">
              <input
                type="date"
                className="form-control"
                id="floatingInput"
                placeholder="Enter date"
                onChange={(e) => setDob(e.target.value)}
              />
              <label htmlFor="floatingInput">Date of birth</label>
            </div>
            <div className="form-floating" id="input-width">
              <input
                type="text"
                className="form-control"
                id="salary"
                placeholder="Enter salary of employee"
                onChange={(e) => setSalary(e.target.value)}
              />
              <label htmlFor="floatingInput" id="labelsalary">
                Salary
              </label>
            </div>
            <div className="" id="input-width">
              <textarea
                className="form-control"
                id="exampleFormControlTextarea1"
                rows="3"
                placeholder="Enter Address of the employee"
                onChange={(e) => setAddress(e.target.value)}
              ></textarea>
            </div>
            <div className="form-floating" id="input-width">
              <input
                type="file"
                className="form-control"
                id="salary"
                placeholder="Enter salary of employee"
                onChange={(e) => {
                  setImg(e.target.files[0])
                  console.log("img here", img)
                }}
              />
            </div>
            <br />
            <div id="gender">
              <br />
              <h3>Select Gender</h3>
              <br/>
              <div className="form-check" id="male">
                <input
                  className="form-check-input"
                  type="radio"
                  name="gender"
                  id="flexRadioDefault1"
                  value="male"
                  onChange={(e) => setGender(e.target.value)}
                />
                <b>Male</b>
              </div>
              <br />
              <div className="form-check" id="male">
                <input
                  className="form-check-input"
                  type="radio"
                  name="gender"
                  id="flexRadioDefault1"
                  value="female"
                  onChange={(e) => setGender(e.target.value)}
                />
                <b>Female</b>
              </div>
            </div>
            <br />
            <br />
            <br />
            <button
              type="button"
              className="btn btn-primary"
              onClick={staffDetails}
            >
              Click here to add this employee
            </button>
            <a className="btn btn-primary" href="/managestaff" role="button" id="view-staff">
              View Staff
            </a>
          </form>
        </div>
      ) : (
        <h1>the user you are trying to add already exists</h1>
      )}
    </>
  );
}

export default AddNewStaff;
