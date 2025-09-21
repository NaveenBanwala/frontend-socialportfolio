import React, { useEffect, useState } from "react";
import api from "../Api/api";
import { useAuth } from "../Api/AuthContext";



function FriendActionButton({ targetUserId }) {
const { user: currentUser } = useAuth();
  const [status, setStatus] = useState(null); // null | "PENDING" | "ACCEPTED"

    useEffect(() => {
    const fetchFriendStatus = async () => {
        if (!currentUser || !targetUserId || currentUser.id === targetUserId) return;

        try {
        const res = await api.get(`/users/${targetUserId}/friend-request/status`);
        setStatus(res.data?.status || null);
        } catch (err) {
        console.warn("Error fetching friend status", err);
        setStatus(null);
        }
    };

    fetchFriendStatus();
    }, [currentUser, targetUserId]);

    const handleSendRequest = async () => {
    try {
        await api.post(`/users/${targetUserId}/friend-request`);
        setStatus("PENDING");
    } catch (err) {
        console.warn("Send request failed", err);
    }
    };

    const handleCancelRequest = async () => {
    try {
        await api.delete(`/users/${targetUserId}/cancel-friend-request`);
        setStatus(null);
    } catch (err) {
        console.warn("Cancel request failed", err);
    }
    };

    const handleUnfriend = async () => {
    try {
        await api.delete(`/users/${targetUserId}/unfollow`);
        setStatus(null);
    } catch (err) {
        console.warn("Unfriend failed", err);
    }
    };

    if (!currentUser || currentUser.id === targetUserId) return null;

    return (
    <>
        {status === null && (
        <button
            onClick={handleSendRequest}
            className="px-3 py-1 text-sm rounded-full bg-blue-500 text-white hover:bg-blue-600"
        >
            Add Friend
        </button>
        )}

        {status === "PENDING" && (
        <button
            onClick={handleCancelRequest}
            className="px-3 py-1 text-sm rounded-full bg-yellow-500 text-white hover:bg-yellow-600"
        >
            Cancel Request
        </button>
        )}

        {status === "ACCEPTED" && (
        <button
            onClick={handleUnfriend}
            className="px-3 py-1 text-sm rounded-full bg-red-500 text-white hover:bg-red-600"
        >
            Unfriend
        </button>
        )}
    </>
    );
}

export default FriendActionButton;
