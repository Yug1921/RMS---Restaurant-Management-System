import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import useAuth from "../../../hooks/useAuth";
import axios from "axios";

function Admin_profile() {
  const navigate = useNavigate();
  const auth = useAuth();
  function navigateToEditProfile() {
    navigate("/editprofile");
  }

  const deleteDataAfterAdminDelete = (keys) => {
    keys.forEach((key) => {
      localStorage.removeItem(key);
    });
    navigate("/login");
  };

  async function deleteProfile() {
    const email = auth.adminAuth.email
    const response = await axios.get(
      `http://localhost:8080/deleteAdmin/${email}`
    );
    if (response.data.success) {
      const keysToDelete = ["adminAccessToken", "adminUserName", "adminEmail"];
      deleteDataAfterAdminDelete(keysToDelete);
    }
  }
  return (
    <>
      <style
        dangerouslySetInnerHTML={{
          __html:
            "\n    body {\n      background-color: #f8f9fa;\n    }\n    .profile-card {\n      max-width: 400px;\n      margin: 50px auto;\n      background-color: #fff;\n      border-radius: 10px;\n      padding: 20px;\n      box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.1);\n    }\n    .profile-picture {\n      width: 150px;\n      height: 150px;\n      border-radius: 50%;\n      margin: 0 auto 20px;\n      overflow: hidden;\n    }\n    .profile-picture img {\n      width: 100%;\n      height: auto;\n    }\n    h2 {\n      text-align: center;\n      margin-bottom: 20px;\n    }\n    .info {\n      margin-bottom: 15px;\n    }\n    .info span {\n      font-weight: bold;\n    }\n  ",
        }}
      />
      <div className="container">
        <div className="profile-card">
          <h2>Admin Profile</h2>
          <div className="info">
            <span>Name:</span> {auth.adminAuth.adminName}
          </div>
          <div className="info">
            <span>Email:</span> {auth.adminAuth.email}
          </div>
          <div className="info">
            <span>Role:</span> Administrator
          </div>
          <div className="info">
            <span>Joined:</span> October 4, 2022
          </div>
          <div className="text-center">
            <button
              className="btn btn-primary mr-2"
              onClick={navigateToEditProfile}
            >
              Edit Profile
            </button>
            <button className="btn btn-danger" onClick={deleteProfile}>
              Delete Profile
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Admin_profile;
