import FriendActionButton from "./FriendActionButton";

function FriendCard({ user, onRemove }) {
    if (!user) return null;

    

  // 👇 Default profile image component
    const DefaultProfileImage = ({ usernameOrEmail, size = "w-12 h-12" }) => (
    <div className={`${size} rounded-full bg-[#32a86d] flex items-center justify-center text-white font-bold text-lg`}>
        {usernameOrEmail ? usernameOrEmail.charAt(0).toUpperCase() : 'U'}
    </div>
    );

  // 👇 Handle full image URL generation
    const getImageUrl = (imagePath) => {
    if (!imagePath) return null;
    if (imagePath.startsWith('http')) return imagePath;
    if (imagePath.startsWith('/images/')) {
        return `http://localhost:8080/api/files${imagePath.substring(7)}`;
    }
    return `http://localhost:8080${imagePath}`;
    };

  // 👇 Destructure and set fallback display values
    const profileImage = user.profilePicUrl;
    const displayName = user?.username;
    const displaySkills = user?.skills|| "N/A";

    return (
    <div className="flex items-center justify-between bg-white rounded-xl shadow p-4 w-full max-w-md hover:shadow-md transition">
        
      {/* Left: Image and Info */}
        <div className="flex items-center gap-4">
        {profileImage ? (
            <img
            src={getImageUrl(profileImage)}
            alt={displayName}
            className="w-12 h-12 rounded-full object-cover border-2 border-[#32a86d]"
            />
        ) : (
            <DefaultProfileImage usernameOrEmail={user.username || user.email || user.name} />
        )}

        <div className="flex flex-col">
            <p className="text-sm font-semibold">{displayName}</p>
            <p className="text-xs text-gray-500">{displaySkills}</p>
        </div>
        </div>

      {/* Right: Actions */}
        <div className="flex items-center gap-2">
        <FriendActionButton targetUserId={user.id} />
        <button
            onClick={() => onRemove?.(user.id)}
            className="text-gray-400 hover:text-red-500 text-xl font-bold"
            title="Remove"
        >
            ✕
        </button>
        </div>
    </div>
    );
}

export default FriendCard;
