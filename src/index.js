import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { Toaster } from "react-hot-toast";
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
     <Toaster
      position="top-right"
      toastOptions={{
        duration: 3000,
        style: {
          fontSize: "0.9rem",
          borderRadius: "8px",
          padding: "10px 16px",
        },
        success: {
          className: "bg-green-600 text-white",
        },
        error: {
          className: "bg-red-600 text-white",
        },
      }}
    />
  </React.StrictMode>
);


reportWebVitals();
