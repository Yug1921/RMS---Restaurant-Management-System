import React, { useEffect, useState } from "react";
import "./ManageMenu.css";
import axios from "axios";

function ManageMenu(props) {
  const [menu, setMenu] = useState([]);
  useEffect(() => {
    axios
      .get("http://localhost:8080/allMenuitems")
      .then((response) => {
        setMenu(response.data);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
      });
  }, []);
  return (
    <>
      <section className="manage-menu-section">
        <h2
          style={{
            backgroundColor: "orange",
            fontWeight: "200",
            fontSize: "2.5em",
          }}
          className="mb-0"
        >
          Food Menu
        </h2>
        <div className="AdminManageMenurow">
          {menu.map((data, i) => {
            return (
              <div className="col-md-4 col-sm-6 col-xs-12" key={i}>
                <div className="admin-menu-card">
                  <div
                    className="cover item-a"
                    style={{
                      backgroundImage: `url(
                        http://localhost:8080/FoodImgUploads/${data.food_item_image_name}
                      )`,
                    }}
                  >
                    <h3>  
                      {data.food_item_name}
                      <br />
                    </h3>
                    <span className="AdminMenuprice">
                      {data.food_item_price}₹
                    </span>
                    <div className="admin-menu-card-back">
                      <a href="https://en.wikipedia.org/wiki/Pizza" target="_blank">View detail</a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        {!props.customer ? (
          <a
            href="/addnewfooditem"
            type="button"
            className="btn btn-primary mt-5 mb-3"
          >
            Add New Food Item
          </a>
        ) : null}
      </section>
    </>
  );
}
export default ManageMenu;
