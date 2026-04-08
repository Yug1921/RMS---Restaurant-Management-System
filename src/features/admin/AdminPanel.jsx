import React, { useState } from "react";
import "../../components/admin_panel/AdminPanel.css";
import AdminPanelDashboard from "./AdminPanelDashboard";
import Admin_profile from "../../components/admin_panel/Admin-profile/Admin_profile";
import ManageFeedback from "../../components/admin_panel/ManageFeedback";
import { useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";

function AdminPanel() {
  const [contentValue, setContentValue] = useState("Dashboard");
  const auth = useAuth();
  const navigate = useNavigate();

  const handleButtonClick = (componentName, event) => {
    event.preventDefault();
    setContentValue(componentName);
  };

  const deleteDataAfterLogout = (keys) => {
    keys.forEach((key) => {
      localStorage.removeItem(key);
    });
    navigate("/login");
  };

  let componentToRender = <AdminPanelDashboard />;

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

  return (
    <div className="main_adminpanel_body">
      <input type="checkbox" id="menu-toggle" />
      <aside id="admin_sidebar" className="sidebar">
        <div className="side-header">
          <h3>
            <span>Admin Suite</span>
          </h3>
        </div>
        <div className="side-content">
          <div className="profile">
            <h4>Welcome {auth.adminAuth.adminName}</h4>
            <small>Command center</small>
          </div>
          <nav className="side-menu">
            <ul>
              <li>
                <a
                  href="/adminpaneldashboard"
                  className={contentValue === "Dashboard" ? "active" : ""}
                  onClick={(event) => handleButtonClick("Dashboard", event)}
                >
                  <span className="las la-home" />
                  <small>Dashboard</small>
                </a>
              </li>
              <li>
                <a
                  href="/adminprofile"
                  className={contentValue === "Profile" ? "active" : ""}
                  onClick={(event) => handleButtonClick("Profile", event)}
                >
                  <span className="las la-user-alt" />
                  <small>Profile</small>
                </a>
              </li>
              <li>
                <a
                  href="/managefeedbacks"
                  className={contentValue === "feedbacks" ? "active" : ""}
                  onClick={(event) => handleButtonClick("feedbacks", event)}
                >
                  <span className="las la-envelope" />
                  <small>Feedbacks</small>
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </aside>
      <div id="admin_main_content" className="main-content">
        <header className="adminpanel_header">
          <div className="header-content">
            <label htmlFor="menu-toggle">
              <span className="las la-bars" />
            </label>
            <div className="header-menu">
              <div className="user">
                <div
                  className="bg-img"
                  style={{ backgroundImage: "linear-gradient(135deg, #f0b45a, #6cd4ff)" }}
                />
                <div
                  className="adminpanel_logout_btn"
                  onClick={() => {
                    const keysToDelete = ["adminAccessToken", "adminUserName", "adminEmail"];
                    deleteDataAfterLogout(keysToDelete);
                  }}
                >
                  <span className="las la-power-off" />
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
  );
}

export default AdminPanel;