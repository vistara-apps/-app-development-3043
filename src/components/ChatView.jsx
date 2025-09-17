import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeft, Send, Camera, CheckCircle } from 'lucide-react';

const ChatView = ({ gig, onClose, onComplete }) => {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: `Hi! I've accepted your gig "${gig.description}". What specific items do you need?`,
      sender: 'worker',
      timestamp: new Date(Date.now() - 300000), // 5 minutes ago
    },
    {
      id: 2,
      text: 'Great! I need: 2 gallons of milk, a loaf of bread, and some bananas. The store is open until 10 PM.',
      sender: 'poster',
      timestamp: new Date(Date.now() - 240000), // 4 minutes ago
    },
    {
      id: 3,
      text: 'Perfect! Any preference on the bread type?',
      sender: 'worker',
      timestamp: new Date(Date.now() - 180000), // 3 minutes ago
    },
    {
      id: 4,
      text: 'Whole wheat if available, otherwise white bread is fine. Thanks!',
      sender: 'poster',
      timestamp: new Date(Date.now() - 120000), // 2 minutes ago
    }
  ]);
  
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (message.trim()) {
      const newMessage = {
        id: messages.length + 1,
        text: message,
        sender: 'worker', // Always worker since this is worker's view
        timestamp: new Date(),
      };
      setMessages([...messages, newMessage]);
      setMessage('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const formatTime = (timestamp) => {
    return timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="h-screen flex flex-col">
      {/* Header */}
      <div className="bg-surface border-b border-gray-200 p-4">
        <div className="flex items-center space-x-4">
          <button
            onClick={onClose}
            className="p-2 -ml-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
          >
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          
          <div className="flex-1">
            <h1 className="font-semibold text-foreground">{gig.posterName}</h1>
            <p className="text-sm text-muted truncate">{gig.description}</p>
          </div>

          <button
            onClick={onComplete}
            className="bg-accent text-white px-4 py-2 rounded-lg font-medium flex items-center space-x-2 transition-colors duration-200 hover:bg-green-600"
          >
            <CheckCircle className="w-4 h-4" />
            <span>Complete</span>
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === 'worker' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                msg.sender === 'worker'
                  ? 'chat-bubble-sender text-white ml-4'
                  : 'chat-bubble-receiver text-foreground mr-4'
              }`}
            >
              <p className="text-sm leading-relaxed">{msg.text}</p>
              <p className={`text-xs mt-1 ${
                msg.sender === 'worker' ? 'text-blue-100' : 'text-muted'
              }`}>
                {formatTime(msg.timestamp)}
              </p>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Message Input */}
      <div className="bg-surface border-t border-gray-200 p-4">
        <div className="flex items-end space-x-3">
          <button className="p-3 text-muted hover:text-foreground hover:bg-gray-100 rounded-lg transition-colors duration-200">
            <Camera className="w-5 h-5" />
          </button>
          
          <div className="flex-1">
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type a message..."
              rows="1"
              className="w-full p-3 border border-gray-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              style={{ minHeight: '48px', maxHeight: '120px' }}
            />
          </div>
          
          <button
            onClick={handleSendMessage}
            disabled={!message.trim()}
            className={`p-3 rounded-lg transition-colors duration-200 ${
              message.trim()
                ? 'bg-primary text-white hover:bg-blue-600'
                : 'bg-gray-100 text-muted cursor-not-allowed'
            }`}
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatView;