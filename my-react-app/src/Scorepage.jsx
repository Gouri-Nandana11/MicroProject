import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function ScorePage() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const [playerName, setPlayerName] = useState("");

  // 🚨 If user directly opens page
  useEffect(() => {
    if (!state?.pid) {
      navigate("/");
    }
  }, [state, navigate]);

  useEffect(() => {
    if (state?.pid) {
      fetch(`http://localhost:5000/player/${state.pid}`)
        .then(res => res.json())
        .then(data => setPlayerName(data.name))
        .catch(console.error);
    }
  }, [state]);

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "#a7f3d0"
    }}>
      <div style={{
        background: "white",
        padding: "40px",
        borderRadius: "12px",
        textAlign: "center",
        width: "300px"
      }}>
        <h1>🎉 Game Completed</h1>
        <h2>Player: {playerName}</h2>
        <h3>Score: {state?.score ?? 0}</h3>

        <button
          style={{
            marginTop: "20px",
            padding: "10px 20px",
            background: "#10b981",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer"
          }}
          onClick={() => navigate("/")}
        >
          Play Again
        </button>
      </div>
    </div>
  );
}

export default ScorePage;
