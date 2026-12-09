
import { useState } from "react";

const Quiz = () => {

  const [answer, setAnswer] = useState("");

  return (
    <div className="bg-white p-5 rounded shadow mt-5">

      <h2 className="text-xl font-bold mb-4">
        React Quiz
      </h2>

      <p className="mb-3">
        Which hook is used to manage state in React?
      </p>

      <div className="space-y-2">

        <button
          onClick={() => setAnswer("useEffect")}
          className="block border p-2 rounded w-full"
        >
          useEffect
        </button>

        <button
          onClick={() => setAnswer("useState")}
          className="block border p-2 rounded w-full"
        >
          useState
        </button>

        <button
          onClick={() => setAnswer("useRef")}
          className="block border p-2 rounded w-full"
        >
          useRef
        </button>

      </div>

      {answer && (
        <p className="mt-4 font-bold">
          {answer === "useState"
            ? "Correct Answer!"
            : "Wrong Answer!"}
        </p>
      )}

    </div>
  );
};

export default Quiz;
