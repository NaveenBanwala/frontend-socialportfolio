import React, { useEffect, useState } from "react";
import axios from "axios";
import QuizCardShow from "../components/QuizCardShow.jsx";
import api from "../Api/api.jsx";

const ActiveQuizContest = () => {
    const [activeQuizzes, setActiveQuizzes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
    fetchActiveQuizzes();
    }, []);

    const fetchActiveQuizzes = async () => {
    try {
        const response = await api.get("/quizzes/active"); 
        setActiveQuizzes(response.data);
    } catch (err) {
        setError("Failed to load active quizzes.");
    } finally {
        setLoading(false);
    }
    };

    return (
    <div className="p-4">
        <h2 className="text-2xl font-semibold mb-4 text-center text-indigo-700">
        Active Quiz Contests
        </h2>

        {loading ? (
        <p className="text-center text-gray-500">Loading quizzes...</p>
        ) : error ? (
        <p className="text-red-500 text-center">{error}</p>
        ) : activeQuizzes.length === 0 ? (
        <p className="text-center text-gray-600">No active quiz at the moment.</p>
        ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {activeQuizzes.map((quiz) => (
            <QuizCardShow key={quiz.id} quiz={quiz} />
            ))}
        </div>
        )}

        
    </div>
    );
};

export default ActiveQuizContest;
