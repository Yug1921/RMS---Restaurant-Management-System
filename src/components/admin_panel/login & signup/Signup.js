import React from "react";
import "./Signup.css";
import { useNavigate } from "react-router-dom";

function Signup() {
  return (
    <>
      <div className="bg-img">
        <div className="content">
          <header>Sign-up Form</header>
          <form action="#">
            <div className="field space">
              <span className="fa fa-user" />
              <input type="text" required="" placeholder="User-Name" />
            </div>
            <div className="field space">
              <span className="fa fa-user" />
              <input type="text" required="" placeholder="Email" />
            </div>
            <div className="field space">
              <span className="fa fa-lock" />
              <input
                type="password"
                className="pass-key"
                required=""
                placeholder="Password"
              />
              <span className="show">SHOW</span>
            </div>
            {/* <div class="pass">
            <a href="#">Forgot Password?</a>
         </div> */}
            <div className="field space">
              <input type="submit" defaultValue="Sign-up" />
            </div>
          </form>
          <div className="login">Or Sign-up with</div>
          <div className="links">
            <div className="facebook">
              <i className="fab fa-facebook-f">
                <span>Facebook</span>
              </i>
            </div>
            <div className="instagram">
              <i className="fab fa-google">
                <span>Goolge</span>
              </i>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Signup;
