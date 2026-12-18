import { useEffect, useState } from "react";
import GameBoard from "./components/GameBoard";
import Keyboard from "./components/Keyboard";
import GameModal from "./components/GameModal";
import "./App.css";

const WORDS = [
  "APPLE", "BREAD", "CHAIR", "DREAM",
  "EARTH", "FLAME", "GRAPE", "HOUSE",
  "LIGHT", "MUSIC", "NIGHT", "PLANT",
  "SMILE", "TRAIN", "WATER", "WORLD"
];

function getRandomWord(previous) {
  const choices = WORDS.filter((word) => word !== previous);
  return choices[Math.floor(Math.random() * choices.length)];
}

function App() {
  const [solutionWord, setSolutionWord] = useState(
    () => getRandomWord("")
  );
  const [currentGuess, setCurrentGuess] = useState("");
  const [pastGuesses, setPastGuesses] = useState([]);
  const [gameStatus, setGameStatus] = useState("IN_PROGRESS");
  const [message, setMessage] = useState("");

  function handleKey(key) {
    if (gameStatus !== "IN_PROGRESS") return;

    if (key === "BACKSPACE" || key === "Backspace") {
      setCurrentGuess((previous) => previous.slice(0, -1));
      setMessage("");
      return;
    }

    if (key === "ENTER" || key === "Enter") {
      if (currentGuess.length !== 5) {
        setMessage("Please enter a 5-letter word.");
        return;
      }

      const updatedGuesses = [...pastGuesses, currentGuess];
      setPastGuesses(updatedGuesses);
      setCurrentGuess("");
      setMessage("");

      if (currentGuess === solutionWord) {
        setGameStatus("WON");
      } else if (updatedGuesses.length === 6) {
        setGameStatus("LOST");
      }

      return;
    }

    if (/^[a-zA-Z]$/.test(key) && currentGuess.length < 5) {
      setCurrentGuess((previous) => previous + key.toUpperCase());
      setMessage("");
    }
  }

  useEffect(() => {
    function handlePhysicalKey(event) {
      if (event.ctrlKey || event.metaKey || event.altKey) return;

      if (event.key === "Enter") {
        handleKey("ENTER");
      } else if (event.key === "Backspace") {
        handleKey("BACKSPACE");
      } else if (/^[a-zA-Z]$/.test(event.key)) {
        handleKey(event.key);
      }
    }

    window.addEventListener("keydown", handlePhysicalKey);

    return () => {
      window.removeEventListener("keydown", handlePhysicalKey);
    };
  }, [currentGuess, pastGuesses, gameStatus, solutionWord]);

  const keyStatuses = {};

  pastGuesses.forEach((guess) => {
    guess.split("").forEach((letter, index) => {
      let status = "absent";

      if (solutionWord[index] === letter) {
        status = "correct";
      } else if (solutionWord.includes(letter)) {
        status = "present";
      }

      const priority = {
        absent: 1,
        present: 2,
        correct: 3
      };

      if (
        !keyStatuses[letter] ||
        priority[status] > priority[keyStatuses[letter]]
      ) {
        keyStatuses[letter] = status;
      }
    });
  });

  function restartGame() {
    setSolutionWord((previous) => getRandomWord(previous));
    setCurrentGuess("");
    setPastGuesses([]);
    setGameStatus("IN_PROGRESS");
    setMessage("");
  }

  return (
    <main className="app">
      <header className="header">
        <h1>WORDLE</h1>
        <p>Guess the hidden five-letter word!</p>
      </header>

      <GameBoard
        guesses={pastGuesses}
        currentGuess={currentGuess}
        solution={solutionWord}
      />

      <p className="message" aria-live="polite">{message}</p>

      <Keyboard
        onKey={handleKey}
        keyStatuses={keyStatuses}
      />

      <button className="new-game-button" onClick={restartGame}>
        New Game
      </button>

      <GameModal
        status={gameStatus}
        solution={solutionWord}
        onRestart={restartGame}
      />

      <footer>
        <p>React Wordle Clone | Software Engineering Project</p>
      </footer>
    </main>
  );
}

export default App;
