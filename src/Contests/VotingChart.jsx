import React, { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Tooltip, Legend } from "chart.js";
import api from "../Api/api"; // your axios instance

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

const VoteChart = () => {
  const [voteData, setVoteData] = useState([]);

  useEffect(() => {
    const fetchVotes = async () => {
      const res = await api.get("/vote-counts");
      setVoteData(res.data);
    };

    fetchVotes();
    const interval = setInterval(fetchVotes, 5000); // update every 5 sec
    return () => clearInterval(interval);
  }, []);

  const data = {
    labels: voteData.map((v) => v.username),
    datasets: [
      {
        label: "Total Votes",
        data: voteData.map((v) => v.voteCount),
        backgroundColor: "#4ade80", // green-400
        borderRadius: 8,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: { enabled: true },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: { stepSize: 1 },
      },
    },
  };

  return (
    <div className="max-w-4xl mx-auto p-4 bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-4 text-center">Live Vote Count</h2>
      <Bar data={data} options={options} />
    </div>
  );
};

export default VoteChart;
