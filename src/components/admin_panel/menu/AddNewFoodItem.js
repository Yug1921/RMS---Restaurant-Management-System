import React, { useState } from "react";
import "./AddNewFoodItem.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AddNewFoodItem() {
  const navigate = useNavigate();
  const [foodItemName, setFoodItemName] = useState("");
  const [foodItemCategory, setFoodItemCategory] = useState("");
  const [foodItemDescription, setFoodItemDescription] = useState("");
  const [foodItemPrice, setFoodItemPrice] = useState("");
  const [foodItemAvailability, setFoodItemAvailability] = useState("");
  const [filldetailsMessage, setFilldetailsMessage] = useState(false);
  const [foodItemImage, setFoodItemImage] = useState();
  const [displayImage, setDisplayImage] = useState();

  function handleChange(e) {
    console.log(e.target.files[0]);
    setFoodItemImage(e.target.files[0]);
    setDisplayImage(URL.createObjectURL(e.target.files[0]));
  }
  async function addFoodItem(e) {
    e.preventDefault();
    if (
      !foodItemName ||
      !foodItemCategory ||
      !foodItemDescription ||
      !foodItemPrice ||
      !foodItemAvailability ||
      !foodItemImage
    ) {
      setFilldetailsMessage(true);
    } else {
      const dataResponse = await axios.post(
        "http://localhost:8080/addNewFoodItem",
        {
          file: foodItemImage,
          data: {
            foodItemName,
            foodItemCategory,
            foodItemDescription,
            foodItemPrice,
            foodItemAvailability,
          },
        },
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      if (dataResponse.data.success) {
        navigate("/managemenu");
      }
    }
  }
  // const uploadImage = async () => {
  //   try {
  //     const imgResponse = await axios.post(
  //       "http://localhost:8080/uploadMenuImg",
  //       {
  //         file: foodItemImage,
  //       },
  //       {
  //         headers: {
  //           "Content-Type": "multipart/form-data",
  //         },
  //       }
  //     );
  //     const data = await imgResponse.json();
  //     console.log(data);
  //   } catch (error) {
  //     console.error("Error uploading file:", error);
  //   }
  // };

  return (
    <>
      <div className="container-fluid mt-5" id="main">
        <form>
          <div className="form-floating" id="input-width">
            <input
              type="text"
              className="form-control"
              id=""
              onChange={(e) => setFoodItemName(e.target.value)}
            />
            <label htmlFor="floatingInput">Food-Item-Name</label>
          </div>
          <div className="form-floating" id="input-width">
            <input
              type="text"
              className="form-control"
              id="floatingInput"
              onChange={(e) => setFoodItemCategory(e.target.value)}
            />
            <label htmlFor="floatingInput">Food-Item-Category</label>
          </div>
          <div className="form-floating" id="input-width">
            <input
              type="text"
              className="form-control"
              id="floatingInput"
              onChange={(e) => setFoodItemDescription(e.target.value)}
            />
            <label htmlFor="floatingInput">Food-Item-Description</label>
          </div>
          <div className="form-floating" id="input-width">
            <input
              type="number"
              className="form-control"
              id="floatingInput"
              onChange={(e) => setFoodItemPrice(e.target.value)}
            />
            <label htmlFor="floatingInput">Food-Item-Price</label>
          </div>
          <div id="Availability">
            <br />
            <h3>Availability</h3>
            <br />
            <br />
            <div className="form-check">
              <input
                className="form-check-input"
                type="radio"
                name="availability"
                id="flexRadioDefault1"
                value="available"
                onClick={(e) => setFoodItemAvailability(e.target.value)}
              /> 
              <b>Available</b>
            </div>
            <br />

            <div className="form-check">
              <input
                className="form-check-input"
                type="radio"
                name="availability"
                id="flexRadioDefault1"
                value="not available"
                onClick={(e) => setFoodItemAvailability(e.target.value)}
              />
              <b>Not-Available</b>
            </div>
            <input type="file" onChange={handleChange} id="addfood_item_file_handle"/>
            <img src={displayImage} id="addfood_item_image_display"/>
          </div>
          <br />
          <br />
          <button className="btn btn-primary" onClick={addFoodItem}>
            Add this item to menu
          </button>
          <a
            className="btn btn-primary"
            href="/managemenu"
            role="button"
            id="view-staff"
          >
            Go back to Menu
          </a>
        </form>
      </div>
    </>
  );
}

export default AddNewFoodItem;
