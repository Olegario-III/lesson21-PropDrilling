import { useState } from "react";
import CounterDisplay from "./components/CounterDisplay";
import CounterButtons from "./components/CounterButtons";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  const increment = () => setCount((c) => c + 1);
  const decrement = () => setCount((c) => c - 1);
  const reset = () => setCount(0);

  return (
    <div className="App">
      <h1>Lesson 21: Prop Drilling & Lifting State</h1>
      <CounterDisplay count={count} />
      <CounterButtons
        onIncrement={increment}
        onDecrement={decrement}
        onReset={reset}
      />
    </div>
  );
}

export default App;
