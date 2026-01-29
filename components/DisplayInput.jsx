import React from "react";

const DisplayInput = ({ inputValue }) => {
  return (
    <div>
      <p>Input value: {inputValue}</p>
      <p>Length of input Value: {inputValue.length}</p>
    </div>
  );
};

export default DisplayInput;
