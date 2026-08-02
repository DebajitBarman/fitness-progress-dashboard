import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import App from "./App";
import "./styles/index.css";

import { WorkoutProvider } from "./context/WorkoutContext";
import { GoalProvider } from "./context/GoalContext";
import { WeeklyProvider } from "./context/WeeklyContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <GoalProvider>
  <WorkoutProvider>
    <WeeklyProvider>
      <BrowserRouter>
        <App />
        <Toaster position="top-right" />
      </BrowserRouter>
    </WeeklyProvider>
  </WorkoutProvider>
</GoalProvider>
  </React.StrictMode>
);