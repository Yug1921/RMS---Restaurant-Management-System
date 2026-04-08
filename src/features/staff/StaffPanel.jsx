import React from "react";
import "../../components/staff_panel/Staff_panel.css";
import { useNavigate } from "react-router-dom";

function StaffPanel() {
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
        break;
    }
  }

  return (
    <div className="motu">
      <div className="staff-container">
        <nav className="staff-nav">
          <ul>
            <li>
              <a href="/staffpanel" className="staff-logo">
                <span className="nav-item">Dashboard</span>
              </a>
            </li>
            <li>
              <a href="/staffpanel" className="staff-a">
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
                  <p>Operational control</p>
                  <button onClick={(e) => handleClick(e, "managemenu")}>Open</button>
                  <i className="las la-shopping-cart" />
                </div>
                <div className="box-staff">
                  <h3>Manage Inventory</h3>
                  <p>Stock monitoring</p>
                  <button onClick={(e) => handleClick(e, "manageinventory")}>Open</button>
                  <i className="las la-boxes" />
                </div>
                <div className="box-staff">
                  <h3>Manage Tables</h3>
                  <p>Reservation flow</p>
                  <button onClick={(e) => handleClick(e, "manageorder")}>Open</button>
                  <i className="las la-table" />
                </div>
              </div>
            </div>
          </section>
        </section>
      </div>
    </div>
  );
}

export default StaffPanel;