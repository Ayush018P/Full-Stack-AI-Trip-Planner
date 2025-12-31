import React, { useState } from 'react';
import { sendMessageToTrippy } from '../service/ChatbotService.js'; // Note .js on the end
import { PaperAirplaneIcon } from '@heroicons/react/24/solid';

function Chatbot() {
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: "Hi! I'm Trippy. Ask me for travel suggestions, hidden gems, or anything else!"
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (input.trim() === '') return;

    const userMessage = { sender: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const botResponse = await sendMessageToTrippy(input);
      const botMessage = { sender: 'bot', text: botResponse };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error("Error sending message to chatbot:", error);
      const errorMessage = { sender: 'bot', text: "Oops! Something went wrong. Please try again." };
      setMessages(prev => [...prev, errorMessage]);
    }
    setLoading(false);
  };

  return (
    <div className="max-w-2xl mx-auto my-10 border rounded-lg shadow-lg flex flex-col" style={{ height: '70vh' }}>
      {/* Header */}
      <div className="bg-gray-800 text-white p-4 rounded-t-lg text-center font-bold">
        Trippy - Your Travel Assistant
      </div>

      {/* Messages Window */}
      <div className="flex-1 p-4 overflow-y-auto bg-gray-50">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`my-2 p-3 rounded-lg max-w-xs ${
              msg.sender === 'user' 
                ? 'bg-blue-500 text-white ml-auto' 
                : 'bg-gray-200 text-gray-800'
            }`}
          >
            {msg.text}
          </div>
        ))}
        {loading && (
          <div className="my-2 p-3 rounded-lg max-w-xs bg-gray-200 text-gray-800">
            <span className="animate-pulse">Trippy is thinking...</span>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-4 border-t bg-white rounded-b-lg flex">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && !loading && handleSend()}
          placeholder="Ask me about travel..."
          className="flex-1 border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          disabled={loading}
        />
        <button
          onClick={handleSend}
          disabled={loading}
          className="ml-3 bg-blue-500 text-white p-3 rounded-lg hover:bg-blue-600 disabled:bg-gray-400"
        >
          <PaperAirplaneIcon className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}

export default Chatbot;