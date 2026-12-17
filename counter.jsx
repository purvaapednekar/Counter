import { use } from "react";
import { useState } from "react";

function Counter() {

  const [count, setCount] = useState(0)

  function increase() {
      setCount(count + 1);
  }

  function decrease() {
      setCount(count - 1);
  }

  function reset() {
      setCount(0);
  }
  return (
    <div class="flex justify-center items-center h-screen bg-purple-200">
      <div id="counter" class="bg-gray-950 h-fit p-10 text-white font-bold text-center rounded-2xl">
        <h1 class="text-2xl">Counter</h1>
        <p className={`text-3xl mt-2 ${count < 0 ? "text-red-700" : "text-white"}`}>{count}</p>
        <div id="buttons" class="flex justify-around items-center gap-4 *:px-4 *:py-2 mt-4 *:rounded-2xl ">
          <button class="bg-red-600" onClick={decrease}>Decrease</button>
          <button class="bg-amber-300" onClick={reset}>Reset</button>
          <button class="bg-green-700" onClick={increase}>Increase</button>
        </div>
      </div>

    </div>
  )
}

export default Counter;