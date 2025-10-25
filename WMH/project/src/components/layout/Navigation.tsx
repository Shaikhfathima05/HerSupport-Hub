import React from 'react';
import { Home, Heart, BookOpen, Users, MessageCircle, LineChart, Building2, Shield, LogOut, Handshake, Activity, Calendar, Brain } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';

export function Navigation() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="fixed left-0 top-0 h-full w-64 bg-white shadow-lg p-6">
      <div 
        className="flex items-center space-x-2 mb-8 cursor-pointer"
        onClick={() => navigate('/dashboard')}
      >
        <Heart className="text-purple-600" size={24} />
        <span className="text-xl font-semibold text-gray-900">WomenWell</span>
      </div>
      
      <div className="space-y-4">
        <NavItem 
          icon={<Home size={20} />} 
          label="Health Tracker" 
          path="/health-tracker"
          isActive={location.pathname === '/health-tracker'}
        />
        <NavItem 
          icon={<BookOpen size={20} />} 
          label="Resources" 
          path="/resources"
          isActive={location.pathname === '/resources'}
        />
        <NavItem 
          icon={<Users size={20} />} 
          label="Community" 
          path="/community"
          isActive={location.pathname === '/community'}
        />
        <NavItem 
          icon={<MessageCircle size={20} />} 
          label="Support Chat" 
          path="/chat"
          isActive={location.pathname === '/chat'}
        />
        <NavItem 
          icon={<LineChart size={20} />} 
          label="Progress" 
          path="/progress"
          isActive={location.pathname === '/progress'}
        />
        <NavItem 
          icon={<Building2 size={20} />} 
          label="Partners" 
          path="/partners"
          isActive={location.pathname === '/partners'}
        />
        <NavItem 
          icon={<Handshake size={20} />} 
          label="NGOs" 
          path="/ngos"
          isActive={location.pathname === '/ngos'}
        />
        <NavItem 
          icon={<Activity size={20} />} 
          label="Medical Support" 
          path="/medical-support"
          isActive={location.pathname === '/medical-support'}
        />
        <NavItem 
          icon={<Brain size={20} />} 
          label="Mental Wellness" 
          path="/mental-wellness"
          isActive={location.pathname === '/mental-wellness'}
        />
        <NavItem 
          icon={<Shield size={20} />} 
          label="Privacy" 
          path="/privacy"
          isActive={location.pathname === '/privacy'}
        />
        
        <button
          onClick={handleLogout}
          className="flex items-center space-x-2 w-full text-gray-600 hover:text-purple-600 mt-8"
        >
          <LogOut size={20} />
          <span>Sign Out</span>
        </button>
      </div>
    </nav>
  );
}

function NavItem({ 
  icon, 
  label, 
  path, 
  isActive 
}: { 
  icon: React.ReactNode; 
  label: string;
  path: string;
  isActive: boolean;
}) {
  const navigate = useNavigate();

  return (
    <button 
      onClick={() => navigate(path)}
      className={`flex items-center space-x-2 w-full p-2 rounded-lg transition-colors ${
        isActive 
          ? 'text-purple-600 bg-purple-50' 
          : 'text-gray-600 hover:text-purple-600 hover:bg-purple-50'
      }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}