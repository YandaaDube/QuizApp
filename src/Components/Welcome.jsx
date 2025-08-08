import React from "react";
import reactLogo from "../assets/react.svg";

const Welcome = ({ onStart }) => {
  return (
    <div className="flex flex-col items-center gap-6 text-center sm:gap-8">
      <img src={reactLogo} className="w-[200px] sm:w-[300px]" alt="React Logo" />
      <h1 className="text-2xl font-bold text-gray-800 sm:text-4xl">
        React Knowledge
      </h1>
      <span className="text-lg font-semibold sm:text-3xl">
        Test your React expertise
      </span>

      <button
        onClick={onStart}
        className="rounded-full bg-black px-4 py-2 text-sm hover:opacity-80 w-32 sm:text-xl text-white"
      >
        Start Quiz
      </button>
    </div>
  );
};

export default Welcome;
