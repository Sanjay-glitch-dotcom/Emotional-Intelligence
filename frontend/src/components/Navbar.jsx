import { Link, useLocation } from 'react-router-dom';
import { Heart, BookOpen, Zap, MessageCircle } from 'lucide-react';
import './Navbar.css';

const navItems = [
  { path: '/', label: 'Analyze', icon: Heart },
  { path: '/conversation', label: 'Conversation', icon: MessageCircle },
  { path: '/simulator', label: 'Simulator', icon: Zap },
  { path: '/learn', label: 'Learn', icon: BookOpen },
];

export default function Navbar() {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand">
          <div className="brand-icon">
            <Heart size={14} fill="currentColor" />
          </div>
          <span className="brand-text">EmpathyAI</span>
        </Link>

        <div className="navbar-links">
          {navItems.map(({ path, label, icon: Icon }) => (
            <Link
              key={path}
              to={path}
              className={`nav-link ${location.pathname === path ? 'active' : ''}`}
            >
              <Icon size={15} />
              <span>{label}</span>
            </Link>
          ))}
        </div>

        <div className="navbar-right">
          <div className="status-pill">
            <span className="status-dot" />
            <span>AI Ready</span>
          </div>
        </div>
      </div>
    </nav>
  );
}
