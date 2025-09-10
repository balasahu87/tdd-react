import './App.css';

import React, { useState } from "react";
import { addNumbers } from "./api";

function App() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setResult(null);

    try {
      const response = await addNumbers(input);
      if (response.result !== undefined) {
        setResult(response.result);
      } else if (response.error) {
        setError(response.error);
      }
    } catch (err) {
      setError("Server error, please try again.");
    }
  };

  return (
    <div style={{ margin: "20px", fontFamily: "Arial" }}>
      <h1>String Calculator (React + Flask)</h1>
      <form onSubmit={handleSubmit}>
        <textarea
          rows="3"
          cols="40"
          placeholder='Enter numbers like "1,5" or "//;\n1;2"'
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <br />
        <button type="submit">Calculate</button>
      </form>

      {result !== null && <p data-testid="result">✅ Result: {result}</p>}
      {error && <p data-testid="error" style={{ color: "red" }}>❌ {error}</p>}
    </div>
  );
}

export default App;
