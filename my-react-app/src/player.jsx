import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Player() {
  const [name, setName] = useState("");
  const navigate = useNavigate();

  const handlePlay = async () => {
    if (name.trim() === "") {
      alert("Please enter player name");
      return;
    }

    const res = await fetch("http://localhost:5000/player", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name })
    });

    const data = await res.json();

    navigate("/game", {
      state: { pid: data.pid }
    });
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100vw",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #d1fae5, #e0f2fe)"
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          padding: "40px",
          borderRadius: "16px",
          width: "320px",
          textAlign: "center",
          boxShadow: "0 15px 30px rgba(0,0,0,0.15)"
        }}
      >
        <h1>🎮 Word Hunt</h1>

        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Player Name"
          style={{
            width: "100%",
            padding: "12px",
            margin: "20px 0",
            borderRadius: "10px",
            border: "1px solid #ccc"
          }}
        />

        <button
          onClick={handlePlay}
          style={{
            width: "100%",
            padding: "14px",
            fontSize: "18px",
            backgroundColor: "#10b981",
            color: "white",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer"
          }}
        >
          ▶ Play
        </button>
      </div>
    </div>
  );
}

export default Player;
