import  { useEffect, useState } from "react";
import api from "../Api/api"; 


function Test({user}) {

    // const {user} = useAuth(); 
    const [applied, setApplied] = useState(false);

    const statusOfApplied = async () => {
    try {
        // const userId = user?.id;
        const res = await api.get(`/statusOfApply?userId=${user}`);
        console.log("Status:", res.data);

        if (res.data === "ACCEPTED" || res.data === "PENDING") {
        setApplied(true);
        } else {
        setApplied(false);
        }
    } catch (error) {
        console.error("Error fetching application status:", error);
      setApplied(false); // fallback
    }
    };

    useEffect(() => {
    if (!user || !user.id) return;
    statusOfApplied();
  }, [user]);

  return (
    <div>
      <button className="p-3 bg-red-200" onClick={statusOfApplied}>
        Check Status
      </button>
      <p className="mt-2">
        Applied Status: <strong>{applied ? "Yes" : "No"}</strong>
      </p>
    </div>
  );
}

export default Test;
