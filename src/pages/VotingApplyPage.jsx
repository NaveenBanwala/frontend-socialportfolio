import { useState, useEffect } from 'react';
import { useAuth } from "../Api/AuthContext";
import api, { applyVotingContest, getVotingContestStatus } from "../Api/api";
import VotingChart from "../Contests/VotingChart.jsx";


export default function VotingApplyPage() {
  const { user } = useAuth();

  const [applied, setApplied] = useState(false);
  const [hasApplied, setHasApplied] = useState(false);
  const [votingStatus, setVotingStatus] = useState(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [votingStartTime, setVotingStartTime] = useState(null);
  const [countdown, setCountdown] = useState("");
  const [contenders, setContenders] = useState([]);
  const [voteCounts, setVoteCounts] = useState([]);

  useEffect(() => {
    let timer;
    if (votingStartTime) {
      const updateCountdown = () => {
        const now = new Date();
        const start = new Date(votingStartTime);
        const diff = start - now;
        if (diff > 0) {
          const days = Math.floor(diff / (1000 * 60 * 60 * 24));
          const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
          const minutes = Math.floor((diff / (1000 * 60)) % 60);
          const seconds = Math.floor((diff / 1000) % 60);
          setCountdown(`${days}d ${hours}h ${minutes}m ${seconds}s`);
        } else {
          setCountdown("Voting has started!");
        }
      };
      updateCountdown();
      timer = setInterval(updateCountdown, 1000);
    }
    return () => clearInterval(timer);
  }, [votingStartTime]);



  useEffect(() => {
    const fetchStatus = async () => {
      try {
        const res = await getVotingContestStatus();
        setVotingStatus(res.data);
        if (res.data?.votingStartTime) {
          setVotingStartTime(res.data.votingStartTime);
        }
      } catch (err) {
        console.error("Error fetching contest status:", err);
      }
    };
    if (user?.id) fetchStatus();
  }, [user]);

  useEffect(() => {
    const checkStatus = async () => {
      try {
        const res = await api.get(`/statusOfApply?userId=${user?.id}`);
        const status = res.data;
        if (status === "ACCEPTED" || status === "PENDING") {
          setApplied(true);
          setHasApplied(true);
        }
      } catch (error) {
        console.error("Failed to fetch apply status:", error);
      }
    };
    if (user?.id) checkStatus();
  }, [user]);


  //Get Voting contendors
  useEffect(() => {
    const fetchContenders = async () => {
      try {
        const res = await api.get("/voting-contestants");
        setContenders(Array.isArray(res.data) ? res.data : []);
      } catch (e) {
        console.log("Failed to load contenders:", e);
      }
    };

    if (countdown === "Voting has started!") {
      fetchContenders();
    }
  }, [countdown]);



  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const imageUrl = user?.profilePicUrl || "";
      await applyVotingContest(user.id, email, imageUrl);
      setApplied(true);
      setHasApplied(true);

      const res = await getVotingContestStatus();
      setVotingStartTime(res.data.votingStartTime);
    } catch (err) {
      console.error("Error submitting application:", err);
    }
  };


  //Handle vote 
  const handleVote = async (contestantId) => {
    try {
      const res = await api.post(`/vote/${contestantId}?voterId=${user.id}`);
      alert(res.data.message || "Vote submitted!");
    } catch (err) {
      alert("Failed to vote: " + err.response?.data?.message || err.message);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row py-5 px-2">
      <div className="w-full md:w-2/3 max-w-6xl translucent-bg rounded-2xl shadow-2xl p-6">
        {countdown !== "Voting has started!" ? (
          <div className="flex flex-col items-center">
            <h2 className="text-2xl font-bold text-[#32a86d] mb-6 text-center">
              Apply for Voting Contest
            </h2>
            {hasApplied ? (
              <div className="text-green-600 text-center text-lg font-semibold">
                You have already applied!
                <div className="mt-4 text-gray-700 font-normal">
                  Voting starts at: <b>{new Date(votingStatus?.votingStartTime).toLocaleString()}</b>
                </div>
                <div className="mt-2 text-blue-700 font-bold text-xl">
                  {countdown}
                </div>
                <div className="mt-4 text-gray-800 text-base font-bold">
                  Total contenders: {votingStatus?.totalApplications ?? '...'}
                </div>
              </div>
            ) : (
              <form className="flex flex-col gap-4 w-full max-w-md" onSubmit={handleSubmit}>
                <label className="font-semibold">Name</label>
                <input type="text" value={name} onChange={e => setName(e.target.value)} required className="border rounded px-3 py-2" />
                <label className="font-semibold">Email</label>
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} required className="border rounded px-3 py-2" />
                <label className="font-semibold">Image (Optional)</label>
                <input type="file" accept="image/*" className="border rounded px-3 py-2" onChange={e => {
                  const file = e.target.files[0];
                  if (file) setImageFile(file);
                }} />
                <button type="submit" className="mt-4 bg-[#32a86d] text-white px-6 py-2 rounded-full font-bold text-base shadow hover:bg-[#2c915d] transition">
                  Submit Application
                </button>
              </form>
            )}
          </div>
        ) : (
          <div>
            <h2 className="text-2xl font-bold text-center mb-4 text-[#32a86d]">Vote for Your Favorite Contestant</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {contenders.map((c) => (
                <div key={c.applicationId} className="p-4 border rounded shadow flex flex-col items-center gap-2">
                  <img 
                    src={`http://localhost:8080${c.profilePicUrl}` || "https://via.placeholder.com/150"}
                    alt="Profile"
                    className="w-24 h-24 rounded-full object-cover"
                  />
                  <p className="text-lg font-semibold">{c.username}</p>
                  <p className="text-sm text-gray-600">{c.email}</p>
                  <button
                    className="bg-[#32a86d] text-white px-4 py-1 rounded mt-2 hover:bg-[#28885a]"
                    onClick={() => handleVote(c.applicationId)}
                  >
                    Vote Now
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>


{/* Right Phase */}
     <div className="md:w-1/3 p-6 bg-[#f6fff0] border-l border-[#d2f5c4]">
  <h3 className="text-xl font-bold text-[#32a86d] mb-2">Contest Details</h3>
  <ul className="list-disc pl-6 mb-4 text-gray-700">
    <li>Submit your application to participate in the contest.</li>
    <li>Voting will remain open for 2 days after the application period ends.</li>
    <li>The top 3 contestants will be featured on the dashboard.</li>
    <li>Live voting trends will be displayed without contestant names during voting. After the voting ends, the winners will be revealed automatically.</li>
    <li>Winners will be announced here and showcased on the public dashboard until the next contest begins.</li>
    <li>Only verified applications will be accepted. Ensure that your application details match your profile information.</li>
    <li>You can upload a profile image to be shown during the voting trend.</li>
  </ul>


<div>
  <VotingChart/>
</div>

      </div>
    </div>
  );
}



