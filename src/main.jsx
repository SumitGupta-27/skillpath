import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

// this is the entry point of the React app
// it mounts our App component into the <div id="root"> in index.html
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
