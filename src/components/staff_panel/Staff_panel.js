import React from "react";
import "./Staff_panel.css";
import "./Staff_panel_Images/user.png";
import { useNavigate } from "react-router-dom";

function Staff() {
  const navigate = useNavigate();
  function handleClick(e, status) {
    e.preventDefault();
    switch (status) {
      case "manageorder":
        navigate("/managereservations");
        break;
      case "manageinventory":
        navigate("/manageinventory");
        break;
      case "managemenu":
        navigate("/managemenu");
        break;
      default:
        console.log("error");
    }
  }
  return (
    <div className="motu">
      <span style={{ fontFamily: "verdana, geneva, sans-serif" }}>
        <meta charSet="UTF-8" />
        <title>Dashboard | By Code Info</title>
        <link rel="stylesheet" href="style.css" />
        {/* Font Awesome Cdn Link */}
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css"
        />
        <div className="staff-container">
          <nav className="staff-nav">
            <ul>
              <li>
                <a href="" className="staff-logo">
                  <span className="nav-item">DashBoard</span>
                </a>
              </li>
              <li>
                <a href="" className="staff-a">
                  <i className="fas fa-home" />
                  <span className="staff-nav-item">Home</span>
                </a>
              </li>
            </ul>
          </nav>
          <section className="staff-main">
            <section className="staff-main-course">
              <div className="staff-course-box">
                <div className="course">
                  <div className="box-staff">
                    <h3>Manage Menu</h3>
                    <p>80% - progress</p>
                    <button onClick={(e) => handleClick(e, "managemenu")}>continue</button>
                    <i className="las la-shopping-cart" />
                    {/* <span className="las la-shopping-cart"/> */}
                  </div>
                  <div className="box-staff">
                    <h3>Manage Inventory</h3>
                    <p>30% - progress</p>
                    <button onClick={(e) => handleClick(e, "manageinventory")}>continue</button>
                    <i className="las la-shopping-cart" />
                  </div>
                  <div className="box-staff">
                    <h3>Manage Table</h3>
                    <p>80% - progress</p>
                    <button onClick={(e) => handleClick(e, "manageorder")}>
                      continue
                    </button>
                    <i className="las la-table" />
                  </div>
                </div>
              </div>
            </section>
          </section>
        </div>
      </span>
    </div>
  );
}

export default Staff;
