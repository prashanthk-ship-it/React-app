import { useState, useEffect, type FormEvent, } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGoogleLogin } from '@react-oauth/google';
import ThemeDropdown from '../components/ThemeDropdown';
import './Login.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is already authenticated
    const isAuth = localStorage.getItem('isAuthenticated');
    if (isAuth === 'true') {
      navigate('/dashboard', { replace: true });
    }
  }, [navigate]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    
    // Simple authentication (in real app, you'd validate against a backend)
    if (email && password) {
      localStorage.setItem('isAuthenticated', 'true');
      localStorage.setItem('userEmail', email);
      localStorage.setItem('userPassword', password);
      navigate('/dashboard', { replace: true });
    }
  };

  const handleGoogleLogin = useGoogleLogin({
    onSuccess: async (credentialResponse) => {
      console.log('Google login success:', credentialResponse);
      
      try {
        // Fetch user info from Google using the access token
        const response = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
          headers: {
            Authorization: `Bearer ${credentialResponse.access_token}`,
          },
        });
        
        const userInfo = await response.json();
        console.log('User Info:', userInfo);
        
        // Extract user details
        const email = userInfo.email || 'google-user@gmail.com';
        const firstName = userInfo.given_name || '';
        const lastName = userInfo.family_name || '';
        const fullName = userInfo.name || `${firstName} ${lastName}`.trim();
        const picture = userInfo.picture || '';
        
        // Store in localStorage
        localStorage.setItem('isAuthenticated', 'true');
        localStorage.setItem('userEmail', email);
        localStorage.setItem('userFirstName', firstName);
        localStorage.setItem('userLastName', lastName);
        localStorage.setItem('userFullName', fullName);
        localStorage.setItem('userPicture', picture);
        localStorage.setItem('loginMethod', 'google');
        
        navigate('/dashboard', { replace: true });
      } catch (error) {
        console.error('Error fetching user info:', error);
        alert('Failed to get user information. Please try again.');
      }
    },
    onError: () => {
      console.log('Google login failed');
      alert('Google login failed. Please try again.');
    },
  });

  return (
    <div className="login-container">
      <div className="login-header">
        <div className="login-brand">
          <div className="brand-icon">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2L2 7l10 5 10-5-10-5z"/>
              <path d="M2 17l10 5 10-5"/>
              <path d="M2 12l10 5 10-5"/>
            </svg>
          </div>
          <span className="brand-name">MyApp</span>
        </div>
        <ThemeDropdown />
      </div>
      
      <div className="login-content">
        <div className="login-card">
          <div className="card-header">
            <h1>Welcome Back</h1>
            <p className="login-subtitle">Sign in to your account to continue</p>
          </div>
        
          <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>
          
          <button type="submit" className="login-button">
            <span>Sign In</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"/>
              <polyline points="12 5 19 12 12 19"/>
            </svg>
          </button>
        </form>
        
        <div className="login-divider">
          <span>OR</span>
        </div>

        <button onClick={() => handleGoogleLogin()} className="google-login-button">
          <svg width="20" height="20" viewBox="0 0 48 48">
            <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
            <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
            <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
            <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
            <path fill="none" d="M0 0h48v48H0z"/>
          </svg>
          <span>Continue with Google</span>
        </button>
        
        <div className="login-footer">
          <p>Don't have an account? <a href="#">Sign up</a></p>
          <p className="demo-note">Demo: Use any email and password</p>
        </div>
      </div>
    </div>
  </div>
  );
};

export default Login;
