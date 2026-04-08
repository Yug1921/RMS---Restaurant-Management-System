import React, { useEffect, useState } from "react";
import "./StaffDetails.css";
import { Navigate, useLocation } from "react-router-dom";
import axios from "axios";
import DeleteStaffMember from "./DeleteStaffMember";

function StaffDetails() {
  const location = useLocation();
  let staffId = location?.state?.id;
  const [contact, setContact] = useState();
  const [email, setEmail] = useState();
  const [dob, setDob] = useState();
  const [role, setRole] = useState();
  const [address, setAddress] = useState();
  const [shift, setShift] = useState();
  const [gender, setGender] = useState();
  const [salary, setSalary] = useState();
  const [name, setName] = useState();
  const [img, setImg] = useState();
  const [dipslayDeleteStaffMemberComp, setDipslayDeleteStaffMemberComp] =
    useState(false);
  useEffect(() => {
    if (staffId !== undefined) {
      axios
        .get(`http://localhost:8080/getStaffById/${staffId}`)
        .then((response) => {
          if (response.status === 200) {
            console.log(response.data.staffData[0]);
            setContact(response.data.staffData[0].contact);
            setEmail(response.data.staffData[0].email);
            setDob(response.data.staffData[0].date_of_birth);
            setRole(response.data.staffData[0].role);
            setAddress(response.data.staffData[0].address);
            setShift(response.data.staffData[0].shift);
            setGender(response.data.staffData[0].gender);
            setSalary(response.data.staffData[0].salary);
            setName(response.data.staffData[0].name);
          }
        })
        .catch((error) => {
          console.error("Error fetching data:", error);
        });
    }
  }, [staffId]);

  function deleteStaffMember(value) {
    setDipslayDeleteStaffMemberComp(value);
  }

  return (
    <>
      {dipslayDeleteStaffMemberComp && (
        <DeleteStaffMember valueretrieval={deleteStaffMember} id={staffId} />
      )}
      <section id="staff-details">
        <article className="staff-member">
          <div className="profile-container">
            <img alt="Profile Picture" id="staffimg" />
            <h2 className="mb-0">{name}</h2>
          </div>
          <div className="details">
            <p>id : {staffId}</p>
            <p>contact: {contact}</p>
            <p>Email: {email}</p>
            <p>DOB: {dob}</p>
            <p>Position: {role}</p>
            <p>Address: {address}</p>
            <p>Shift: {shift}</p>
            <p>Gender: {gender}</p>
            <p>Salary: {salary}</p>
            <button
              style={{
                fontSize: "24px",
                color: "red",
                border: "2px solid black",
                padding: "7px",
                background: "transparent",
                borderRadius: "10px",
              }}
              onClick={() => deleteStaffMember(true)}
              className="mb-2"
            >
              <i className="material-icons">delete</i>
            </button>
            <br />
            <a
              href="managestaff"
              className="back-button"
              style={{
                color: "black",
              }}
            >
              Click here to go back to view staff
            </a>
          </div>
        </article>
      </section>
      <footer className="mt-4">
        <p>© 2024 Restaurant Name</p>
      </footer>
    </>
  );
}

export default StaffDetails;
