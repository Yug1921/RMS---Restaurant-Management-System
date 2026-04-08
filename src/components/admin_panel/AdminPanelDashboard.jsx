import axios from "axios";
import React, { useEffect, useState } from "react";
import "./AdminPanelDashboard.css";

function AdminPanelDashboard(props) {
  const [totalStaffMembers, setTotalStaffMembers] = useState(0);
  const [totalReservations, setTotalReservations] = useState(false);

  useEffect(() => {
    axios
      .get("http://localhost:8080/totalStaffMembers")
      .then((response) => {
        // console.log(response.data[0]["COUNT(*)"]);
        setTotalStaffMembers(response.data[0]["COUNT(*)"]);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
      });
    axios
      .get("http://localhost:8080/allReservations")
      .then((response) => {
        setTotalReservations(response.data.length);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
      });
  }, []);
  return (
    <>
      <div className="page-content">
        {totalReservations ? (
          <div className="reservation_count">{totalReservations}</div>
        ) : null}
        <div className="analytics">
          <div className="card_demo">
            <div className="card-head">
              <a href="/managestaff">
                <h2>Manage Staff</h2>
              </a>
              <span className="las la-user-friends" />
            </div>
            <div className="card-progress">
              <small>No of Staff Members {totalStaffMembers}</small>
            </div>
          </div>
          <div className="card_demo">
            <div className="card-head">
              <a href="/managemenu">
                <h2>Manage Menu</h2>
              </a>
              <span className="las la-shopping-cart" />
            </div>
            <div className="card-progress">
              <small>No of Menu Items - 10</small>
            </div>
          </div>
          <div className="card_demo">
            <div className="card-head1">
              <a href="/manageinventory">
                <h2>Manage Inventory</h2>
              </a>
              <span className="las la-shopping-cart" />
            </div>
            <div className="card-progress">
              <small>List of items present in inventory</small>
            </div>
          </div>
          <div className="card_demo">
            <div className="card-head1">
              <a href="/managereservations">
                <h2>Manage Reservations</h2>
              </a>
              <span className="las la-envelope" />
            </div>
            <div className="card-progress">
              <small>New Reservations received</small>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default AdminPanelDashboard;
