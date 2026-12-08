import { useState } from "react";

function Counter() {
    let [value, setvalue] = useState(0)

    // function increment() {
    //     setvalue(value++)
    // }

    // function decrement() {
    //     setvalue(value--)

    // }

    function increment() {
        setvalue(value + 1);
    }

    function decrement() {
        if (value > 0) {
            setvalue(value - 1);
        }
    }

    return (
        <div>
            <h1>
                Counter
            </h1>

            <button onClick={increment}>+</button>
            <p>{value}</p>
            <button onClick={decrement}>-</button>
        </div>
    )
}

export default Counter