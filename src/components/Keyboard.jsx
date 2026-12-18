const rows = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"];

function Keyboard({ onKey, keyStatuses }) {
  return (
    <div className="keyboard">
      {rows.map((row, i) => (
        <div className="keyboard-row" key={i}>
          {i === 2 && (
            <button
              className="key wide-key"
              onClick={() => onKey("ENTER")}
            >
              ENTER
            </button>
          )}

          {row.split("").map((letter) => (
            <button
              key={letter}
              className={`key ${keyStatuses[letter] || ""}`}
              onClick={() => onKey(letter)}
            >
              {letter}
            </button>
          ))}

          {i === 2 && (
            <button
              className="key wide-key"
              onClick={() => onKey("BACKSPACE")}
            >
              ⌫
            </button>
          )}
        </div>
      ))}
    </div>
  );
}

export default Keyboard;
