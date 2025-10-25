import React from 'react';
import { Navigation } from '../components/layout/Navigation';
import { ResourceCard } from '../components/dashboard/ResourceCard';
import { ProgressTracker } from '../components/dashboard/ProgressTracker';
import { MessageCircle, LogOut } from 'lucide-react';
import EmergencyCard from '../components/dashboard/EmergencyCard';
import SafetyPlanCard from '../components/dashboard/SafetyPlanCard';
import CommunityCard from '../components/dashboard/CommunityCard';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const resources = [
    {
      title: "Mindfulness Meditation",
      description: "Guided meditation sessions tailored for stress relief and anxiety management.",
      imageUrl: "https://i.pinimg.com/736x/12/29/15/1229152f0c674df114d92cfe2bcbcc30.jpg",
      tag: "Self-Care"
    },
    {
      title: "Professional Counseling",
      description: "Connect with licensed therapists specializing in women's mental health.",
      imageUrl: "https://i.pinimg.com/736x/95/3d/6d/953d6d0c48de448247870ed5740e4b7e.jpg",
      tag: "Therapy"
    },
    {
      title: "Support Groups",
      description: "Join moderated group sessions with women facing similar challenges.",
      imageUrl: "https://images.unsplash.com/photo-1573497019236-17f8177b81e8?auto=format&fit=crop&q=80",
      tag: "Community"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <main className="ml-64 p-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Welcome Back, {user?.name || 'Friend'}</h1>
              <p className="text-gray-600">Continue your wellness journey</p>
            </div>
            <div className="flex gap-4">
              <button className="flex items-center space-x-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700">
                <MessageCircle size={20} />
                <span>Start Chat Support</span>
              </button>
              <button
                onClick={handleLogout}
                className="flex items-center space-x-2 bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300"
              >
                <LogOut size={20} />
                <span>Logout</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {resources.map((resource, index) => (
              <ResourceCard key={index} {...resource} />
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            <EmergencyCard />
            <SafetyPlanCard />
            <div className="lg:col-span-1">
              <ProgressTracker />
            </div>
          </div>

          <div className="mb-8">
            <CommunityCard />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-md">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Daily Check-in</h3>
              <p className="text-gray-600 mb-4">Track your mood and reflect on your day</p>
              <button className="bg-green-100 text-green-600 px-4 py-2 rounded-lg hover:bg-green-200 transition-colors">
                Start Check-in
              </button>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Upcoming Group Session</h3>
              <p className="text-gray-600 mb-4">Join today's support group at 2 PM</p>
              <button className="bg-blue-100 text-blue-600 px-4 py-2 rounded-lg hover:bg-blue-200 transition-colors">
                Join Session
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}