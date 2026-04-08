import React from "react";
import "./Customer_signup.css";
import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Customer_login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emptymessage, setEmptyMessage] = useState(false);
  const [errorMessage, setErrorMessage] = useState(false);
  const navigate = useNavigate();
  async function emptymsg(e) {
    e.preventDefault();
    if (!email || !password) {
      setEmptyMessage(true);
    } else {
      setEmptyMessage(false);
      const response = await axios.post("http://localhost:8080/customerLogin", {
        email,
        password,
      });
      if (response.data.success) {
        setErrorMessage(false);
        localStorage.setItem("customerAccessToken", response.data.token);
        localStorage.setItem("userName", response.data.usersData[0].name);
        localStorage.setItem("email", response.data.usersData[0].email);
        navigate("/");
      } else {
        setErrorMessage(true);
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
                <h4 className="text-center">Login</h4>
              </div>
              <div className="card-body">
                <form id="signupForm">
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
                  <br />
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
                  {errorMessage && (
                    <span style={{ color: "red" }}>
                      The details you filled are wrong please try again <br />
                      <br />
                    </span>
                  )}
                  <span href="">new to this website??</span>
                  <a href="/customersignup">click here</a>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Customer_login;
