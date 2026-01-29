import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import UserNameContext from "../context/nameContext.jsx";
import { BrowserRouter } from "react-router-dom";

createRoot(document.getElementById("root")).render(
  <>
    <BrowserRouter>
      <UserNameContext>
        <App />
      </UserNameContext>
    </BrowserRouter>
  </>,
);
