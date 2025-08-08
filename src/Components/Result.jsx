import React from 'react';

const Result = ({ answers, restartTest }) => {
  const score = answers.reduce((total, current) => total + current, 0);
  const total = answers.length;
  const incorrect = total - score;

  return (
    <div className="text-center space-y-6">
      <h2 className="text-3xl font-bold text-gray-800">Quiz Completed!</h2>
      <p className="text-xl text-gray-600">
        You got <span className="font-bold text-green-600">{score}</span> out of <span className="font-bold">{total}</span> questions correct.
      </p>
      <p className="text-lg text-red-500">Incorrect Answers: {incorrect}</p>

      <button
        onClick={restartTest}
        className="mt-4 rounded-full bg-black px-4 py-2 text-white text-lg hover:opacity-80"
      >
        Restart Quiz
      </button>
    </div>
  );
};

export default Result;
