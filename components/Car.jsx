import React from "react";

const Car = ({ brand, year, color }) => {
  return (
    <div>
      <h1>{brand}</h1>
      <p>Year: {year}</p>
      <p>Color: {color}</p>
    </div>
  );
};

export default Car;
