import React, { useState } from "react";
import "./AdminPanel.css";
import AdminPanelDashboard from "./AdminPanelDashboard";
import Admin_profile from "./Admin-profile/Admin_profile";
import ManageFeedback from "./ManageFeedback";
import { useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";

function Demo() {
  const [contentValue, setContentValue] = useState("Dashboard");
  const useAdAuth = useAuth()
  let componentToRender = <AdminPanelDashboard />;
  const handleButtonClick = (componentName, event) => {
    event.preventDefault();
    setContentValue(componentName);
  };
  switch (contentValue) {
    case "Dashboard":
      componentToRender = <AdminPanelDashboard />;
      break;
    case "Profile":
      componentToRender = <Admin_profile />;
      break;
    case "feedbacks":
      componentToRender = <ManageFeedback />;
      break;
    default:
      componentToRender = <AdminPanelDashboard />;
      break;
  }
  
  const navigate = useNavigate();
  const deleteDataAfterLogout = (keys) => {
    keys.forEach(key => {
      localStorage.removeItem(key);
    });
    navigate("/login")
  };

  return (
    <>
      <div className="main_adminpanel_body">
        <title>Admin Dashboard</title>
        <link
          rel="stylesheet"
          href="https://maxst.icons8.com/vue-static/landings/line-awesome/line-awesome/1.3.0/css/line-awesome.min.css"
        />
        <input type="checkbox" id="menu-toggle" />
        <div id="admin_sidebar" className="sidebar">
          <div className="side-header">
            <h3>
              <span>Admin</span>
            </h3>
          </div>
          <div className="side-content">
            <div className="profile">
              <h4>Welcome {useAdAuth.adminAuth.adminName}</h4>
              <hr style={{ color: "white" }} />
              <small>Admin</small>
            </div>
            <div className="side-menu">
              <ul>
                <li>
                  <a
                    href=""
                    className={contentValue === "Dashboard" ? "active" : null}
                    onClick={(event) => handleButtonClick("Dashboard", event)}
                  >
                    <span className="las la-home" />
                    <small>Dashboard</small>
                  </a>
                </li>
                <li>
                  <a
                    href=""
                    onClick={(event) => handleButtonClick("Profile", event)}
                    className={contentValue === "Profile" ? "active" : null}
                  >
                    <span className="las la-user-alt" />
                    <small>Profile</small>
                  </a>
                </li>
                <li>
                  <a
                    href=""
                    onClick={(event) => handleButtonClick("feedbacks", event)}
                    className={contentValue === "feedbacks" ? "active" : null}
                  >
                    <span className="las la-envelope" />
                    <small>Feedbacks</small>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div id="admin_main_content" className="main-content">
          <header className="adminpanel_header">
            <div className="header-content">
              <label htmlFor="menu-toggle">
                <span className="las la-bars" />
              </label>
              <div className="header-menu">
                
                <div className="user" >
                  <div
                    className="bg-img"
                    style={{ backgroundImage: "url(img/1.jpeg)" }}
                  />
                  <div className="adminpanel_logout_btn" onClick={()=>{
                    const keysToDelete = ["adminAccessToken", "adminUserName", "adminEmail"];
                    deleteDataAfterLogout(keysToDelete)
                  }}>
                    <span className="las la-power-off"/>
                    <span>Logout</span>
                  </div>
                </div>
              </div>
            </div>
          </header>
          <main>
            <div className="page-header">
              <h1>{contentValue}</h1>
            </div>
            {componentToRender}
          </main>
        </div>
      </div>

      {/* <h1 style={{ position: "relative", top: "300px" }}>
          Please login with correct credentials in order to access the admin
          panel!!
        </h1> */}
    </>
  );
}

export default Demo;
