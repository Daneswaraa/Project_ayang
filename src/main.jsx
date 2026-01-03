import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css"; // Gunakan titik di depan (.) artinya folder yang sama

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);