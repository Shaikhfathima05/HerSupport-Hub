import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, BookOpen, Video, FileText, Headphones } from 'lucide-react';
import AudioResource from '../components/resources/AudioResource';
import VideoResource from '../components/resources/VideoResource';
import ArticleResource from '../components/resources/ArticleResource';
import GuideResource from '../components/resources/GuideResource';

const Resources = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string | null>(null);

  const audioResources = [
    {
      id: 1,
      title: "Guided Meditation for Anxiety Relief",
      audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
      duration: "15 mins"
    },
    {
      id: 2,
      title: "Deep Breathing Exercise",
      audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
      duration: "10 mins"
    },
    {
      id: 3,
      title: "Progressive Muscle Relaxation",
      audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
      duration: "20 mins"
    }
  ];

  const videoResources = [
    {
      id: 1,
      title: "Understanding Anxiety: A Comprehensive Guide",
      thumbnailUrl: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=500",
      videoUrl: "https://www.youtube.com/watch?v=ZJp1E2vNMUc",
      duration: "15:30"
    },
    {
      id: 2,
      title: "Mindfulness Techniques for Daily Life",
      thumbnailUrl: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=500",
      videoUrl: "https://www.youtube.com/watch?v=ZToicYcHIOU",
      duration: "12:45"
    },
    {
      id: 3,
      title: "Building Healthy Relationships",
      thumbnailUrl: "https://images.unsplash.com/photo-1516302752625-fcc3c50ae61f?w=500",
      videoUrl: "https://www.youtube.com/watch?v=8KkKuTCFvzI",
      duration: "18:20"
    }
  ];

  const articleResources = [
    {
      id: 1,
      title: "The Impact of Stress on Mental Health",
      description: "Learn about how stress affects your mental well-being and discover effective coping strategies.",
      pdfUrl: "/resources/stress-impact.pdf",
      readingTime: "10 min",
      author: "Dr. Sarah Johnson"
    },
    {
      id: 2,
      title: "Understanding Depression in Women",
      description: "A comprehensive guide to recognizing and managing depression symptoms.",
      pdfUrl: "/resources/depression-guide.pdf",
      readingTime: "15 min",
      author: "Dr. Emily Chen"
    },
    {
      id: 3,
      title: "Self-Care Strategies for Mental Wellness",
      description: "Practical tips and techniques for maintaining mental health through self-care.",
      pdfUrl: "/resources/self-care-guide.pdf",
      readingTime: "12 min",
      author: "Dr. Michael Brown"
    }
  ];

  const guideResources = [
    {
      id: 1,
      title: "30-Day Mental Wellness Challenge",
      description: "A step-by-step guide to building better mental health habits",
      steps: [
        {
          id: 1,
          title: "Day 1-7: Mindfulness Foundation",
          content: "Start with 5 minutes of daily meditation. Focus on your breath and observe your thoughts without judgment.",
          completed: false
        },
        {
          id: 2,
          title: "Day 8-14: Emotional Awareness",
          content: "Keep a daily emotion journal. Record your feelings and identify their triggers.",
          completed: false
        },
        {
          id: 3,
          title: "Day 15-21: Healthy Boundaries",
          content: "Practice setting and maintaining boundaries in your relationships.",
          completed: false
        },
        {
          id: 4,
          title: "Day 22-30: Integration",
          content: "Combine all learned techniques and create your personalized wellness routine.",
          completed: false
        }
      ]
    },
    {
      id: 2,
      title: "Stress Management Toolkit",
      description: "Essential tools and techniques for managing stress",
      steps: [
        {
          id: 1,
          title: "Identify Your Stressors",
          content: "Create a list of your stress triggers and rate their impact on your well-being.",
          completed: false
        },
        {
          id: 2,
          title: "Develop Coping Strategies",
          content: "Learn and practice different stress-relief techniques like deep breathing and progressive muscle relaxation.",
          completed: false
        },
        {
          id: 3,
          title: "Create an Action Plan",
          content: "Design a personalized plan to address and manage your specific stressors.",
          completed: false
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 mb-4">
            Mental Health Resources
          </h1>
          <p className="text-gray-600 text-lg">
            Access a variety of resources to support your mental well-being
          </p>
        </div>

        <div className="space-y-8">
          {/* Search Bar */}
          <div className="relative max-w-2xl">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search resources..."
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent shadow-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Resource Type Filters */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { icon: BookOpen, label: 'Guides', type: 'guide' },
              { icon: Video, label: 'Videos', type: 'video' },
              { icon: FileText, label: 'Articles', type: 'article' },
              { icon: Headphones, label: 'Audio', type: 'audio' },
            ].map(({ icon: Icon, label, type }) => (
              <motion.button
                key={type}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedType(selectedType === type ? null : type)}
                className={`flex items-center justify-center p-4 rounded-xl border transition-all ${
                  selectedType === type
                    ? 'bg-purple-100 border-purple-500 text-purple-700'
                    : 'border-gray-200 hover:border-purple-500 bg-white shadow-sm'
                }`}
              >
                <Icon className="w-5 h-5 mr-2" />
                {label}
              </motion.button>
            ))}
          </div>

          {/* Resource Content */}
          <div className="grid gap-6">
            {selectedType === 'audio' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {audioResources.map((resource) => (
                  <AudioResource key={resource.id} {...resource} />
                ))}
              </div>
            )}
            {selectedType === 'video' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {videoResources.map((resource) => (
                  <VideoResource key={resource.id} {...resource} />
                ))}
              </div>
            )}
            {selectedType === 'article' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {articleResources.map((resource) => (
                  <ArticleResource key={resource.id} {...resource} />
                ))}
              </div>
            )}
            {selectedType === 'guide' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {guideResources.map((resource) => (
                  <GuideResource key={resource.id} {...resource} />
                ))}
              </div>
            )}
            {!selectedType && (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">
                  Please select a resource type to view available content
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Resources;
