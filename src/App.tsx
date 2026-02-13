import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { GoogleOAuthProvider } from '@react-oauth/google';
import { ThemeProvider } from './context/ThemeContext';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import ElevenLabsDemo from './pages/ElevenLabsDemo';

const App = () => {
  return (
    <GoogleOAuthProvider clientId="912217934633-19s62h2rae4qqnihm3b8q1420jp35a6g.apps.googleusercontent.com">
      <ThemeProvider>
        <Router>
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/products" element={<Products />} />
            <Route path="/voice-demo" element={<ElevenLabsDemo />} />
          </Routes>
        </Router>
      </ThemeProvider>
    </GoogleOAuthProvider>
  );
};

export default App;
