


import { useQuiz } from "../contexts/QuizProvider";
import QuizCard from "../components/QuizCard";

const QuizList = () => {
    const { quizzes, loading } = useQuiz();

    if (loading) return <div className="text-center mt-10">Loading quizzes...</div>;

    return (
        <div className="max-w-5xl mx-auto p-6">
            <h2 className="text-2xl font-bold mb-4">All Active Quizzes</h2>
            <div className="grid gap-4 md:grid-cols-2">
                {Array.isArray(quizzes) && quizzes.length > 0 ? (
    quizzes.map((quiz) => (
        <QuizCard key={quiz.id} quiz={quiz} />
    ))
) : (
    <p>No active quizzes available.</p>
)}

            </div>
        </div>
    );
};

export default QuizList;
