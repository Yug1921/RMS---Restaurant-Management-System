import React, { useEffect, useState } from "react";
import "./Tables.css";

function Tables() {
  const [numDivs, setNumDivs] = useState();
  const [box, setBox] = useState([]);
  const [selectedIndexes, setSelectedIndexes] = useState([]);

  const handleInputChange = (event) => {
    setNumDivs(parseInt(event.target.value));
  };

  const generateDivs = () => {
    const newBox = [];
    if (numDivs > 50) {
      console.log("error");
    } else {
      for (let i = 0; i < numDivs; i++) {
        newBox.push({ id: i + 1, color: "green" });
      }
    }
    setBox(newBox);
  };
  const changeColor = (id) => {
    const newBox = [...box];
    const index = newBox.findIndex((item) => item.id === id);
    if (index !== -1) {
      newBox[index].color = newBox[index].color === "green" ? "red" : "green";
      setBox(newBox);
    }

    
      setSelectedIndexes([...selectedIndexes, id]);
    
    console.log(selectedIndexes);
  };
  return (
    <>
      <input type="number" onChange={handleInputChange} />
      <button onClick={generateDivs}>Generate</button>
      <div className="tables-grid-container">
        {box.map((value, key) => {
          return (
            <button
              className="tables-grid-item"
              key={value.id}
              style={{ backgroundColor: value.color }}
              onClick={() => changeColor(value.id)}
            >
              {key + 1}
            </button>
          );
        })}
        <p>{box.id}</p>
      </div>
    </>
  );
}

export default Tables;
