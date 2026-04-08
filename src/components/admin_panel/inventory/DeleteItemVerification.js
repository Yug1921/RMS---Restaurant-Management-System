import React from "react";
import "./DeleteItemVerification.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function DeleteItemVerification(props) {
  const navigate = useNavigate();
  const id = props.id;
  async function handleResponse(message) {
    if (message === "yes") {
      const response = await axios.delete(
        `http://localhost:8080/deleteItemsInventory/${id}`
      );
      if (response.data.success) {
        props.status(false);
        navigate("/manageinventory");
      }
    } else {
      props.status(false);
      navigate("/manageinventory");
      console.log("nooo");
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
        </div>
      </div>
    </>
  );
}

export default DeleteItemVerification;
