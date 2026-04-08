import React from "react";
import { useNavigate } from "react-router-dom";

function DisplayStaff({ userdata }) {
  const navigate = useNavigate();
  function handleStaffDetails(staffId) {
    navigate("/staffdetails", {
      state: {
        id: staffId,
      },
    });
  }
  function handleEditStaff(sId) {
    navigate("/editstaff", {
      state: {
        id: sId,
      },
    });
  }
  return (
    <>
      {userdata &&
        userdata.map((data, i) => {
          return (
            <tr className="table-info border border-primary" key={i}>
              <td>{data.name}</td>
              <td>{data.role}</td>
              <td>{data.contact}</td>
              <td>
                <button
                  className="btn btn-primary btn-sm"
                  role="button"
                  onClick={() => {
                    handleStaffDetails(data.sno);
                  }}
                >
                  Click for more details
                </button>
              </td>
              <td>
                <button
                  className="btn btn-primary btn-sm"
                  role="button"
                  onClick={() => {
                    handleEditStaff(data.sno);
                  }}
                >
                  Edit this Employee
                </button>
              </td>
            </tr>
          );
        })}
    </>
  );
}

export default DisplayStaff;
