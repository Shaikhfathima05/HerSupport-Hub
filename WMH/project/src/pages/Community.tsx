import React, { useState } from 'react';
import { MessageCircle, Users, Calendar } from 'lucide-react';
import DiscussionForum from '../components/community/DiscussionForum';
import SupportGroups from '../components/community/SupportGroups';
import Events from '../components/community/Events';

interface Group {
  id: number;
  name: string;
  description: string;
  members: number;
  activeNow: number;
  nextMeeting: string;
  image: string;
  tags: string[];
  progress?: number;
  totalPosts?: number;
  resources?: Resource[];
  upcomingEvents?: Event[];
  discussions?: Discussion[];
}

interface Resource {
  id: number;
  title: string;
  type: 'article' | 'video' | 'audio';
  url: string;
}

interface Event {
  id: number;
  title: string;
  date: string;
  time: string;
  attendees: number;
}

interface Discussion {
  id: number;
  title: string;
  replies: number;
  lastActive: string;
}

const Community: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'discussions' | 'groups' | 'events'>('discussions');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGroup, setSelectedGroup] = useState<Group | null>(null);

  const groups: Group[] = [
    {
      id: 1,
      name: "Anxiety Support Circle",
      description: "A safe space to share experiences and coping strategies for anxiety.",
      members: 234,
      activeNow: 12,
      nextMeeting: "Today at 3 PM",
      image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=500",
      tags: ["Anxiety", "Support Group", "Weekly Meetings"],
      progress: 75,
      totalPosts: 1234,
      resources: [
        { id: 1, title: "Understanding Anxiety", type: "article", url: "#" },
        { id: 2, title: "Breathing Techniques", type: "video", url: "#" }
      ],
      upcomingEvents: [
        { id: 1, title: "Group Meditation", date: "2024-12-20", time: "15:00", attendees: 15 },
        { id: 2, title: "Anxiety Workshop", date: "2024-12-22", time: "14:00", attendees: 25 }
      ],
      discussions: [
        { id: 1, title: "Coping with Social Anxiety", replies: 23, lastActive: "2h ago" },
        { id: 2, title: "Workplace Anxiety Tips", replies: 15, lastActive: "4h ago" }
      ]
    },
    {
      id: 2,
      name: "Depression Warriors",
      description: "Supporting each other through depression with understanding and compassion.",
      members: 189,
      activeNow: 8,
      nextMeeting: "Tomorrow at 2 PM",
      image: "https://images.unsplash.com/photo-1573497019236-17f8177b81e8?w=500",
      tags: ["Depression", "Support Group", "Daily Check-ins"],
      progress: 60,
      totalPosts: 856,
      resources: [
        { id: 3, title: "Depression Self-Care Guide", type: "article", url: "#" },
        { id: 4, title: "Mood Tracking Tips", type: "video", url: "#" }
      ],
      upcomingEvents: [
        { id: 3, title: "Art Therapy Session", date: "2024-12-21", time: "16:00", attendees: 12 }
      ],
      discussions: [
        { id: 3, title: "Self-Care Routines", replies: 45, lastActive: "1h ago" }
      ]
    },
    {
      id: 3,
      name: "Mindfulness & Meditation",
      description: "Practice mindfulness together and share meditation experiences.",
      members: 156,
      activeNow: 15,
      nextMeeting: "Wednesday at 7 PM",
      image: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=500",
      tags: ["Mindfulness", "Meditation", "Daily Practice"],
      progress: 85,
      totalPosts: 567,
      resources: [
        { id: 5, title: "Guided Meditation", type: "audio", url: "#" }
      ],
      upcomingEvents: [
        { id: 4, title: "Group Meditation", date: "2024-12-23", time: "19:00", attendees: 30 }
      ],
      discussions: [
        { id: 4, title: "Morning Meditation Tips", replies: 34, lastActive: "3h ago" }
      ]
    },
    {
      id: 4,
      name: "Work-Life Balance",
      description: "Strategies for maintaining mental health while managing career demands.",
      members: 201,
      activeNow: 18,
      nextMeeting: "Thursday at 6 PM",
      image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=500",
      tags: ["Work Stress", "Balance", "Career"],
      progress: 70,
      totalPosts: 789,
      resources: [
        { id: 6, title: "Time Management Guide", type: "article", url: "#" }
      ],
      upcomingEvents: [
        { id: 5, title: "Stress Management Workshop", date: "2024-12-24", time: "18:00", attendees: 40 }
      ],
      discussions: [
        { id: 5, title: "Setting Boundaries at Work", replies: 56, lastActive: "5h ago" }
      ]
    }
  ];

  const upcomingEvents = groups.flatMap(group => group.upcomingEvents || []);
  const discussions = groups.flatMap(group => group.discussions || []);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-purple-600 mb-8">Community Support</h1>

      {/* Navigation Tabs */}
      <div className="bg-white rounded-lg shadow-md mb-6">
        <nav className="flex border-b">
          <button
            onClick={() => setActiveTab('discussions')}
            className={`flex items-center justify-center flex-1 px-4 py-3 text-sm font-medium ${
              activeTab === 'discussions'
                ? 'border-b-2 border-purple-500 text-purple-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <MessageCircle className="w-5 h-5 mr-2" />
            Discussion Forum
          </button>

          <button
            onClick={() => setActiveTab('groups')}
            className={`flex items-center justify-center flex-1 px-4 py-3 text-sm font-medium ${
              activeTab === 'groups'
                ? 'border-b-2 border-purple-500 text-purple-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <Users className="w-5 h-5 mr-2" />
            Support Groups
          </button>

          <button
            onClick={() => setActiveTab('events')}
            className={`flex items-center justify-center flex-1 px-4 py-3 text-sm font-medium ${
              activeTab === 'events'
                ? 'border-b-2 border-purple-500 text-purple-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <Calendar className="w-5 h-5 mr-2" />
            Events
          </button>
        </nav>
      </div>

      {/* Tab Content */}
      <div className="bg-gray-50 rounded-lg p-4">
        {activeTab === 'discussions' && (
          <div className="animate-fadeIn">
            <DiscussionForum discussions={discussions} />
          </div>
        )}
        {activeTab === 'groups' && (
          <div className="animate-fadeIn">
            <SupportGroups groups={groups} />
          </div>
        )}
        {activeTab === 'events' && (
          <div className="animate-fadeIn">
            <Events upcomingEvents={upcomingEvents} />
          </div>
        )}
      </div>
    </div>
  );
};

export default Community;
