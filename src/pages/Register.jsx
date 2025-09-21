
import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import api from '../Api/api';
import { signInWithGoogle } from '../Firebase/Firebase';
import { useAuth } from '../Api/AuthContext';

const Register = () => {
  const [formData, setFormData] = useState({ username: '', email: '', password: '', otp: '' });
  const [error, setError] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpConfirmed, setOtpConfirmed] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState('weak');
  const [suggestedPassword, setSuggestedPassword] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  useEffect(() => {
    setFormData({ username: '', email: '', password: '', otp: '' });
    setError('');
    setOtpSent(false);
    setOtpConfirmed(false);
    setPasswordStrength('weak');
    setSuggestedPassword('');
  }, [location]);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));

    if (e.target.name === 'password') {
      const val = e.target.value;
      if (val.length >= 12) setPasswordStrength('strong');
      else if (val.length >= 8) setPasswordStrength('medium');
      else setPasswordStrength('weak');
    }
  };

  const handleSuggestPassword = () => {
    if (!formData.username || !formData.email) return;
    const specials = '!@#$%^&*()_+{}:<>?';
    const mix = (formData.username + formData.email + Math.random().toString(36).slice(-4) + specials[Math.floor(Math.random() * specials.length)]).split('').sort(() => Math.random() - 0.5).join('');
    setSuggestedPassword(mix.slice(0, 14));
    setFormData(prev => ({ ...prev, password: mix.slice(0, 14) }));
    setPasswordStrength('strong');
  };

  const handleSendOtp = async () => {
    try {
      const res = await api.post(`/send?email=${formData.email}`);
      console.log(res);
      setOtpSent(true);
    } catch (err) {
      setError('Failed to send OTP. Please try again.');
    }
  };

  const handleConfirmOtp = async () => {
    try {
      const res = await api.post(`/verify`, {email : formData.email,
        otp: formData.otp });
      if (res.data === 'VERIFIED') {
        setOtpConfirmed(true);
      } else {
        setError('Invalid OTP');
      }
    } catch (err) {
      setError('Failed to verify OTP.');
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!otpConfirmed) return;
    try {
      await api.post('/auth/register', formData);
      navigate('/login');
    } catch (err) {
      if (err.response?.data === 'Email already exists') {
        setError('This email is already registered.');
      } else {
        setError('Registration failed. Please try again.');
      }
    }
  };

  const handleGoogleSignup = async () => {
    try {
      const result = await signInWithGoogle();
      const user = result.user;
      const idToken = await user.getIdToken();

      const response = await api.post('/auth/google', {
        token: idToken,
        email: user.email,
        username: user.displayName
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
      }
    } catch (err) {
      setError('Google sign-up failed. Please try again.');
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="translucent-bg p-8 rounded w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center text-[#32a86d]">Register</h2>

        {error && <p className="text-red-500 mb-4 text-center">{error}</p>}

        <form onSubmit={handleRegister} className="space-y-4">
          <div className="mt-3">
            <input type="text" name="username" placeholder="Username" className="w-full px-4 py-2 border rounded focus:outline-none bg-transparent" value={formData.username} onChange={handleChange} required />
          </div>

          <div className="mt-3">
            <input type="email" name="email" placeholder="Email" className="w-full px-4 py-2 border rounded focus:outline-none bg-transparent" value={formData.email} onChange={handleChange} required />
          </div>

          <div className="relative mt-3">
            <input type="password" name="password" placeholder="Password" className="w-full px-4 py-2 border rounded focus:outline-none bg-transparent pr-20" value={formData.password} onChange={handleChange} required />
            <div className="absolute right-2 top-1/2 transform -translate-y-1/2">
              <button type="button" onClick={handleSuggestPassword} className="text-sm bg-gray-200 px-2 py-1 rounded hover:bg-gray-300">Suggest</button>
            </div>
            {suggestedPassword && <div className="text-xs mt-1 text-green-500">Suggested: {suggestedPassword}</div>}
            <div className="h-1 w-full mt-2 rounded bg-gray-300">
              <div
                className={`h-1 rounded ${
                  passwordStrength === 'weak' ? 'bg-red-500 w-1/3' :
                  passwordStrength === 'medium' ? 'bg-yellow-500 w-2/3' :
                  'bg-purple-500 w-full'
                }`}
              ></div>
            </div>
          </div>

          <div className="mt-3">
            <button type="button" onClick={handleSendOtp} className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition">
              Send OTP
            </button>
          </div>

          {otpSent && (
            <div className="mt-3">
              <input type="text" name="otp" placeholder="Enter OTP" className="w-full px-4 py-2 border rounded focus:outline-none bg-transparent" value={formData.otp} onChange={handleChange} />
              <button type="button" onClick={handleConfirmOtp} className="mt-2 w-full bg-green-500 text-white py-2 rounded hover:bg-green-600 transition">
                Confirm OTP
              </button>
            </div>
          )}

          <div className="mt-3">
            <button type="submit" className={`w-full text-white py-2 rounded font-semibold transition ${otpConfirmed ? 'bg-[#32a86d] hover:bg-[#2c915d]' : 'bg-gray-300 cursor-not-allowed'}`} disabled={!otpConfirmed}>
              Register
            </button>
          </div>
        </form>

        <div className="mt-3 text-center text-green-600 font-bold">OR</div>

        <div className="mt-3">
          <button onClick={handleGoogleSignup} className="w-full border py-2 rounded hover:bg-gray-100 transition">
            Sign up with Google
          </button>
        </div>

        <div className="mt-3 text-center">
          <p>
            Already have an account?{' '}
            <button className="text-[#32a86d] hover:underline" onClick={() => navigate('/login')}>
              Login here
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;

