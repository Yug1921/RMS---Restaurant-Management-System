import React from "react";

function DisplayMenu(props) {
  return (
    <>
      <tbody>
        {props.items.map((data, i) => {
          return (
            <tr className="table-info border border-primary">
              <td>{data.food_item_name}</td>
              <td>{data.food_item_category}</td>
              <td>{data.food_item_desc}</td>
              <td>{data.food_item_price}</td>
            </tr>
          );
        })}
      </tbody>
    </>
  );
}

export default DisplayMenu;
