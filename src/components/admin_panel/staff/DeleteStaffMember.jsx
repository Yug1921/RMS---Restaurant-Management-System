import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./DeleteStaffMember.css";
import axios from "axios";

function DeleteStaffMember(props) {
  const navigate = useNavigate();
  const [errMessage, setErrMessage] = useState(false);
  const staffId = props.id;
  async function handleResponse(value) {
    if (value === "no") {
      props.valueretrieval(false);
    } else {
      const response = await axios.delete(
        `http://localhost:8080/deleteStaffMember/${staffId}`
      );
      if (response.data.success) {
        navigate("/managestaff");
      } else {
        setErrMessage(true);
      }
    }
  }
  return (
    <>
      <div className="container">
        <div className="box">
          <h4>Are you sure you want to delete this item?</h4>
          <br />
          <br />
          <button
            className="btn btn-primary mr-3"
            onClick={() => handleResponse("yes")}
          >
            yes
          </button>
          <button
            className="btn btn-primary"
            onClick={() => handleResponse("no")}
          >
            no
          </button>
          {errMessage && <h1>Something unexpected happend in api</h1>}
        </div>
      </div>
    </>
  );
}

export default DeleteStaffMember;
