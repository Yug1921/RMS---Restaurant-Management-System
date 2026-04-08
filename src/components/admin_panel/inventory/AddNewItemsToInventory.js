import React, { useState } from "react";
import "./AddNewItemsToInventory.css";
import axios from "axios";
import { useLocation, useNavigate, useParams } from "react-router-dom";

function AddNewItemsToInventory() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [quantity, setQuantity] = useState("");
  const [uom, setUom] = useState("");
  const [emptymessage, setEmptyMessage] = useState(false);
  const [insertionmessage, setInsertionMessage] = useState(false);

  async function handleInventoryAddItems(e) {
    e.preventDefault();
    if (!name || !price || !category || !quantity || !uom) {
      setEmptyMessage(true);
    } else {
      setEmptyMessage(false);
      const response = await axios.post(
        "http://localhost:8080/newitemstoinventory",
        {
          name,
          price,
          category,
          quantity,
          uom,
        }
      );
      if (response.data.success) {
        navigate("/manageinventory");
      } else {
        setInsertionMessage(true);
      }
    }
  }
  return (
    <>
      {emptymessage && <h1>Please fill all the details</h1>}
      {insertionmessage && <h1>Some error occured pls ask het</h1>}

      <div
        className=" container-fluid col-md-4 mt-3"
        style={{
          display: "inline-block",
          textAlign: "left",
          padding: 20,
          border: "1px solid #ccc",
        }}
      >
        <div className="card">
          <div className="card-body">
            <h5 className="card-title mb-2">Add Product</h5>
            <br />
            <form>
              <div className="form-group mb-3">
                <label htmlFor="productName">Name</label>
                <input
                  type="text"
                  className="form-control"
                  id="productName"
                  placeholder="Enter product name"
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="form-group mb-3">
                <label htmlFor="quantity">Price</label>
                <input
                  type="number"
                  className="form-control"
                  id="productPrice"
                  placeholder="Enter price"
                  onChange={(e) => setPrice(e.target.value)}
                />
              </div>
              <div className="form-group mb-3">
                <label htmlFor="price">Category</label>
                <input
                  type="text"
                  className="form-control"
                  id="category"
                  placeholder="Enter category"
                  onChange={(e) => setCategory(e.target.value)}
                />
              </div>
              <div className="form-group mb-3">
                <label htmlFor="price">Quantity</label>
                <input
                  type="number"
                  className="form-control"
                  id="quanity"
                  placeholder="Enter quantity"
                  onChange={(e) => setQuantity(e.target.value)}
                />
              </div>
              <div className="form-group mb-3">
                <label htmlFor="price">Unit of Measurement</label>
                <input
                  type="text"
                  className="form-control"
                  id="uom"
                  placeholder="Enter UoM"
                  onChange={(e) => setUom(e.target.value)}
                />
              </div>
              <button
                className="btn btn-primary"
                onClick={handleInventoryAddItems}
              >
                Add to Inventory
              </button>
              <br />
              <button
                className="btn btn-primary mt-3"
                onClick={() => navigate("/manageinventory")}
              >
                Go Back to browsing inventory
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default AddNewItemsToInventory;
