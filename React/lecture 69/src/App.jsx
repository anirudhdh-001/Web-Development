import { useMemo, useState } from "react";
import ChildComponents from "./components/ChildComponents";

function calculateTotalSum() {
  let sum = 0;
  for (let i = 0; i < 100000; i++) {
    sum += i;
  }
  return sum;
}

function App() {
  const [count, setCount] = useState(0);

  const value = useMemo(() => {
    return calculateTotalSum();
  }, []);

  return (
    <>
      <div>
        <p>Value : {count}</p>
        <button onClick={() => setCount((P) => P + 1)}>Click</button>
        <p>Toatl sum : {calculateTotalSum()}</p>
        <ChildComponents/>
      </div>
    </>
  );
}

export default App;
