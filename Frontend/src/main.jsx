// Global styles are imported first so component styles can override them.
import "./styles/global.css";
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import { ExpenseProvider } from "./context/ExpenseContext.jsx";
import { SettingsProvider } from "./context/SettingsContext.jsx";
import { ToastProvider } from "./context/ToastContext.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <SettingsProvider>
        <ExpenseProvider>
          <ToastProvider>
            <App />
          </ToastProvider>
        </ExpenseProvider>
      </SettingsProvider>
    </BrowserRouter>
  </React.StrictMode>
);
