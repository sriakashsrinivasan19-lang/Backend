
import { useState, useEffect, useRef } from "react";

const StopWatch = () => {

  const [timer, setTimer] = useState(0);
  const [laps, setLaps] = useState([]);

  const intervalRef = useRef(null);

  const startTimer = () => {

    if (intervalRef.current !== null) return;

    intervalRef.current = setInterval(() => {
      setTimer((previousTime) => previousTime + 1);
    }, 1000);

  };

  const stopTimer = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
  };

  const resetTimer = () => {
    stopTimer();
    setTimer(0);
  };

  const addLap = () => {
    setLaps([...laps, timer]);
  };

  useEffect(() => {

    return () => {
      clearInterval(intervalRef.current);
    };

  }, []);

  return (
    <div className="bg-gray-100 min-h-screen flex flex-col items-center justify-center">

      <h1 className="text-2xl font-bold mb-5">
        Stopwatch
      </h1>

      <h2 className="text-5xl font-bold mb-5">
        {timer}
      </h2>

      <div className="flex gap-3">

        <button onClick={startTimer}
          className="bg-green-500 text-white p-2">
          Start
        </button>

        <button onClick={stopTimer}
          className="bg-yellow-500 text-white p-2">
          Stop
        </button>

        <button onClick={resetTimer}
          className="bg-red-500 text-white p-2">
          Reset
        </button>

        <button onClick={addLap}
          className="bg-blue-500 text-white p-2">
          Lap
        </button>

      </div>

      <h2 className="font-bold mt-5">Lap Times</h2>

      {laps.map((lap, index) => (
        <p key={index}>
          Lap {index + 1}: {lap} seconds
        </p>
      ))}

    </div>
  );
};

export default StopWatch;
