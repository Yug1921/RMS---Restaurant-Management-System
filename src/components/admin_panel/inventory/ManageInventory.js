import React, { useEffect, useState } from "react";
import axios from "axios";
import DisplayInventory from "./DisplayInventory";
import { useLocation } from "react-router-dom";

function ManageInventory() {
  const [inventory, setInventory] = useState([]);
  useEffect(() => {
    axios
      .get("http://localhost:8080/allinventoryitems")
      .then((response) => {
        setInventory(response.data);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
      });
  }, []);
  return (
    <>
      <div className="container-fluid mt-4">
        <h1 className="text-center mb-5">
          <u>Inventory</u>
        </h1>
        <table className="table">
          <thead>
            <tr>
              <th scope="col">Name</th>
              <th scope="col">PRICE</th>
              <th scope="col">CATEGORY</th>
              <th scope="col">QUANTITY</th>
              <th scope="col">UNIT OF MEASURE</th>
              <th scope="col">Edit Item</th>
              <th scope="col">Delete Item</th>
            </tr>
          </thead>
          <DisplayInventory items={inventory} />
        </table>
        <br />
        <br />
        <div className="container-fluid d-flex justify-content-center">
          <a href="/addnewitemstoinventory">
            <button
              type="submit"
              className="btn btn-primary mr-3"
              style={{ width: 250, height: 40 }}
            >
              Add new items to Inventory
            </button>
          </a>
        </div>
      </div>
    </>
  );
}

export default ManageInventory;
