import React, { useEffect, useState } from "react";
import "./Customer_home.css";
import ManageMenu from "../admin_panel/menu/ManageMenu";
import { useLocation, useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import axios from "axios";

function Customer_home() {
  const location = useLocation();
  const navigate = useNavigate();
  const authUser = useAuth();
  const [resStatus, setResStatus] = useState(location?.state?.reservationreq);
  const [feedback, setFeedBack] = useState("");
  const [feedbackerror, setFeedBackError] = useState(false);
  const [remainingTime, setRemainingTime] = useState(null);
  const [cooldown, setCooldown] = useState(
    localStorage.getItem("cooldown") || false
  );
  const userEmail = authUser.customerAuth.email;
  const userName = authUser.customerAuth.userName;

  useEffect(() => {
    let timer;
    if (cooldown) {
      let secondsLeft = parseInt(localStorage.getItem("remainingTime")) || 600;
      timer = setInterval(() => {
        if (secondsLeft > 0) {
          const minutes = Math.floor(secondsLeft / 60);
          const seconds = secondsLeft % 60;
          setRemainingTime(
            `${minutes.toString().padStart(2, "0")}:${seconds
              .toString()
              .padStart(2, "0")}`
          );
          secondsLeft--;
          localStorage.setItem("remainingTime", secondsLeft.toString());
        } else {
          setCooldown(false);
          clearInterval(timer);
          localStorage.removeItem("remainingTime");
        }
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [cooldown]);

  if (resStatus === 1) {
    setTimeout(() => {
      setResStatus(0);
    }, 6);
  }
  async function submitFeedback(e) {
    e.preventDefault();
    if (!feedback) {
      setFeedBackError(true);
    } else {
      setFeedBackError(false);
      const response = await axios.post(
        "http://localhost:8080/submitFeedback",
        {
          userName,
          userEmail,
          feedback,
        }
      );
      if (response.data.success) {
        setCooldown(true);
        localStorage.setItem("cooldown", "true");
        setTimeout(() => {
          setCooldown(false);
          localStorage.setItem("cooldown", "false");
        }, 600000);
        alert("Thank you for your feedback!");
        navigate("/");
        setFeedBack("");
      } else {
        alert("Failed to submit feedback. Please try again later.");
      }
    }
  }

  const deleteDataAfterLogout = (keys) => {
    keys.forEach((key) => {
      localStorage.removeItem(key);
    });
  };

  return (
    <>
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.3/css/all.min.css"
        integrity="sha512-iBBXm8fW90+nuLcSKlbmrPcLa0OT92xO1BIsZ+ywDWZCvqsWgccV3gFoRBv0z+8dLJgyAHIhR35VZc2oM/gI1w=="
        crossOrigin="anonymous"
        referrerPolicy="no-referrer"
      />
      <nav className="customer-navbar">
        <div className="customer-navbar-container container">
          <input type="checkbox" name="" id="" />
          <div className="hamburger-lines">
            <span className="line line1" />
            <span className="line line2" />
            <span className="line line3" />
          </div>
          <ul className="menu-items">
            <li>
              <a href="#home">Home</a>
            </li>
            <li>
              <a href="#about">About</a>
            </li>
            <li>
              <a href="#food">Category</a>
            </li>
            <li>
              <a href="#food-menu">Menu</a>
            </li>
            <li>
              <a
                href="/reservation"
                style={{ pointerEvents: resStatus === 1 ? "none" : "auto" }}
              >
                Book A Table
              </a>
            </li>
            <li>
              {authUser.customerAuth.ctoken ? (
                <a
                  href=""
                  onClick={() => {
                    const keysToDelete = [
                      "customerAccessToken",
                      "userName",
                      "email",
                    ];
                    deleteDataAfterLogout(keysToDelete);
                  }}
                >
                  Logout
                </a>
              ) : (
                <a href="/customersignup">Login / Signup</a>
              )}
            </li>
            <li>
              <a href="#feedback">
                <span style={{ position: "relative", top: "-6px" }}>
                  Leave us a feedback!
                </span>
                <i
                  className="lar la-envelope"
                  style={{
                    fontSize: "31px",
                  }}
                ></i>
              </a>
            </li>
            <li>
              <a href="" style={{ fontSize: "16px", pointerEvents: "none" }}>
                Welcome {userName || "Guest"}
              </a>
            </li>
            <li>
              <a href="/messages">
                <span style={{ position: "relative", top: "-6px" }}>
                  messages
                </span>
                <i
                  className="lar la-envelope"
                  style={{
                    fontSize: "31px",
                  }}
                ></i>
              </a>
            </li>
          </ul>
          <h1 className="logo">RMS</h1>
        </div>
      </nav>
      <section className="showcase-area" id="showcase">
        <div className="showcase-container">
          <h1 className="main-title" id="home">
            Eat Right Food
          </h1>
          <p id="eat">Eat Healty, it is good for our health.</p>
          <a href="#food-menu" className="btn btn-primary">
            Menu
          </a>
        </div>
      </section>
      <section id="about">
        <div className="about-wrapper container">
          <div className="about-text">
            <p className="small">About Us</p>
            <h2>We've been making healthy food since for 10 years</h2>
            <p>
              Welcome to the future of restaurant management! Our cutting-edge
              restaurant management system is designed to streamline operations,
              enhance customer experiences, and maximize efficiency in every
              aspect of your establishment. With intuitive interfaces, robust
              features, and seamless integration, our system empowers
              restaurateurs to effortlessly manage reservations, streamline
              order processing, optimize inventory, and analyze performance
              metrics, all while providing unparalleled service to patrons. Say
              goodbye to cumbersome paperwork and hello to a new era of
              simplified, innovative restaurant management. Join us as we
              revolutionize the way you run your restaurant, one table at a
              time.
            </p>
          </div>
          <div className="about-img">
            <img
              src="https://i.postimg.cc/mgpwzmx9/about-photo.jpg"
              alt="food"
            />
          </div>
        </div>
      </section>
      <section id="food">
        <h2>Types of food</h2>
        <div className="food-container container">
          <div className="food-type fruite">
            <div className="img-container">
              <img src="https://i.postimg.cc/yxThVPXk/food1.jpg" alt="error" />
              <div className="img-content">
                <h3 className="customer-h3">fruits</h3>
                <a
                  href="https://en.wikipedia.org/wiki/Fruit"
                  className="btn btn-primary"
                  target="blank"
                >
                  learn more
                </a>
              </div>
            </div>
          </div>
          <div className="food-type vegetable">
            <div className="img-container">
              <img src="https://i.postimg.cc/Nffm6Rkk/food2.jpg" alt="error" />
              <div className="img-content">
                <h3 className="customer-h3">vegetable</h3>
                <a
                  href="https://en.wikipedia.org/wiki/Vegetable"
                  className="btn btn-primary"
                  target="blank"
                >
                  learn more
                </a>
              </div>
            </div>
          </div>
          <div className="food-type grin">
            <div className="img-container">
              <img src="https://i.postimg.cc/76ZwsPsd/food3.jpg" alt="error" />
              <div className="img-content">
                <h3 className="customer-h3">grains</h3>
                <a
                  href="https://en.wikipedia.org/wiki/Grain"
                  className="btn btn-primary"
                  target="blank"
                >
                  learn more
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div id="food-menu">
        <ManageMenu customer={true} />
      </div>
      <section id="testimonials">
        <h2 className="testimonial-title">What Our Customers Say</h2>
        <div className="testimonial-container container">
          <div className="testimonial-box">
            <div className="customer-detail">
              <div className="customer-photo">
                <img
                  src="https://i.postimg.cc/5Nrw360Y/male-photo1.jpg"
                  alt=""
                />
                <p className="customer-name">Ross Lee</p>
              </div>
            </div>
            <div className="star-rating">
              <span className="fa fa-star checked" />
              <span className="fa fa-star checked" />
              <span className="fa fa-star checked" />
              <span className="fa fa-star checked" />
              <span className="fa fa-star checked" />
            </div>
            <p className="testimonial-text">
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Impedit
              voluptas cupiditate aspernatur odit doloribus non.
            </p>
          </div>
          <div className="testimonial-box">
            <div className="customer-detail">
              <div className="customer-photo">
                <img
                  src="https://i.postimg.cc/sxd2xCD2/female-photo1.jpg"
                  alt=""
                />
                <p className="customer-name">Amelia Watson</p>
              </div>
            </div>
            <div className="star-rating">
              <span className="fa fa-star checked" />
              <span className="fa fa-star checked" />
              <span className="fa fa-star checked" />
              <span className="fa fa-star checked" />
              <span className="fa fa-star checked" />
            </div>
            <p className="testimonial-text">
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Impedit
              voluptas cupiditate aspernatur odit doloribus non.
            </p>
          </div>
          <div className="testimonial-box">
            <div className="customer-detail">
              <div className="customer-photo">
                <img
                  src="https://i.postimg.cc/fy90qvkV/male-photo3.jpg"
                  alt=""
                />
                <p className="customer-name">Ben Roy</p>
              </div>
            </div>
            <div className="star-rating">
              <span className="fa fa-star checked" />
              <span className="fa fa-star checked" />
              <span className="fa fa-star checked" />
              <span className="fa fa-star checked" />
              <span className="fa fa-star checked" />
            </div>
            <p className="testimonial-text">
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Impedit
              voluptas cupiditate aspernatur odit doloribus non.
            </p>
          </div>
        </div>
      </section>
      <section id="feedback">
        <div className="contact-container container">
          <div className="contact-img">
            <img src="https://i.postimg.cc/1XvYM67V/restraunt2.jpg" alt="" />
          </div>
          <div className="form-container">
            <h2 className="mt-2">Leave us a Feedback!!</h2>
            {/* <input type="text" placeholder="Your Name" /> */}
            <input
              type="email"
              placeholder="E-Mail"
              value={userEmail}
              disabled={true}
            />
            <textarea
              cols={30}
              rows={6}
              placeholder="Type Your Message"
              disabled={cooldown}
              value={feedback}
              onChange={(e) => setFeedBack(e.target.value)}
            />
            {authUser.customerAuth.ctoken ? (
              <a
                href=""
                style={{ pointerEvents: cooldown ? "none" : "auto" }}
                className="btn btn-primary mt-3"
                onClick={submitFeedback}
                type="button"
              >
                {cooldown ? (
                  <span>
                    You have successfully submitted your feedback. If you want
                    to submit again then you can wait for {remainingTime}
                  </span>
                ) : (
                  <span>submit</span>
                )}
              </a>
            ) : (
              <a
                href="#feedback"
                className="btn btn-primary mt-3"
                style={{ pointerEvents: "none" }}
              >
                Please Login to submit your response!!!
              </a>
            )}
          </div>
        </div>
      </section>
      <footer id="footer">
        <h2>Restraunt © all rights reserved</h2>
      </footer>
    </>
  );
}

export default Customer_home;
