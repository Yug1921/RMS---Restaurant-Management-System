import React, { useState } from "react";
import "./FeedbackReply.css";
import axios from "axios";

function FeedbackReply(props) {
  const [reply, setReply] = useState("");
  const customerName = props.name;
  const email = props.email;
  const adminName = localStorage.getItem("adminUserName");

  async function sendFeedback() {
    if (!reply) {
      alert("feedback should not be empty");
      window.location.reload();
    } else {
      const response = await axios.post("http://localhost:8080/sendFeedback", {
        customerName,
        adminName,
        email,
        reply,
      });
      if (response.data.success) {
        alert("feedback has been sent successfully");
        window.location.reload();
      }
    }
  }
  return (
    <>
      <div className="feedbackcontainer">
        <h3>Write a feedback reply to {props.name}</h3>
        <textarea
          name=""
          id=""
          onChange={(e) => setReply(e.target.value)}
        ></textarea>
        <br />
        <input type="submit" onClick={sendFeedback} />
        <br />
        <br />
        <button onClick={() => window.location.reload()}>Back</button>
      </div>
    </>
  );
}

export default FeedbackReply;
