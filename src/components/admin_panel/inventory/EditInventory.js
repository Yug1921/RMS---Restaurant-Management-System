import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import useGetApi from "../../../customhook/useGetApi";

function EditInventory() {
  const navigate = useNavigate();
  const location = useLocation();
  const itemId = location?.state?.id;
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [quantity, setQuantity] = useState("");
  const [uom, setUom] = useState("");
  const [emptymessage, setEmptyMessage] = useState(false);
  const [insertionmessage, setInsertionMessage] = useState(false);

//  const {data ,loading , error} = useGetApi(`http://localhost:8080/getInventory/${itemId}`)
//   console.log(data , loading , error , "jd")
  useEffect(() => {
    axios
      .get(`http://localhost:8080/getInventory/${itemId}`)

      .then((response) => {
        if (response.status === 200) {
          const data = response.data[0];
          setName(data.name);
          setPrice(data.price);
          setCategory(data.category);
          setQuantity(data.quantity);
          setUom(data.unit_of_measure);
        }
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
      });
  }, [itemId]);

  async function handleInventoryAddItems(e) {
    e.preventDefault();
    if (!name || !price || !category || !quantity || !uom) {
      setEmptyMessage(true);
    } else {
      setEmptyMessage(false);
      const response = await axios.post(
        "http://localhost:8080/updateItemsInInventory",
        {
          itemId,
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
            <h5 className="card-title mb-2">Edit Product</h5>
            <br />
            <form>
              <div className="form-group mb-3">
                <label htmlFor="productName">Name</label>
                <input
                  type="text"
                  className="form-control"
                  id="productName"
                  placeholder="Enter product name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="form-group mb-3">
                <label htmlFor="price">Price</label>
                <input
                  type="number"
                  className="form-control"
                  id="productPrice"
                  placeholder="Enter price"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                />
              </div>
              <div className="form-group mb-3">
                <label htmlFor="category">Category</label>
                <input
                  type="text"
                  className="form-control"
                  id="category"
                  placeholder="Enter category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                />
              </div>
              <div className="form-group mb-3">
                <label htmlFor="quantity">Quantity</label>
                <input
                  type="number"
                  className="form-control"
                  id="quanity"
                  placeholder="Enter quantity"
                  value={quantity}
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
                  value={uom}
                  onChange={(e) => setUom(e.target.value)}
                />
              </div>
              <button
                className="btn btn-primary"
                onClick={handleInventoryAddItems}
              >
                Confirm Changes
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

export default EditInventory;
