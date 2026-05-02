import { useState } from "react";
import "./App.css";

function App() {
  const [counter, setCounter] = useState(5);

  const addValue = () => {
    setCounter(counter + 1);
  };

  const removeValue = () => {
    setCounter(counter - 1);
  };

  return (
    <div className="container">
      <h1>I am Vinay 🚀</h1>

      <h2>Counter Value: {counter}</h2>

      <button onClick={addValue}>Add Value</button>
      <button onClick={removeValue}>Subtract Value</button>
    </div>
  );
}

export default App;