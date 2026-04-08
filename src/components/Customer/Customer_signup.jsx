import React, { useState } from "react";
import "./Customer_signup.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Customer_signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [contact, setContact] = useState("");
  const [password, setPassword] = useState("");
  const [cpassword, setCPassword] = useState("");
  const [emptymessage, setEmptyMessage] = useState(false);
  const [passwordmessage, setPasswordMessage] = useState(false);
  const [phonenumberMessage, setPhonenumberMessage] = useState(false);
  const navigate = useNavigate();
  async function emptymsg(e) {
    e.preventDefault();
    if (!name || !email || !password || !cpassword || !contact) {
      setEmptyMessage(true);
    } else if (contact.length != 10) {
      setPhonenumberMessage(true);
    } else {
      setPhonenumberMessage(false);
      setEmptyMessage(false);
      if (password !== cpassword) {
        setPasswordMessage(true);
      } else {
        setPasswordMessage(false);
        const response = await axios.post(
          "http://localhost:8080/addNewCustomer",
          {
            name,
            email,
            password,
            contact,
          }
        );
        if (response.data.success) {
          console.log("api gets called");
          localStorage.setItem("customerAccessToken", response.data.token);
          localStorage.setItem("userName", response.data.usersData[0].name);
          localStorage.setItem("email", response.data.usersData[0].email);
          console.log(response.data.usersData[0]);
          navigate("/");
        } else {
          console.log("user maybe exists already");
        }
      }
    }
  }
  return (
    <>
      <div className="customer-signup-container">
        <div className="row justify-content-center">
          <div className="col-md-6">
            <div className="customer-signup-card customer-signup-form">
              <div className="customer-signup-card-header">
                <h4 className="text-center">Sign Up</h4>
              </div>
              <div className="card-body">
                <form id="signupForm">
                  <div className="form-group">
                    <label htmlFor="fullName">Full Name</label>
                    <input
                      type="text"
                      className="form-control"
                      id="fullName"
                      name="fullName"
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <input
                      type="email"
                      className="form-control"
                      id="email"
                      name="email"
                      required=""
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="password">Password</label>
                    <input
                      type="password"
                      className="form-control"
                      id="password"
                      name="password"
                      required=""
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="confirmPassword">Confirm Password</label>
                    <input
                      type="password"
                      className="form-control"
                      id="confirmPassword"
                      name="confirmPassword"
                      required=""
                      onChange={(e) => setCPassword(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="phone">Phone Number</label>
                    <input
                      type="tel"
                      className="form-control"
                      id="phone"
                      name="phone"
                      onChange={(e) => setContact(e.target.value)}
                    />
                    {!phonenumberMessage ? (
                      <small>Please enter a 10-digit phone number.</small>
                    ) : (
                      <small style={{ color: "red" }}>
                        Phone number must be 10 digits long!!
                      </small>
                    )}
                  </div>
                  <button
                    type="submit"
                    className="btn btn-primary btn-block custom-btn"
                    style={{ marginBottom: "10px" }}
                    onClick={emptymsg}
                  >
                    Sign Up
                  </button>
                  {emptymessage && (
                    <span style={{ color: "red" }}>
                      Please Fill all the details <br />
                      <br />
                    </span>
                  )}
                  {passwordmessage && (
                    <span style={{ color: "red" }}>
                      password and confirm password must be same!!
                      <br />
                      <br />
                    </span>
                  )}
                  <span href="">already a member??</span>
                  <a href="/customerlogin">click here</a>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Customer_signup;
