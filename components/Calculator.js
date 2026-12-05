import { useState } from "react";

const buttons = [
  "7", "8", "9", "/",
  "4", "5", "6", "*",
  "1", "2", "3", "-",
  "C", "0", "=", "+",
  "E",
];

export default function Calculator() {
  const [display, setDisplay] = useState("");

  function handleClick(value) {
    if (value === "C") {
      setDisplay("");
    } else if (value === "=") {
      try {
        setDisplay(String(eval(display)));
      } catch {
        setDisplay("Error");
      }
    } else {
      setDisplay(display + value);
    }
  }

  return (
    <div style={{ width: "240px", margin: "40px auto", fontFamily: "Arial, sans-serif" }}>
      <h2 style={{ textAlign: "center" }}>Calculator</h2>

      <input
        id="display"
        type="text"
        value={display}
        readOnly
        style={{
          width: "100%",
          padding: "10px",
          fontSize: "22px",
          textAlign: "right",
          marginBottom: "10px",
          boxSizing: "border-box",
        }}
      />

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "8px" }}>
        {buttons.map((btn) => (
          <button
            key={btn}
            onClick={() => handleClick(btn)}
            style={{ padding: "15px", fontSize: "18px", cursor: "pointer" }}
          >
            {btn}
          </button>
        ))}
      </div>
    </div>
  );
}