import  { createContext, useContext, useState, useEffect } from 'react';
import api from './api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem('token'));
  const [user, setUser] = useState(null); // Store user info

  useEffect(() => {
    // Listen for storage changes (other tabs)
    const handleStorage = () => setToken(localStorage.getItem('token'));
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  useEffect(() => {
    // Fetch user profile if token changes
    const fetchUser = async () => {
      if (token) {
        try {
          // Assume /users/me returns user info including roles
          const res = await api.get('/users/me');
          // Normalize profilePic/profilePicUrl
          let userData = res.data;
          if (!userData.profilePicUrl && userData.profilePic) {
            userData.profilePicUrl = userData.profilePic;
          }
          setUser(userData);
        } catch {
          setUser(null);
        }
      } else {
        setUser(null);
      }
    };
    fetchUser();
  }, [token]);

  const login = (newToken) => {
    localStorage.setItem('token', newToken);
    setToken(newToken);
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
  };

  const isAuthenticated = !!token;
  // Check if user has admin role (roles is now a list of strings)
  const isAdmin = user && (user.roles?.includes('ROLE_ADMIN') || user.roles?.some?.(r => r.name === 'ROLE_ADMIN'));

  return (
    <AuthContext.Provider value={{ token, isAuthenticated, login, logout, user, isAdmin }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext); 


// import { createContext, useContext, useState, useEffect } from 'react';
// import * as jwt_decode from 'jwt-decode';
// import api from './api';

// const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [token, setToken] = useState(() => localStorage.getItem('token'));
//   const [user, setUser] = useState(null);

//   useEffect(() => {
//     const handleStorage = () => setToken(localStorage.getItem('token'));
//     window.addEventListener('storage', handleStorage);
//     return () => window.removeEventListener('storage', handleStorage);
//   }, []);

//   useEffect(() => {
//     const fetchUser = async () => {
//       if (token && token.split('.').length === 3) {
//         try {
//           const decoded = jwt_decode(token);
//           setUser(decoded);

//           const res = await api.get('/users/me');
//           const userData = res.data;

//           if (!userData.profilePicUrl && userData.profilePic) {
//             userData.profilePicUrl = userData.profilePic;
//           }

//           setUser(userData);
//         } catch (error) {
//           console.error("Error fetching user", error);
//           setUser(null);
//         }
//       } else {
//         setUser(null);
//       }
//     };
//     fetchUser();
//   }, [token]);

//   const login = (newToken) => {
//     if (newToken && newToken.split('.').length === 3) {
//       localStorage.setItem('token', newToken);
//       setToken(newToken);
//       try {
//         const decoded = jwt_decode(newToken);
//         setUser(decoded);
//       } catch (e) {
//         console.error("Invalid JWT token");
//         setUser(null);
//       }
//     }
//   };

//   const logout = () => {
//     localStorage.removeItem('token');
//     setToken(null);
//     setUser(null);
//   };

//   const isAuthenticated = !!token;
//   const isAdmin =
//     user &&
//     (user.roles?.includes('ROLE_ADMIN') || user.roles?.some?.((r) => r.name === 'ROLE_ADMIN'));

//   return (
//     <AuthContext.Provider value={{ token, isAuthenticated, login, logout, user, isAdmin }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export const useAuth = () => useContext(AuthContext);
