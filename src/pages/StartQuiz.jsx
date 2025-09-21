// src/pages/StartQuiz.jsx
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../Api/AuthContext"; // assuming you have auth context

const StartQuiz = () => {
  const { quizId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth(); // contains user.id
  const [quiz, setQuiz] = useState(null);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // You might fetch quiz details/questions by quizId
    const fetchQuiz = async () => {
      try {
        const res = await axios.get(`/api/contests/${quizId}`); // you need this endpoint!
        setQuiz(res.data);
      } catch (err) {
        console.error("Failed to fetch quiz", err);
      } finally {
        setLoading(false);
      }
    };
    fetchQuiz();
  }, [quizId]);

  const handleOptionChange = (questionId, option) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: option,
    }));
  };

  const handleSubmit = async () => {
    const submission = {
      userId: { id: user.id },
      contestId: parseInt(quizId),
      answers: Object.values(answers),
      totalScore: calculateScore(), // If scoring on frontend
    };

    try {
      await axios.post("/api/quizzes/submit", submission);
      alert("Quiz submitted successfully!");
      navigate("/quiz"); // or to result page
    } catch (err) {
      console.error("Submission failed", err);
    }
  };

  const calculateScore = () => {
    if (!quiz?.questions) return 0;
    let score = 0;
    for (let q of quiz.questions) {
      if (answers[q.id] === q.correctOption) score++;
    }
    return score;
  };

  if (loading) return <div className="text-center mt-10">Loading Quiz...</div>;

  if (!quiz) return <div>Quiz not found.</div>;

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-2">{quiz.title}</h2>
      <p className="mb-4 text-gray-600">{quiz.description}</p>

      {quiz.questions && quiz.questions.length > 0 ? (
        quiz.questions.map((q, index) => (
          <div key={q.id} className="mb-6">
            <h4 className="font-semibold">
              Q{index + 1}: {q.text}
            </h4>
            <div className="mt-2 space-y-1">
              {q.options.map((option, idx) => (
                <label key={idx} className="block">
                  <input
                    type="radio"
                    name={`question-${q.id}`}
                    value={option}
                    checked={answers[q.id] === option}
                    onChange={() => handleOptionChange(q.id, option)}
                    className="mr-2"
                  />
                  {option}
                </label>
              ))}
            </div>
          </div>
        ))
      ) : (
        <p>No questions available.</p>
      )}

      <button
        onClick={handleSubmit}
        className="mt-6 bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
      >
        Submit Quiz
      </button>
    </div>
  );
};

export default StartQuiz;
