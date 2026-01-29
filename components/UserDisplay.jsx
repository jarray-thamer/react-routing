import React, { useContext } from "react";
import { NameContext } from "../context/nameContext";

const cardStyle = {
  border: "1px solid #ddd",
  borderRadius: "8px",
  padding: "16px",
  maxWidth: "300px",
  boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
  margin: "16px auto",
  background: "#fff",
  fontFamily: "Arial, sans-serif",
};

const nameStyle = {
  fontSize: "1.25rem",
  fontWeight: "bold",
  marginBottom: "8px",
  color: "#333",
};

const emailStyle = {
  fontSize: "1rem",
  color: "#555",
  marginBottom: "4px",
};

const idStyle = {
  fontSize: "0.9rem",
  color: "#888",
};

const UserDisplay = () => {
  const name = useContext(NameContext);
  console.log("Name from userDisplay:", name);
  return (
    <div style={cardStyle}>
      <div style={nameStyle}>{name}</div>
    </div>
  );
};

export default UserDisplay;
