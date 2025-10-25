import React, { useState, useRef, useEffect } from 'react';
import { Message } from '../types/chat';
import { getAIResponse } from '../utils/ai';
import { ProfessionalsList } from '../components/chat/ProfessionalsList';
import { mentalHealthTopics } from '../data/mentalHealthQuestions';

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      content: "Welcome! I'm here to help you explore various mental health topics. Please choose a number from the following options:\n\n" +
        mentalHealthTopics.map((topic, index) => `${index + 1}. ${topic.text}`).join('\n'),
      sender: 'ai',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [newMessage, setNewMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showProfessionals, setShowProfessionals] = useState(false);
  const [currentTopic, setCurrentTopic] = useState<number | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleUserInput = async (input: string) => {
    const userMessage: Message = {
      id: messages.length + 1,
      content: input,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages(prev => [...prev, userMessage]);

    try {
      const number = parseInt(input);

      // Handle restart command
      if (input.toLowerCase() === 'restart') {
        setCurrentTopic(null);
        setCurrentQuestionIndex(0);
        const welcomeMessage: Message = {
          id: messages.length + 2,
          content: "Let's start fresh. Please choose a topic number:\n\n" +
            mentalHealthTopics.map((topic, index) => `${index + 1}. ${topic.text}`).join('\n'),
          sender: 'ai',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prev => [...prev, welcomeMessage]);
        return;
      }

      // Initial topic selection
      if (currentTopic === null) {
        if (isNaN(number) || number < 1 || number > mentalHealthTopics.length) {
          const errorMessage: Message = {
            id: messages.length + 2,
            content: `Please enter a valid topic number between 1 and ${mentalHealthTopics.length}.`,
            sender: 'ai',
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          };
          setMessages(prev => [...prev, errorMessage]);
          return;
        }

        setCurrentTopic(number - 1);
        const topic = mentalHealthTopics[number - 1];
        const questions = topic.followUp[0];
        
        const questionMessage: Message = {
          id: messages.length + 2,
          content: questions.text + "\n\n" + questions.followUp.map((q, i) => `${i + 1}) ${q.text}`).join('\n'),
          sender: 'ai',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prev => [...prev, questionMessage]);
        return;
      }

      // Handle answers to questions
      const topic = mentalHealthTopics[currentTopic];
      const currentQuestion = topic.followUp[currentQuestionIndex];

      if (isNaN(number) || number < 1 || number > currentQuestion.followUp.length) {
        const errorMessage: Message = {
          id: messages.length + 2,
          content: `Please enter a valid option between 1 and ${currentQuestion.followUp.length}.`,
          sender: 'ai',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prev => [...prev, errorMessage]);
        return;
      }

      const selectedAnswer = currentQuestion.followUp[number - 1];
      
      // Check if we need to show next question
      if (currentQuestionIndex < topic.followUp.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
        const nextQuestion = topic.followUp[currentQuestionIndex + 1];
        
        const questionMessage: Message = {
          id: messages.length + 2,
          content: nextQuestion.text + "\n\n" + nextQuestion.followUp.map((q, i) => `${i + 1}) ${q.text}`).join('\n'),
          sender: 'ai',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prev => [...prev, questionMessage]);
      } else {
        // Final response with recommendations
        const needsProfessionalHelp = number >= 4;
        let finalResponse = selectedAnswer.answer || "Based on your responses, here are some recommendations:\n\n";
        
        if (needsProfessionalHelp) {
          finalResponse += "\n\nBased on your responses, it would be beneficial to speak with a mental health professional. Would you like to see available professionals?";
          setShowProfessionals(true);
        }

        const finalMessage: Message = {
          id: messages.length + 2,
          content: finalResponse + "\n\nWould you like to:\n1. Get more detailed recommendations\n2. Explore another topic (type 'restart')\n3. Speak with a professional",
          sender: 'ai',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prev => [...prev, finalMessage]);
        setCurrentTopic(null);
        setCurrentQuestionIndex(0);
      }
    } catch (error) {
      console.error('Error processing response:', error);
      const errorMessage: Message = {
        id: messages.length + 2,
        content: "I apologize, but I'm experiencing technical difficulties. Please try again.",
        sender: 'ai',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMessage]);
    }
  };

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    setIsTyping(true);
    await handleUserInput(newMessage.trim());
    setNewMessage('');
    setIsTyping(false);
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <div className="flex-1 flex flex-col">
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${
                message.sender === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              <div
                className={`max-w-[70%] rounded-lg p-4 ${
                  message.sender === 'user'
                    ? 'bg-blue-500 text-white'
                    : 'bg-white text-gray-800'
                }`}
              >
                <pre className="whitespace-pre-wrap font-sans">{message.content}</pre>
                <div
                  className={`text-xs mt-2 ${
                    message.sender === 'user'
                      ? 'text-blue-100'
                      : 'text-gray-500'
                  }`}
                >
                  {message.timestamp}
                </div>
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-gray-200 rounded-lg p-4">
                <div className="typing-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
        <form onSubmit={sendMessage} className="p-4 bg-white border-t">
          <div className="flex space-x-4">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Type your message..."
              className="flex-1 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              Send
            </button>
          </div>
        </form>
      </div>
      {showProfessionals && (
        <div className="w-80 bg-white border-l p-4 overflow-y-auto">
          <ProfessionalsList />
        </div>
      )}
    </div>
  );
}
