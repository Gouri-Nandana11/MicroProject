import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./WordHunt.css";

function WordHuntGame() {
  const [level, setLevel] = useState(1);
  const [words, setWords] = useState([]);
  const [grid, setGrid] = useState([]);
  const [gridSize, setGridSize] = useState(4);

  const [isDragging, setIsDragging] = useState(false);
  const [selected, setSelected] = useState([]);
  const [foundCells, setFoundCells] = useState([]);
  const [foundWords, setFoundWords] = useState([]);

  const [levelCompleted, setLevelCompleted] = useState(false);
  const [totalScore, setTotalScore] = useState(0); // ✅ Track total score

  const { state } = useLocation();
  const playerId = state?.pid;

  const navigate = useNavigate();

  // --------------------
  // Random letter
  // --------------------
  const getRandomLetter = () => {
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    return letters[Math.floor(Math.random() * letters.length)];
  };

  // --------------------
  // Generate grid
  // --------------------
  const generateGrid = (wordList, size) => {
    let tempGrid = Array(size)
      .fill(null)
      .map(() => Array(size).fill(""));

    // Place words horizontally
    wordList.forEach((word, row) => {
      if (row < size) {
        for (let c = 0; c < word.length && c < size; c++) {
          tempGrid[row][c] = word[c];
        }
      }
    });

    // Fill empty cells with random letters
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (tempGrid[r][c] === "") {
          tempGrid[r][c] = getRandomLetter();
        }
      }
    }

    setGrid(tempGrid);
  };

  // --------------------
  // Fetch words by level
  // --------------------
  useEffect(() => {
    fetch(`http://localhost:5000/words/${level}`)
      .then((res) => res.json())
      .then((data) => {
        const extractedWords = data.map((row) => row.word.toUpperCase());

        const size = level === 1 ? 4 : 10;
        setGridSize(size);

        setWords(extractedWords);
        setFoundWords([]);
        setFoundCells([]);
        setSelected([]);
        setLevelCompleted(false);

        generateGrid(extractedWords, size);
      })
      .catch(console.error);
  }, [level]);

  // --------------------
  // Mouse handlers
  // --------------------
  const handleMouseDown = (letter, index) => {
    setIsDragging(true);
    setSelected([{ letter, index }]);
  };

  const handleMouseEnter = (letter, index) => {
    if (!isDragging) return;
    if (selected.some((s) => s.index === index)) return;
    setSelected((prev) => [...prev, { letter, index }]);
  };

  const handleMouseUp = () => {
    setIsDragging(false);

    const formedWord = selected.map((s) => s.letter).join("");

    if (words.includes(formedWord) && !foundWords.includes(formedWord)) {
      setFoundWords((prev) => [...prev, formedWord]);
      setFoundCells((prev) => [...prev, ...selected.map((s) => s.index)]);
    }

    setSelected([]);
  };

  // --------------------
  // Level completion logic
  // --------------------
  useEffect(() => {
    if (
      !levelCompleted &&
      words.length > 0 &&
      foundWords.length === words.length
    ) {
      setLevelCompleted(true);

      // Add current level score to total score
      setTotalScore((prev) => prev + foundWords.length);

      if (level === 1) {
        // Move to Level 2 after 800ms
        setTimeout(() => setLevel(2), 800);
      } else {
        // Game completed, navigate to ScorePage
        navigate("/score", {
          state: {
            pid: playerId,
            score: totalScore + foundWords.length // ✅ total score
          }
        });
      }
    }
  }, [foundWords, words, level, levelCompleted, navigate, playerId, totalScore]);

  // --------------------
  // UI
  // --------------------
  return (
    <div className="w-div">
      <h1>Word Hunt – Level {level}</h1>

      <div className="word">
        {words.map((w, i) => (
          <span
            key={i}
            style={{
              marginRight: "12px",
              color: foundWords.includes(w) ? "green" : "black",
              fontWeight: "bold"
            }}
          >
            {w}
          </span>
        ))}
      </div>

      <div
        className="letters"
        style={{
          gridTemplateColumns: `repeat(${gridSize}, 50px)`
        }}
        onMouseLeave={() => setIsDragging(false)}
      >
        {grid.flat().map((letter, index) => {
          const isSelected = selected.some((s) => s.index === index);
          const isFound = foundCells.includes(index);

          return (
            <div
              key={index}
              className={`cell ${
                isFound ? "found" : isSelected ? "selected" : ""
              }`}
              onMouseDown={() => handleMouseDown(letter, index)}
              onMouseEnter={() => handleMouseEnter(letter, index)}
              onMouseUp={handleMouseUp}
            >
              {letter}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default WordHuntGame;
