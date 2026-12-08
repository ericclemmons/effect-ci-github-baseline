import { useState } from "react";
import { increment, decrement, reset } from "./counter";
export function CounterPanel() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);
  return (
    <div>
      <label>
        Step
        <select value={step} onChange={(event) => setStep(Number(event.target.value))}>
          <option value={1}>1</option>
          <option value={5}>5</option>
          <option value={10}>10</option>
          <option value={20}>20</option>
        </select>
      </label>
      <button type="button" className="counter" onClick={() => setCount((current) => increment(current, step))}>Count is {count}</button>
      <button type="button" disabled={count === 0} onClick={() => setCount((current) => decrement(current, step))}>Decrease</button>
      <button type="button" onClick={() => setCount(reset())}>Reset</button>
    </div>
  );
}
