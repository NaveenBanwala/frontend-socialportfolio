// import axios from 'axios';
// // Import the api instance

// const api = axios.create({
//     baseURL: 'http://localhost:8080/api', 
//     headers: {
//     'Content-Type': 'application/json',
//     },
// });

// api.interceptors.request.use(
//     (config) => {
//     const token = localStorage.getItem('token');
//     if (token) {
//         config.headers['Authorization'] = `Bearer ${token}`;
//     }
//     return config;
//     },
//     (error) => Promise.reject(error)
// );
// //Handle 401 errors
// api.interceptors.response.use(
//     (response) => response,
//     (error) => {
//     if (error.response?.status === 401) {
//         console.warn('Unauthorized. Redirecting to login...');
//       // You can force logout or redirect if needed
//       // localStorage.removeItem('token');
//     }
//     return Promise.reject(error);
//     }
// );

// export const getVotingContestTop = () => api.get('/voting-contest/top');
// export const getVotingContestStatus = () => api.get('/voting-contest/status');
// export const applyVotingContest = (userId, email, imageUrl) =>
//     api.post('/voting-contest/apply', null, { params: { userId, email, imageUrl } });
// export const voteForContestant = (voterId, applicationId) => api.post('/voting-contest/vote', null, { params: { voterId, applicationId } });
// export const getVotingTrend = () => api.get('/voting-contest/applications');

// export default api;


import axios from 'axios';

const api = axios.create({
  // baseURL: 'http://localhost:8080/api',
  baseURL: process.env.REACT_APP_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// List of routes that don't require Authorization header
const noAuthRoutes = ['/auth/login', '/auth/register', '/auth/google-register', '/auth/google'];


api.interceptors.request.use(
  (config) => {
    // Skip token if the URL ends with a no-auth route
    const requiresAuth = !noAuthRoutes.some((route) =>
      config.url.endsWith(route)
    );

    if (requiresAuth) {
      const token = localStorage.getItem('token');
      if (token) {
        config.headers['Authorization'] = `Bearer ${token}`;
      }
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Optional 401 response handler
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.warn('Unauthorized. Redirecting to login...');
      // Optionally handle redirect
    }
    return Promise.reject(error);
  }
);

// All other API exports
export const getVotingContestTop = () => api.get('/voting-contest/top');
export const getVotingContestStatus = () => api.get('/voting-contest/status');
export const applyVotingContest = (userId, email, imageUrl) =>
  api.post('/voting-contest/apply', null, { params: { userId, email, imageUrl } });
export const voteForContestant = (voterId, applicationId) =>
  api.post('/voting-contest/vote', null, { params: { voterId, applicationId } });
export const getVotingTrend = () => api.get('/voting-contest/applications');

export default api;
