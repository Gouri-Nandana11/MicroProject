import React from "react";
import { useNavigate } from "react-router-dom";
import "./First.css"; // Import the CSS file

function First() {
  const navigate = useNavigate();

  return (
    // Use className for styling
    <div className="first-page-container">
      <button 
        className="start-button" // Use className for button styling
        onClick={() => navigate("/player")}
      >
        Start
      </button>
    </div>
  );
}

export default First;
