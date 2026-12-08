
import React, { useState, useCallback, useEffect } from "react";

const CounterApplication = () => {

  const [count, setCount] = useState(0);
  const [dark, setDark] = useState(false);

  // Increment function
  const increment = useCallback(() => {
    setCount((prev) => prev + 1);
  }, []);

  // Decrement function
  const decrement = useCallback(() => {
    setCount((prev) => prev - 1);
  }, []);

  // Reset function
  const reset = useCallback(() => {
    setCount(0);
  }, []);

  // Check function reference
  useEffect(() => {
    console.log("Increment function changed");
  }, [increment]);

  useEffect(() => {
    console.log("Decrement function changed");
  }, [decrement]);

  useEffect(() => {
    console.log("Reset function changed");
  }, [reset]);

  return (
    <div className={`${dark ? "bg-gray-900 text-white" : "bg-gray-100 text-black"} min-h-screen flex flex-col items-center justify-center p-6`}>

      <h1 className="text-2xl font-bold mb-5">
        Counter Application
      </h1>

      <button
        onClick={() => setDark(!dark)}
        className="bg-blue-600 text-white px-4 py-2 rounded mb-6"
      >
        {dark ? "Light Mode" : "Dark Mode"}
      </button>

      <div className="bg-white text-black p-8 rounded shadow text-center">

        <h2 className="text-xl font-bold mb-5">
          Count: {count}
        </h2>

        <div className="flex flex-wrap justify-center gap-3">

          <button
            onClick={increment}
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            Increment
          </button>

          <button
            onClick={decrement}
            className="bg-red-600 text-white px-4 py-2 rounded"
          >
            Decrement
          </button>

          <button
            onClick={reset}
            className="bg-gray-600 text-white px-4 py-2 rounded"
          >
            Reset
          </button>

        </div>

      </div>

    </div>
  );
};

export default CounterApplication;
