import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import DeleteItemVerification from "./DeleteItemVerification";

function DisplayInventory(props) {
  const [deleteStatus, setDeleteStatus] = useState(false);
  const [itemId, setItemId] = useState();
  const navigate = useNavigate();
  const handleEditItem = (itemId) => {
    navigate("/editinventory", {
      state: {
        id: itemId,
        status: true,
      },
    });
  };
  const handleDeleteItem = (itemId) => {
    setItemId(itemId);
    setDeleteStatus(true);
  };
  const changeStateForRendering = (newState) => {
    if (newState === false) {
      window.location.reload();
      setDeleteStatus(newState);
    }
  };
  return (
    <>
      {deleteStatus && (
        <DeleteItemVerification id={itemId} status={changeStateForRendering} />
      )}
      {
        <tbody style={{ opacity: deleteStatus === true ? 0.4 : 1 }}>
          {props.items.map((data, i) => {
            return (
              <tr key={i}>
                <td>{data.name}</td>
                <td>{data.price}</td>
                <td>{data.category}</td>
                <td>{data.quantity}</td>
                <td>{data.unit_of_measure}</td>
                <td>
                  <button
                    className="btn btn-primary btn-sm"
                    disabled={deleteStatus}
                    onClick={() => handleEditItem(data.id)}
                  >
                    Edit this Item
                  </button>
                </td>
                <td>
                  <button
                    style={{
                      fontSize: "24px",
                      color: "red",
                      borderStyle: "none",
                      background: "transparent",
                    }}
                    disabled={deleteStatus}
                    onClick={() => {
                      handleDeleteItem(data.id);
                    }}
                  >
                    <i className="material-icons">delete</i>
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      }
    </>
  );
}

export default DisplayInventory;
