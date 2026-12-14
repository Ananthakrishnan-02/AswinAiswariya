import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./styles.css";

const Page = new URLSearchParams(window.location.search).get("v") === "2" ? NewInvitation : App;

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode><Page /></React.StrictMode>
);