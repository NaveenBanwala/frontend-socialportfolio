import FriendCard from "./FriendCard";
import { useState, useEffect } from "react";
import api from "../Api/api";
import {useAuth} from "../Api/AuthContext.jsx";

function SuggestedFriends() {
  const [friendSuggestion, setFriendSuggestion] = useState([]);
  const [visibleCount, setVisibleCount] = useState(6); 

  const {user} = useAuth();

  useEffect(() => {
    const fetchSuggestions = async () => {
      try {
        const userId = user?.id; // from context or props
        console.log("UserId for Suggestions" + userId);

        const res = await api.get(`/friends-of-friends?userId=${userId}`);
        // console.log(res.data);

        setFriendSuggestion(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.warn("Error fetching suggestions", err);
      }
    };
    fetchSuggestions();
  }, []);

  const handleRemoveSuggestion = (id) => {
    setFriendSuggestion((prev) => prev.filter((user) => user.id !== id));
  };

  const handleShowMore = () => {
    setVisibleCount((prev) => prev + 6);
  };

  return (
    <div className="space-y-3">
      <div className="overflow-x-auto">
        <div className="flex space-x-4">
          {friendSuggestion.slice(0, visibleCount).map((user) => (
            <FriendCard key={user.id} user={user} onRemove={handleRemoveSuggestion} />
          ))}
        </div>
      </div>

      {visibleCount < friendSuggestion.length && (
        <div className="flex justify-center mt-2">
          <button
            onClick={handleShowMore}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
          >
            Show More
          </button>
        </div>
      )}
    </div>
  );
}

export default SuggestedFriends;
