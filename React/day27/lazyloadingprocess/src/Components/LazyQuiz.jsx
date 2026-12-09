
import { useState, lazy, Suspense } from "react";

const Quiz = lazy(() => import("./Quiz"));

const LazyQuiz = () => {

  const [startQuiz, setStartQuiz] = useState(false);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">

      <h1 className="text-2xl font-bold mb-5">
        Lazy Loaded Quiz
      </h1>

      {!startQuiz && (
        <button
          onClick={() => setStartQuiz(true)}
          className="bg-blue-500 text-white px-5 py-2 rounded"
        >
          Start Quiz
        </button>
      )}

      {startQuiz && (
        <Suspense fallback={<p>Loading quiz...</p>}>
          <Quiz />
        </Suspense>
      )}

    </div>
  );
};

export default LazyQuiz;
