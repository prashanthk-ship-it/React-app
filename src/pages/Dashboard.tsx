import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const isAuth = localStorage.getItem('isAuthenticated');
    
    if (!isAuth) {
      navigate('/');
    }
  }, [navigate]);

  const stats = [
    { title: 'Total Products', value: '156', change: '+12%', color: '#667eea' },
    { title: 'Revenue', value: '$45,231', change: '+8%', color: '#f093fb' },
    { title: 'Orders', value: '1,234', change: '+23%', color: '#4facfe' },
    { title: 'Customers', value: '892', change: '+5%', color: '#43e97b' },
  ];

  return (
    <div className="dashboard-container">
      <Navbar />

      <div className="dashboard-content">
        <div className="dashboard-header">
          <h1>Welcome back!</h1>
          <p>Here's what's happening with your business today</p>
        </div>

        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className="stat-card" style={{ borderTopColor: stat.color }}>
              <h3>{stat.title}</h3>
              <div className="stat-value">{stat.value}</div>
              <div className="stat-change" style={{ color: stat.color }}>
                {stat.change} from last month
              </div>
            </div>
          ))}
        </div>

        <div className="quick-actions">
          <h2>Quick Actions</h2>
          <div className="actions-grid">
            <Link to="/products" className="action-card">
              <div className="action-icon">📦</div>
              <h3>View Products</h3>
              <p>Browse and manage your product catalog</p>
            </Link>
            <Link to="/voice-demo" className="action-card">
              <div className="action-icon">🎙️ </div>
              <h3>Voice Demo</h3>
              <p>Experience realistic text-to-speech with AI-powered voices</p>
            </Link>
            <Link to="/reports" className="action-card">
              <div className="action-icon">📊</div>
              <h3>View Reports</h3>
              <p>Check your sales and analytics</p>
            </Link>
            <Link to="/settings" className="action-card">
              <div className="action-icon">⚙️</div>
              <h3>Settings</h3>
              <p>Configure your account preferences</p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
