import { useState, useEffect } from 'react';
import { useNavigate, Navigate, useLocation } from 'react-router-dom';
import api from '../Api/api';
import { useAuth } from '../Api/AuthContext.jsx';
import { signInWithGoogle } from "../Firebase/Firebase.jsx"; // Adjust path if needed

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const location = useLocation();
    const { isAuthenticated, login } = useAuth();

    // 🔁 Redirect if already logged in
    if (isAuthenticated) {
        return <Navigate to="/dashboard" />;

    }

    const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
        const res = await api.post('/auth/login', { email, password });

        // Backend should return { token, user, ... }
        const { token } = res.data;

        if (token) {
            localStorage.setItem('token', token);
            login(token);
            setEmail('');
            setPassword('');
            navigate('/dashboard');
        } else {
            setError('Login failed. No token received.');
        }
    } catch (err) {
        console.error("Login Error: ", err.response);

        // This block extracts error message if available
        if (err.response?.status === 401) {
            const errorMessage = err.response.data?.message || 'Invalid email or password.';
            setError(errorMessage);
        } else {
            setError('Login failed. Please try again later.');
        }
    } finally {
        setLoading(false);
    }
};


    // ✅ Handle Google Login
    const handleGoogleLogin = async () => {
        setLoading(true);
        try {
            const result = await signInWithGoogle();
            const user = result.user;
            const idToken = await user.getIdToken();

            const response = await api.post('/auth/google', {
                token: idToken,
                email: user.email,
                name: user.displayName,
                
            });

            const { status, email, username, token } = response.data;

            if (status === 'EXISTS') {
                localStorage.setItem('token', token);
                login(token);
                navigate('/dashboard');
            } else if (status === 'NEW') {
                localStorage.setItem('googleSignupEmail', email);
                localStorage.setItem('googleSignupUsername', username);
                navigate('/set-password');
            } else {
                setError('Unexpected status from server.');
            }
        } catch (err) {
            console.error(err);
            setError('Google login failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    
    useEffect(() => {
        setEmail('');
        setPassword('');
        setError('');
    }, [location]);

    return (
        <div className="flex justify-center items-center min-h-screen bg-gray-50">
            <div className="bg-white shadow-lg p-8 rounded-lg w-full max-w-md">
                <h2 className="text-2xl font-bold mb-6 text-center text-[#32a86d]">Login</h2>

                {error && (
                    <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
                        {error}
                    </div>
                )}

                {/* ✅ Email/Password Form */}
                <form onSubmit={handleLogin} className="space-y-4" autoComplete="on">
                    <input
                        type="email"
                        placeholder="Email"
                        className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-[#32a86d]"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        disabled={loading}
                        autoComplete="email"
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        className="w-full px-4 py-2 my-2 border rounded focus:outline-none focus:ring-2 focus:ring-[#32a86d]"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        disabled={loading}
                        autoComplete="current-password"
                    />
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-[#32a86d] text-white py-2 rounded font-semibold hover:bg-[#2c915d] transition disabled:opacity-50"
                    >
                        {loading ? 'Logging in...' : 'Login'}
                    </button>
                </form>

                {/* 🔁 Google Sign-In */}
                <div className="mt-4">
                    <button
                        onClick={handleGoogleLogin}
                        className="w-full border py-2 rounded hover:bg-gray-100 transition"
                        disabled={loading}
                    >
                        Sign in with Google
                    </button>
                </div>

                <div className="mt-4 text-center">
                    <p className="text-sm text-gray-600">
                        Don't have an account?{' '}
                        <button
                            onClick={() => navigate('/register')}
                            className="text-[#32a86d] hover:underline"
                        >
                            Register here
                        </button>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;

