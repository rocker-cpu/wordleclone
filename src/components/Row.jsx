import Tile from "./Tile";

function Row({ guess = "", solution, submitted = false }) {
  const letters = guess.split("");
  const result = Array(5).fill("");

  if (submitted && solution) {
    const answer = solution.split("");
    const remaining = [...answer];

    // First pass: mark correct positions.
    letters.forEach((letter, i) => {
      if (letter === answer[i]) {
        result[i] = "correct";
        remaining[i] = null;
      }
    });

    // Second pass: mark letters in other positions.
    letters.forEach((letter, i) => {
      if (result[i] === "correct") return;

      const index = remaining.indexOf(letter);

      if (index !== -1) {
        result[i] = "present";
        remaining[index] = null;
      } else {
        result[i] = "absent";
      }
    });
  }

  return (
    <div className="row">
      {Array.from({ length: 5 }).map((_, i) => (
        <Tile
          key={i}
          letter={letters[i] || ""}
          status={submitted ? result[i] : ""}
        />
      ))}
    </div>
  );
}

export default Row;
