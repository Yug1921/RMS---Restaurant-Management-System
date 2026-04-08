import React, { useEffect, useState } from "react";
import axios from "axios";

function CustomerMessages() {
  const [feedbackReply, setFeedbackReply] = useState([]);
  const email = localStorage.getItem("email");

  useEffect(() => {
    axios
      .get(`http://localhost:8080/displayFeedbackReplies/${email}`)
      .then((response) => {
        console.log(response.data.userData);
        setFeedbackReply(response.data.userData);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
      });
  }, []);

  return (
    <>
      <h1>Feedback Replies</h1>
      <br />
      <br />
      <table className="table">
        <thead>
          <tr>
            <th scope="col">From</th>
            <th scope="col">To</th>
            <th scope="col">Message</th>
          </tr>
        </thead>
        <tbody>
          {feedbackReply.map((data, i) => {
            return (
              <tr key={i}>
                <td>Admin</td>
                <td>{data.customer_name}</td>
                <td>{data.reply}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </>
  );
}

export default CustomerMessages;
