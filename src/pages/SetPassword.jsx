// import { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import api from '../Api/api';
// import { useAuth } from '../Api/AuthContext';

// const SetPassword = () => {
//   const [password, setPassword] = useState('');
//   const [error, setError] = useState('');
//   const navigate = useNavigate();
//   const { login } = useAuth();

//   const email = localStorage.getItem('googleSignupEmail');
//   const username = localStorage.getItem('googleSignupUsername');

//   const handleSetPassword = async () => {
//     if (!password || !email || !username) {
//       setError('Missing user data. Try registering again.');
//       return;
//     }

//     try {
//       const response = await api.post('/auth/google-register', {
//         email,
//         username,
//         password
//       });

//       const { token } = response.data;

//       if (token && token.split('.').length === 3) {
//         localStorage.removeItem('googleSignupEmail');
//         localStorage.removeItem('googleSignupUsername');
//         login(token); // Save token and decode user
//         navigate('/dashboard');
//       } else {
//         setError("Invalid token received. Try again.");
//       }
//     } catch (err) {
//       console.error(err);
//       setError('Failed to set password. Try again.');
//     }
//   };

//   return (
//     <div className="flex justify-center items-center min-h-screen">
//       <div className="translucent-bg p-8 rounded w-full max-w-md">
//         <h2 className="text-2xl font-bold mb-4 text-center text-[#32a86d]">Set Your Password</h2>
//         {error && <p className="text-red-500 mb-4 text-center">{error}</p>}
//         <input
//           type="password"
//           placeholder="Enter password"
//           className="w-full px-4 py-2 border rounded mb-4 bg-transparent"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//         />
//         <button
//           className="w-full bg-[#32a86d] text-white py-2 rounded hover:bg-[#2c915d] transition"
//           onClick={handleSetPassword}
//         >
//           Set Password
//         </button>
//       </div>
//     </div>
//   );
// };

// export default SetPassword;

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../Api/api';
import { useAuth } from '../Api/AuthContext';

const SetPassword = () => {
  const [password, setPassword] = useState('');
  const [suggestedPassword, setSuggestedPassword] = useState('');
  const [error, setError] = useState('');
  const [strength, setStrength] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  const email = localStorage.getItem('googleSignupEmail') || '';
  const username = localStorage.getItem('googleSignupUsername') || '';

  useEffect(() => {
    generateSuggestedPassword();
  }, []);

  // 🔐 Suggest a strong password
  const generateSuggestedPassword = () => {
    const base = username?.split('@')[0] || 'user';
    const random = Math.random().toString(36).slice(-4);
    const symbols = '!@#$%&*';
    const special = symbols[Math.floor(Math.random() * symbols.length)];
    const suggestion = `${base}_${random}${special}`;
    setSuggestedPassword(suggestion);
  };

  // 💪 Strength checker
  const checkStrength = (pwd) => {
    let score = 0;
    if (pwd.length >= 6) score++;
    if (/[A-Z]/.test(pwd)) score++;
    if (/[0-9]/.test(pwd)) score++;
    if (/[^A-Za-z0-9]/.test(pwd)) score++;

    if (score <= 1) return 'weak';
    else if (score === 2 || score === 3) return 'medium';
    else return 'strong';
  };

  const handlePasswordChange = (e) => {
    const pwd = e.target.value;
    setPassword(pwd);
    setStrength(checkStrength(pwd));
  };

  const handleUseSuggested = () => {
    setPassword(suggestedPassword);
    setStrength(checkStrength(suggestedPassword));
  };

  const handleSetPassword = async () => {
    if (!password || !email || !username) {
      setError('Missing user data. Try registering again.');
      return;
    }

    try {
      const response = await api.post('/auth/google-register', {
        email,
        username,
        password
      });

      const { token } = response.data;

      if (token && token.split('.').length === 3) {
        localStorage.removeItem('googleSignupEmail');
        localStorage.removeItem('googleSignupUsername');
        login(token); // Save token and decode user
        navigate('/dashboard');
      } else {
        setError("Invalid token received. Try again.");
      }
    } catch (err) {
      console.error(err);
      setError('Failed to set password. Try again.');
    }
  };

  // 💡 Inner line styling
  const strengthColor = {
    weak: 'bg-red-500 w-1/3',
    medium: 'bg-green-500 w-2/3',
    strong: 'bg-purple-600 w-full',
  }[strength];

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 px-4">
      <div className="bg-white shadow-xl p-8 rounded-2xl w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center text-[#32a86d]">Set Your Password</h2>

        {error && <p className="text-red-500 mb-4 text-center">{error}</p>}

        <div className="mb-4">
          <input
            type="password"
            placeholder="Enter password"
            className="w-full px-4 py-2 border rounded bg-white focus:outline-none focus:ring-2 focus:ring-[#32a86d]"
            value={password}
            onChange={handlePasswordChange}
          />
          {/* Strength Bar */}
          <div className="h-1 mt-1 bg-gray-300 rounded">
            <div className={`h-1 rounded transition-all duration-300 ${strengthColor}`}></div>
          </div>
        </div>

        {suggestedPassword && (
          <div className="mb-6">
            <p className="text-sm text-gray-600 mb-1">Suggested strong password:</p>
            <div className="flex items-center justify-between bg-gray-100 px-3 py-2 rounded">
              <span className="text-sm text-gray-800">{suggestedPassword}</span>
              <button
                onClick={handleUseSuggested}
                className="ml-3 text-sm text-[#32a86d] font-medium hover:underline"
              >
                Use
              </button>
            </div>
          </div>
        )}

        <button
          className="w-full bg-[#32a86d] text-white py-2 rounded hover:bg-[#2c915d] transition text-lg font-semibold"
          onClick={handleSetPassword}
        >
          Set Password
        </button>
      </div>
    </div>
  );
};

export default SetPassword;
