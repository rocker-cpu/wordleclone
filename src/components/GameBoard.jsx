import Row from "./Row";

function GameBoard({ guesses, currentGuess, solution }) {
  return (
    <div className="game-board">
      {Array.from({ length: 6 }).map((_, i) => {
        const submitted = i < guesses.length;

        const guess = submitted
          ? guesses[i]
          : i === guesses.length
            ? currentGuess
            : "";

        return (
          <Row
            key={i}
            guess={guess}
            solution={submitted ? solution : null}
            submitted={submitted}
          />
        );
      })}
    </div>
  );
}

export default GameBoard;
