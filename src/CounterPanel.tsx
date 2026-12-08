import { useState } from "react";
import { increment, decrement, reset } from "./counter";
export function CounterPanel() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);
  return <div><label>Step <select value={step} onChange={event => setStep(Number(event.target.value))}>{[1, 5, 10].map(value => <option key={value} value={value}>{value}</option>)}</select></label><button type="button" className="counter" onClick={() => setCount(value => increment(value, step))}>Count is {count}</button><button type="button" disabled={count === 0} onClick={() => setCount(value => decrement(value, step))}>Decrease</button><button type="button" onClick={() => setCount(reset())}>Reset</button></div>;
}
