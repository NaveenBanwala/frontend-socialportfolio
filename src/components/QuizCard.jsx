import React from "react";
import { Link } from "react-router-dom";
import { useQuiz } from "../contexts/QuizProvider";

const QuizCard = ({ quiz }) => {
  const { startQuiz } = useQuiz();

  const handleStart = () => {
    startQuiz(quiz.id); // Optional: update UI state if needed
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-4 border hover:shadow-lg transition">
      <h3 className="text-xl font-bold text-indigo-600">{quiz.title}</h3>
      <p className="text-gray-700 mt-1">{quiz.description}</p>

      <div className="mt-4 flex justify-between items-center">
        <span className="text-sm font-medium text-green-600">
          Status: {quiz.active ? "Active" : "Inactive"}
        </span>

        <Link
          to={`/quiz/start/${quiz.id}`}
          onClick={handleStart}
          className="bg-indigo-500 hover:bg-indigo-600 text-white text-sm px-4 py-2 rounded shadow"
        >
          Join Quiz
        </Link>
      </div>
    </div>
  );
};

export default QuizCard;


