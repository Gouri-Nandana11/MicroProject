import { BrowserRouter, Routes, Route } from "react-router-dom";
import First from "./first";
import Player from "./player";
import WordHuntGame from "./WordHuntGame";
import ScorePage from "./Scorepage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<First />} />
        <Route path="/player" element={<Player />} />
        <Route path="/game" element={<WordHuntGame />} />
        <Route path="/score" element={<ScorePage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
