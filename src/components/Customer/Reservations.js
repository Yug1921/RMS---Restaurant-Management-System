import axios from "axios";
import React, { useState } from "react";
import TickMark from "./TickMark";

function Reservations() {
  const [name, setName] = useState();
  const [email, setEmail] = useState();
  const [phone, setPhone] = useState();
  const [date, setDate] = useState();
  const [time, setTime] = useState();
  const [guestNo, setGuestNo] = useState();
  const [emptyMessage, setEmptyMessage] = useState(false);
  const [contactMessage, setContactMessage] = useState(false);
  const [confirmMessage, setConfirmMessage] = useState(false);
  const currentDate = new Date().toISOString().split("T")[0];
  // const currentTime = new Date().toString().split("2024")[1].split("GMT")[0].split(":")
  const currentTime = new Date();
  const currentHour = currentTime.getHours().toString().padStart(2, "0");
  const currentMinute = currentTime.getMinutes().toString().padStart(2, "0");
  const formattedTime = `${currentHour}:${currentMinute}`;

  async function handleSubmit(e) {
    e.preventDefault();
    if (!name || !email || !phone || !date || !time || !guestNo) {
      setEmptyMessage(true);
    } else {
      if (phone.length != 10) {
        setContactMessage(true);
        setEmptyMessage(false);
      } else {
        setEmptyMessage(false);
        setContactMessage(false);
        if (date === currentDate && time < formattedTime) {
          alert("please select valid time!!");
        } else {
          const response = await axios.post(
            "http://localhost:8080/addReservationCustomer",
            {
              name,
              email,
              phone,
              date,
              time,
              guestNo,
            }
          );
          console.log("here");
          setConfirmMessage(true);
          if (response.data.success) {
            setConfirmMessage(true);
          }
        }
      }
    }
  }
  return (
    <>
      <style
        dangerouslySetInnerHTML={{
          __html:
            "\n    body {\n      font-family: Arial, sans-serif;\n      background-color: #f3f7f7;\n    }\n    .reservation-container {\n      max-width: 600px;\n      margin: 50px auto;\n      padding: 30px;\n      background-color: #f9f9f9;\n      border-radius: 8px;\n      box-shadow: 0 0 10px rgba(0,0,0,0.1);\n    }\n    h2 {\n      text-align: center;\n      margin-bottom: 30px;\n      color: #333;\n    }\n    .form-group {\n      margin-bottom: 20px;\n    }\n    .form-control {\n      border-radius: 5px;\n    }\n      background-color: #FFD700;\n      border-color: #007bff;\n    }\n    .btn:hover {\n      background-color: #DAA520;\n      border-color: #0056b3;\n    }\n    label {\n      color: #555;\n    }\n  ",
        }}
      />
      {confirmMessage && <TickMark />}
      <div
        className="container"
        style={{ opacity: confirmMessage ? "0.3" : "1" }}
      >
        <div className="reservation-container">
          <h2 style={{ color: "black" }}>Make a Reservation</h2>
          <form id="reservation-form">
            <div className="form-group">
              <label htmlFor="name" style={{ color: "black" }}>
                Name:
              </label>
              <input
                type="text"
                disabled={confirmMessage}
                className="form-control"
                id="name"
                name="name"
                required
                onChange={(e) => {
                  setName(e.target.value);
                }}
              />
            </div>
            <div className="form-group">
              <label htmlFor="email" style={{ color: "black" }}>
                Email:
              </label>
              <input
                type="email"
                className="form-control"
                id="email"
                name="email"
                required
                onChange={(e) => {
                  setEmail(e.target.value);
                }}
              />
            </div>
            <div className="form-group">
              <label htmlFor="phone" style={{ color: "black" }}>
                Phone Number:
              </label>
              <input
                type="tel"
                className="form-control"
                id="phone"
                name="phone"
                required
                onChange={(e) => {
                  setPhone(e.target.value);
                }}
              />
            </div>
            {contactMessage && (
              <span style={{ color: "red" }}>
                phone number length must be 10!
              </span>
            )}
            <div className="form-group">
              <label htmlFor="date" style={{ color: "black" }}>
                Date:
              </label>
              <input
                type="date"
                disabled={confirmMessage}
                className="form-control"
                id="date"
                name="date"
                required
                min={currentDate}
                onChange={(e) => {
                  setDate(e.target.value);
                }}
              />
            </div>
            {date && (
              <div className="form-group">
                <label htmlFor="time" style={{ color: "black" }}>
                  Time:
                </label>
                <input
                  type="time"
                  disabled={confirmMessage}
                  className="form-control"
                  id="time"
                  name="time"
                  required
                  min={
                    date === new Date().toISOString().split("T")[0]
                      ? currentTime
                      : null
                  }
                  onChange={(e) => {
                    setTime(e.target.value);
                  }}
                />
              </div>
            )}
            <div className="form-group">
              <label htmlFor="guests" style={{ color: "black" }}>
                Number of Guests:
              </label>
              <input
                type="number"
                disabled={confirmMessage}
                className="form-control"
                id="guests"
                name="guests"
                min={1}
                required
                onChange={(e) => {
                  setGuestNo(e.target.value);
                }}
              />
            </div>
            {emptyMessage && (
              <h3 style={{ color: "red" }}>Please fill out all fields!!</h3>
            )}
            <button
              type="submit"
              disabled={confirmMessage}
              className="btn-block"
              style={{
                backgroundColor: "black",
                color: "white",
                height: "40px",
                borderRadius: "10px",
              }}
              onClick={handleSubmit}
            >
              Submit Reservation
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

export default Reservations;
