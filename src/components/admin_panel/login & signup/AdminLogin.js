import React, { useState } from "react";
import "./Login.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [emailphone, setEmailPhone] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState(false);
  const [passwordType, setPasswordType] = useState("password");
  const loginUser = async (e) => {
    e.preventDefault();
    const response = await axios.post("http://localhost:8080/login", {
      emailphone,
      password,
    });
    if (response.data.success) {
      localStorage.setItem("adminAccessToken", response.data.token)
      localStorage.setItem("adminUserName", response.data.username)
      localStorage.setItem("adminEmail", response.data.email)
      navigate("/adminpanel");
    } else {
      console.log("error");
      setMessage(true);
    }
  };
  const togglePasswordVisibility = () => {
    setPasswordType((prevType) =>
      prevType === "password" ? "text" : "password"
    );
  };

  return (
    <>
      <div className="bg-img_login">
        <div className="content">
          <header id="admin_login_header">Admin Login Form</header>
          <form action="#" onSubmit={loginUser}>
            <div className="field">
              <span className="fa fa-user" />
              <input
                type="text"
                placeholder="Email or Phone"
                onChange={(e) => setEmailPhone(e.target.value)}
              />
            </div>
            <div className="field space">
              <span className="fa fa-lock" />
              <input
                type={passwordType}
                className="pass-key"
                placeholder="Password"
                onChange={(e) => setPassword(e.target.value)}
              />
              <span className="show" onClick={togglePasswordVisibility}>
                {passwordType === "password" ? "SHOW" : "HIDE"}
              </span>
            </div>
            {message && (
              <span style={{ color: "red" }}>
                Please fill all details correctly!!!
              </span>
            )}
            <div className="pass">
              <a href="#">Forgot Password?</a>
            </div>
            <br />
            <div className="field">
              <input type="submit" defaultValue="LOGIN" />
            </div>
            <br />
          </form>
          <div className="signup">
            Don't have an account?
            <a href="#">Signup Now</a>
          </div>
        </div>
      </div>
    </>
  );
}

export default Login;

// {
//   state: {
//     name: adminUserName,
//     adminData: response.data,
//     loginSession: true,
//   },
// }