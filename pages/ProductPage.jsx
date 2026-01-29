import React from "react";
import { useParams } from "react-router-dom";

const ProductPage = () => {
  const { productid } = useParams();
  const DB = [
    {
      id: 1,
      title: "product1",
      price: "255DT",
    },
    {
      id: 2,
      title: "prouct2",
      price: "100dt",
    },
  ];

  const product = DB.find((item) => item.id === Number(productid));
  return product ? (
    <div>
      <h2>{product.title}</h2>
      <p>Price: {product.price}</p>
    </div>
  ) : (
    <p>Product not found</p>
  );
};

export default ProductPage;
