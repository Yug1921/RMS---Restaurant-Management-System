import React, { useState } from "react";
import "./ManageStaff.css";
import axios from "axios";
import { useEffect } from "react";
import DisplayStaff from "./DisplayStaff";

function ManageStaff() {
  const [users, setUsers] = useState([]);
  useEffect(() => {
    axios
      .get("http://localhost:8080/allstaff")
      .then((response) => {
        console.log(response.data);
        setUsers(response.data);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
      });
  }, []);
  return (
    <>
      <div className="container-fluid">
        <table
          className="table table-primary mt-4 border border-primary"
          id="staff-table"
        >
          <thead>
            <tr>
              <th scope="col">Name</th>
              <th scope="col">Role</th>
              <th scope="col">Contact</th>
              <th scope="col">More Info</th>
              <th scope="col">Edit Staff</th>
            </tr>
          </thead>
          <tbody>
            <DisplayStaff userdata = {users} />
          </tbody>
        </table>
      </div>
      <br />
      <a className="btn btn-primary" href="/addnewstaff" role="button">
        Click here to add new staff member
      </a>
    </>
  );
}

export default ManageStaff;
