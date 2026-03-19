import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot } from 'lucide-react';
import './Chatbot.css';

const MOCK_REPLIES = [
  "I can certainly help with that!",
  "Are you looking to donate or find blood today?",
  "You can post an emergency request on the Dashboard.",
  "Our donor network is standing by.",
  "That's a great question! For medical specifics, please consult the hospital.",
  "Your local blood banks are open until 6 PM today."
];

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messagePrompt, setMessagePrompt] = useState('');
  const [messages, setMessages] = useState([
    { id: 1, text: "Hi there! I'm the LifeDrop Help Bot. How can I assist you in finding or donating blood today?", sender: 'bot' }
  ]);
  const messagesEndRef = useRef(null);

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!messagePrompt.trim()) return;

    const newUserMsg = { id: Date.now(), text: messagePrompt, sender: 'user' };
    setMessages(prev => [...prev, newUserMsg]);
    setMessagePrompt('');

    // Simulate bot thinking and replying
    setTimeout(() => {
      const replyText = MOCK_REPLIES[Math.floor(Math.random() * MOCK_REPLIES.length)];
      setMessages(prev => [...prev, { id: Date.now() + 1, text: replyText, sender: 'bot' }]);
    }, 1000);
  };

  return (
    <div className={`chatbot-container ${isOpen ? 'open' : ''}`}>
      
      {/* Expanded Chat Window */}
      {isOpen && (
        <div className="chat-window glass-panel animate-fade-in">
          <div className="chat-header">
            <div className="chat-title">
              <Bot size={24} className="text-primary" />
              <div>
                <h4>Help Bot</h4>
                <span className="online-status">Online</span>
              </div>
            </div>
            <button className="close-btn" onClick={toggleChat}>
              <X size={20} />
            </button>
          </div>

          <div className="chat-messages">
            {messages.map((msg) => (
              <div key={msg.id} className={`message-bubble ${msg.sender}`}>
                {msg.text}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <form className="chat-input-area" onSubmit={handleSendMessage}>
            <input 
              type="text" 
              placeholder="Ask me anything..." 
              className="chat-input"
              value={messagePrompt}
              onChange={(e) => setMessagePrompt(e.target.value)}
            />
            <button type="submit" className="send-btn" disabled={!messagePrompt.trim()}>
              <Send size={18} />
            </button>
          </form>
        </div>
      )}

      {/* Floating Action Button */}
      <button 
        className={`floating-btn ${isOpen ? 'hidden' : 'bounce-hover'}`}
        onClick={toggleChat}
        title="Help Bot"
      >
        <MessageSquare size={28} />
        {!isOpen && <span className="btn-label">Help Bot</span>}
      </button>

    </div>
  );
};

export default Chatbot;
