
import { useState } from 'react';
import './App.css';

const BUTTONS = [
  '7', '8', '9', '/',
  '4', '5', '6', '*',
  '1', '2', '3', '-',
  'C', '0', '=', '+'
];

function safeEval(expr) {
  // Only allow digits, operators, and spaces
  if (!/^[\d+\-*/.\s]+$/.test(expr)) return 'Error';
  try {
    // eslint-disable-next-line no-eval
    let result = Function(`"use strict";return (${expr})`)();
    if (result === Infinity) return 'Infinity';
    if (Number.isNaN(result)) return 'NaN';
    return result;
  } catch {
    return 'Error';
  }
}

function App() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState('');

  const handleButtonClick = (val) => {
    if (val === 'C') {
      setInput('');
      setResult('');
    } else if (val === '=') {
      if (!input.trim()) {
        setResult('Error');
        return;
      }
      const evalResult = safeEval(input);
      setResult(evalResult.toString());
    } else {
      setInput((prev) => prev + val);
    }
  };

  return (
    <div className="calculator-container">
      <input
        className="calculator-input"
        type="text"
        value={input}
        readOnly
        aria-label="Calculator input"
      />
      <div className="calculator-grid">
        {BUTTONS.map((btn) => (
          <button
            key={btn}
            onClick={() => handleButtonClick(btn)}
            className="calculator-btn"
            aria-label={btn === 'C' ? 'Clear' : btn === '=' ? 'Equals' : btn}
          >
            {btn}
          </button>
        ))}
      </div>
      <div className="calculator-result" aria-live="polite">{result}</div>
    </div>
  );
}

export default App;
