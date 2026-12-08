import { useState } from "react";
import Key from "./components/Key";
function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>{count}</h1>
      <button onClick={() => setCount((prev) => prev + 1)}>Increment</button>
    </div>
  );
}

function App() {
  const [changeTag, setChangeTag] = useState(false)
  return (
    <>
      {/* <h1>Hi</h1> */}
      {/* <Counter /> */}
      {/* {changeTag ? (
        <div>
          <p>Div tag</p>
          <Counter />
        </div >
      ) : (
        <section>
          <p>sextion tag</p>
          <Counter />
        </section>
      )} */}

      {/* <div className={changeTag ? "active" : "inactive"}>
        <Counter />
      </div> */}

      {/* {changeTag ? <Counter /> : <Counter />}
      <button onClick={() => setChangeTag((prev) => !prev)}>Change tag</button> */}

      <Key/>
    </>
  )
}

// console.log(
//   <h1 id="1">
//     <p className="red">Hello</p>
//     <p>Hi</p>
//   </h1>
// );

export default App
