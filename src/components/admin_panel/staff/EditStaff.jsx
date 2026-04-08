import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

function EditStaff() {
  const location = useLocation();
  const navigate = useNavigate();
  const staffId = location?.state?.id;
  console.log(staffId, "staff here");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [contact, setContact] = useState("");
  const [shift, setShift] = useState("");
  const [role, setRole] = useState("");
  const [dob, setDob] = useState("");
  const [salary, setSalary] = useState("");
  const [address, setAddress] = useState("");
  const [gender, setGender] = useState("");
  const [message, setMessage] = useState(false);
  const [fillupmessage, setFillupMessage] = useState(false);
  useEffect(() => {
    if (staffId !== undefined) {
      axios
        .get(`http://localhost:8080/getStaffById/${staffId}`)
        .then((response) => {
          if (response.status === 200) {
            console.log(response.data.staffData[0]);
            setContact(response.data.staffData[0].contact);
            setEmail(response.data.staffData[0].email);
            setDob(response.data.staffData[0].date_of_birth);
            setRole(response.data.staffData[0].role);
            setAddress(response.data.staffData[0].address);
            setShift(response.data.staffData[0].shift);
            setGender(response.data.staffData[0].gender);
            setSalary(response.data.staffData[0].salary);
            setName(response.data.staffData[0].name);
            setPassword(response.data.staffData[0].password);
          }
        })
        .catch((error) => {
          console.error("Error fetching data:", error);
        });
    }
  }, [staffId]);

  async function handleUpdateStaff(e) {
    e.preventDefault();
    if (
      !name ||
      !email ||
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
      const response = await axios.post("http://localhost:8080/updateStaff", {
        name,
        email,
        password,
        contact,
        shift,
        role,
        dob,
        salary,
        address,
        gender,
        staffId,
      });
      if (response.data.success) {
        navigate("/managestaff");
      } else {
        setMessage(true);
      }
    }
  }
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
                value={name}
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
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <label htmlFor="floatingInput">Email address</label>
            </div>
            <div className="form-floating" id="input-width">
              <input
                type="text"
                className="form-control"
                id="floatingPassword"
                placeholder="Password"
                value={password}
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
                value={contact}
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
                value={shift}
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
                value={role}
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
                value={dob}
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
                value={salary}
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
                value={address}
                placeholder="Enter Address of the employee"
                onChange={(e) => setAddress(e.target.value)}
              ></textarea>
            </div>
            <br />
            <div id="gender">
              <br />
              <h3>Select Gender</h3>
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
              onClick={handleUpdateStaff}
            >
              Click here to edit this employee
            </button>
            <a
              className="btn btn-primary"
              href="/managestaff"
              role="button"
              id="view-staff"
            >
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

export default EditStaff;
