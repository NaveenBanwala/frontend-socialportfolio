
import React, { useState, useEffect } from "react";
import api from "../Api/api.jsx";
import { useAuth } from "../Api/AuthContext";

import CreateQuiz from "./CreateQuiz.jsx";
import QuizList from "./QuizList.jsx";

export default function AdminCreateContest() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("voting");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [startTimeError, setStartTimeError] = useState("");
  const [endTimeError, setEndTimeError] = useState("");
  const [listContest, setListContest] = useState(false);
  const [contests, setContests] = useState([]);

  // fetch existing contests
  const fetchExistingContests = async () => {
    try {
      const res = await api.get("/voting-contest/get-all-contests");
      // res.data can be array or object, normalize
      const arr = Array.isArray(res.data) ? res.data : [res.data];
      setContests(arr);
    } catch (err) {
      console.error("Error fetching contests:", err);
      setMessage("Failed to fetch existing contests.");
    }
  };

  // remove a single contest by id
  const removeContest = async (contestId) => {
    try {
      await api.delete(`/voting-contest/remove-contest/${contestId}`);
      setMessage("Contest removed successfully!");
      fetchExistingContests();
    } catch (err) {
      console.error("Error removing contest:", err);
      setMessage("Error removing contest: " + err.message);
    }
  };

  // Validate datetime-local value
  const isValidDateTime = (val) =>
    /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(val);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setStartTimeError("");
    setEndTimeError("");

    if (!isValidDateTime(startTime)) {
      setStartTimeError("Please enter a valid date and time.");
      setLoading(false);
      return;
    }
    if (!isValidDateTime(endTime)) {
      setEndTimeError("Please enter a valid date and time.");
      setLoading(false);
      return;
    }

    const startDate = new Date(startTime);
    const endDate = new Date(endTime);
    if (isNaN(startDate) || isNaN(endDate)) {
      setStartTimeError("Invalid date/time format.");
      setLoading(false);
      return;
    }
    if (endDate <= startDate) {
      setEndTimeError("End time must be after start time.");
      setLoading(false);
      return;
    }

    try {
      await api.post("/voting-contest/create-contest", {
        title,
        description,
        startTime,
        endTime,
      });
      setMessage("Contest created successfully!");
      setTitle("");
      setDescription("");
      setStartTime("");
      setEndTime("");
      if (listContest) fetchExistingContests();
    } catch (err) {
      setMessage(
        "Error creating contest: " + (err.response?.data?.error || err.message)
      );
    } finally {
      setLoading(false);
    }
  };

  // only allow ADMIN
  if (!user || !(user.role === "ADMIN" || user.roles?.includes("ROLE_ADMIN"))) {
    return null;
  }

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded shadow mt-8">
      <div className="flex mb-6 border-b">
        <button
          className={`px-6 py-2 font-semibold border-b-2 transition-colors ${
            activeTab === "voting" ? "border-blue-600 text-blue-600" : "border-transparent text-gray-600"
          }`}
          onClick={() => setActiveTab("voting")}
        >
          Voting Contest
        </button>
        <button
          className={`px-6 py-2 font-semibold border-b-2 transition-colors ${
            activeTab === "quiz" ? "border-blue-600 text-blue-600" : "border-transparent text-gray-600"
          }`}
          onClick={() => setActiveTab("quiz")}
        >
          Quiz Contest
        </button>
      </div>

      {activeTab === "voting" && (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block font-medium">Title</label>
            <input
              className="w-full border p-2 rounded"
              value={title}
              onChange={e => setTitle(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block font-medium">Description</label>
            <input
              className="w-full border p-2 rounded"
              value={description}
              onChange={e => setDescription(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block font-medium">Start Time</label>
            <input
              type="datetime-local"
              className={`w-full border p-2 rounded ${startTimeError ? 'border-red-500' : ''}`}
              value={startTime}
              onChange={e => {
                let val = e.target.value;
                if (val && val.length === 10) val += 'T00:00';
                setStartTime(val);
                if (val.length >= 16) setStartTimeError("");
              }}
            />
            {startTimeError && <div className="text-red-600 text-sm mt-1">{startTimeError}</div>}
          </div>
          <div>
            <label className="block font-medium">End Time</label>
            <input
              type="datetime-local"
              className={`w-full border p-2 rounded ${endTimeError ? 'border-red-500' : ''}`}
              value={endTime}
              onChange={e => {
                let val = e.target.value;
                if (val && val.length === 10) val += 'T00:00';
                setEndTime(val);
                if (val.length >= 16) setEndTimeError("");
              }}
            />
            {endTimeError && <div className="text-red-600 text-sm mt-1">{endTimeError}</div>}
          </div>
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50"
            disabled={loading}
          >
            {loading ? "Creating..." : "Create Contest"}
          </button>
        </form>
      )}

      {activeTab === "quiz" && (
        <>
          <CreateQuiz />
          <QuizList />
        </>
      )}

      <div className="mt-6 text-center">
        <button
          className="bg-green-600 text-white px-4 py-2 rounded"
          onClick={() => {
            setListContest(prev => !prev);
            if (!listContest) fetchExistingContests();
          }}
        >
          {listContest ? "Hide Contests" : "Show Existing Contests"}
        </button>
      </div>

      {message && <div className="mt-4 text-center text-lg">{message}</div>}

      {listContest && (
        <div className="mt-8 p-2 bg-gray-50 rounded shadow">
          <h3 className="font-bold text-center">Existing Contests</h3>
          <ul className="mt-2 space-y-4">
            {contests.map(contest => (
              <li key={contest.id} className="p-4 bg-white rounded shadow hover:shadow-lg">
                <h4 className="text-lg font-semibold">{contest.title}</h4>
                <p className="text-gray-600">{contest.description}</p>
                <p className="text-sm text-gray-500">
                  Start: {new Date(contest.startTime).toLocaleString()}
                </p>
                <p className="text-sm text-gray-500">
                  End: {new Date(contest.endTime).toLocaleString()}
                </p>
                <button
                  className="bg-red-500 text-white px-3 py-1 mt-2 rounded"
                  onClick={() => removeContest(contest.id)}
                >
                  End this Contest
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}