import React, { useEffect, useState } from "react";
import "./ManageReservation.css";
import axios from "axios";

function ManageReservations() {
  const [reservations, setReservations] = useState([]);
  useEffect(() => {
    axios
      .get("http://localhost:8080/allReservations")
      .then((response) => {
        setReservations(response.data.result);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
      });
  }, []);
  return (
    <>
      <link
        rel="stylesheet"
        href="https://maxcdn.bootstrapcdn.com/bootstrap/4.5.2/css/bootstrap.min.css"
      />
      <div className="container admin-container-manage-reservation">
        <h2>Reservation Requests</h2>
        <table className="admin-reservation-table">
          <thead>
            <tr className="admin-reservation-tr">
              <th>Name</th>
              <th>Email</th>
              <th>Contact</th>
              <th>Date</th>
              <th>Time</th>
              <th>Guests</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody className="admin-reservation-tbody">
            {reservations.map((data, i) => {
              return (
                <tr key={i}>
                  <td>{data.customer_name}</td>
                  <td>{data.customer_email}</td>
                  <td>{data.customer_contact}</td>
                  <td>{data.date}</td>
                  <td>{data.time}</td>
                  <td>{data.number_of_guests}</td>
                  <td>
                    <a href="/tables" className="admin-reservation-btn1">
                      Accept
                    </a>
                  </td>
                  <td>
                    <a href="#" className="admin-reservation-btn2">
                      Decline
                    </a>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default ManageReservations;
