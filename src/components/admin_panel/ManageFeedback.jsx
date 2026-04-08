import { Feed } from "@mui/icons-material";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import FeedbackReply from "./FeedbackReply";

function ManageFeedback() {
  const [feedback, setFeedback] = useState([]);
  const [feedbackReplyStatus, setFeedbackReplyStatus] = useState(false);
  const [userData, setUserData] = useState({
    name: "",
    id: "",
    email: "",
  });
  const navigate = useNavigate();
  useEffect(() => {
    axios
      .get("http://localhost:8080/allFeedbacks")
      .then((response) => {
        setFeedback(response.data);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
      });
  }, []);

  async function deleteFeedback(id) {
    const response = await axios.get(
      `http://localhost:8080/deleteFeedback/${id}`
    );
    if (response.data.success) {
      alert("feedback deleted");
      window.location.reload();
    }
  }

  function feedbackReply(name, id, email) {
    setUserData({ name, id, email });
    setFeedbackReplyStatus(true);
  }

  return (
    <>
      <link
        rel="stylesheet"
        href="https://stackpath.bootstrapcdn.com/bootstrap/4.3.1/css/bootstrap.min.css"
      />
      <div className="container">
        <h1 className="text-center mt-5">Manage Feedback</h1>
        <div className="mt-5">
          {feedbackReplyStatus && (
            <FeedbackReply
              name={userData.name}
              id={userData.id}
              email={userData.email}
            />
          )}
          <table className="table table-striped">
            <thead>
              <tr>
                <th scope="col">Customer Name</th>
                <th scope="col">Feedback</th>
                <th scope="col">Actions</th>
              </tr>
            </thead>
            <tbody>
              {feedback.map((data, i) => {
                return (
                  <tr key={i}>
                    <td>{data.name}</td>
                    <td>{data.feedback}</td>
                    <td>
                      <button
                        className="btn btn-primary"
                        onClick={() =>
                          feedbackReply(data.name, data.id, data.email)
                        }
                      >
                        Reply
                      </button>
                    </td>
                    <td>
                      <button
                        className="btn btn-danger"
                        onClick={() => deleteFeedback(data.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default ManageFeedback;
