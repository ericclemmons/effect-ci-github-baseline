import { useState } from "react";
import { increment, decrement, reset } from "./counter";
export function CounterPanel() {
  const [count, setCount] = useState(0);
  return <div><button type="button" className="counter" onClick={() => setCount(increment)}>Count is {count}</button><button type="button" disabled={count === 0} onClick={() => setCount(decrement)}>Decrease</button><button type="button" onClick={() => setCount(reset())}>Reset</button></div>;
}
