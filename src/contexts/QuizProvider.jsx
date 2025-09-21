

import { createContext, useContext, useEffect, useState } from "react";
import api from "../Api/api.jsx";

const QuizContext = createContext();
export const useQuiz = () => useContext(QuizContext);

export const QuizProvider = ({ children }) => {
    const [quizzes, setQuizzes] = useState([]);
    const [loading, setLoading] = useState(true);

    // Fetch quizzes from backend
    const fetchQuizzes = async () => {
        try {
            const res = await api.get("/quizzes/active");
            setQuizzes(res.data);
        } catch (err) {
            console.error("Error fetching quizzes:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchQuizzes();
    }, []);

    const startQuiz = (id) => {
        setQuizzes((prev) =>
            prev.map((q) => (q.id === id ? { ...q, started: true } : q))
        );
    };

    return (
        <QuizContext.Provider value={{ quizzes, startQuiz, loading }}>
            {children}
        </QuizContext.Provider>
    );
};

