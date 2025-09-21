


import { useState } from "react";
import { useQuiz } from "../contexts/QuizProvider.jsx";
import { v4 as uuid } from "uuid";

const CreateQuiz = () => {
    const { addQuiz } = useQuiz();
    const [title, setTitle] = useState("");
    const [questions, setQuestions] = useState([
    { question: "", options: ["", "", "", ""], answer: "" },
    ]);

    const handleAddQuestion = () => {
    setQuestions([
        ...questions,
        { question: "", options: ["", "", "", ""], answer: "" },
    ]);
    };

    const handleChange = (index, field, value) => {
    const updated = [...questions];
    if (field === "question" || field === "answer") {
        updated[index][field] = value;
    } else {
        updated[index].options[field] = value;
    }
    setQuestions(updated);
    };

    const handleSubmit = () => {
    const quiz = {
        id: uuid(),
        title,
        questions,
        started: false,
    };
    addQuiz(quiz);
    setTitle("");
    setQuestions([{ question: "", options: ["", "", "", ""], answer: "" }]);
    alert("Quiz Created!");
    };

    return (
    <div className="max-w-4xl mx-auto p-6">
        <h2 className="text-2xl font-bold mb-4">Create Quiz</h2>
        <input
        type="text"
        placeholder="Quiz Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full p-2 mb-4 border rounded"
        />

        {questions.map((q, idx) => (
    <div key={idx} className="p-4 mb-4 bg-white border rounded shadow">
            <label className="block mb-2 font-semibold">
            Question {idx + 1}
            </label>
            <input
            type="text"
            placeholder="Enter question"
            value={q.question}
            onChange={(e) => handleChange(idx, "question", e.target.value)}
            className="w-full p-2 mb-2 border rounded"
            />
            <div className="grid grid-cols-2 gap-2 mb-2">
            {q.options.map((opt, i) => (
                <input
                key={i}
                type="text"
                placeholder={`Option ${i + 1}`}
                value={opt}
                onChange={(e) => handleChange(idx, i, e.target.value)}
                className="p-2 border rounded"
                />
            ))}
            </div>
            <input
            type="text"
            placeholder="Correct Answer"
            value={q.answer}
            onChange={(e) => handleChange(idx, "answer", e.target.value)}
            className="w-full p-2 border rounded"
            />
        </div>
        ))}

        <div className="flex gap-4">
        <button
            onClick={handleAddQuestion}
            className="px-4 py-2 bg-blue-600 text-white rounded"
        >
            + Add Question
        </button>
        <button
            onClick={handleSubmit}
            className="px-4 py-2 bg-green-600 text-white rounded"
        >
            Save Quiz
        </button>
        </div>
    </div>
    );
};

export default CreateQuiz;
