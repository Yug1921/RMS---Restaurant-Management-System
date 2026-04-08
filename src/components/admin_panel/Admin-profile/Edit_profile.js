import React from "react";

function Edit_profile() {
  return (
    <>
      <style
        dangerouslySetInnerHTML={{
          __html:
            "\n    body {\n      background-color: #f8f9fa;\n    }\n    .edit-profile-container {\n      max-width: 500px;\n      margin: 50px auto;\n      background-color: #fff;\n      padding: 30px;\n      border-radius: 10px;\n      box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);\n    }\n  ",
        }}
      />
      <div className="container edit-profile-container">
        <h2 className="text-center mb-4">Edit Profile</h2>
        <form>
          <div className="form-group">
            <label htmlFor="profile-image">Profile Image</label>
            <input
              type="file"
              className="form-control-file"
              id="profile-image"
              style={{
                cursor: "pointer",
                width: "230px",
              }}
            />
          </div>
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              className="form-control"
              id="username"
              placeholder="Enter your username"
            />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              className="form-control"
              id="email"
              placeholder="Enter your email"
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">New Password</label>
            <input
              type="password"
              className="form-control"
              id="password"
              placeholder="Enter new password"
            />
          </div>
          <div className="form-group">
            <label htmlFor="confirm-password">Confirm New Password</label>
            <input
              type="password"
              className="form-control"
              id="confirm-password"
              placeholder="Confirm new password"
            />
          </div>
          <button type="submit" className="btn btn-primary btn-block">
            Update Profile
          </button>
        </form>
      </div>
    </>
  );
}

export default Edit_profile;
