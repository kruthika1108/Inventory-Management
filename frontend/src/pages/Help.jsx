import React, { useState } from "react";
import axios from "axios";
import { Send, Bot, User } from "lucide-react";

const Help = () => {

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const sendMessage = async () => {

    if (!input) return;

    const userMessage = { role: "user", text: input };

    try {

      const res = await axios.post("http://localhost:5000/api/chat", {
        message: input
      });

      const aiMessage = {
        role: "ai",
        text: res.data.reply
      };

      setMessages([...messages, userMessage, aiMessage]);

    } catch {

      const aiMessage = {
        role: "ai",
        text: "Server error. Please try again."
      };

      setMessages([...messages, userMessage, aiMessage]);
    }

    setInput("");

  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (

    <div className="space-y-6">

      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
          <span className="p-2 bg-brand-100 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400 rounded-lg">
            <Bot size={24} />
          </span>
          AI Help Assistant
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Ask anything about the inventory system</p>
      </div>

      <div className="bg-white dark:bg-dark-800 border border-gray-200 dark:border-dark-700 rounded-2xl shadow-sm overflow-hidden transition-colors">
        
        {/* Chat messages */}
        <div className="p-6 h-[400px] overflow-y-auto space-y-4">

          {messages.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-gray-400 dark:text-gray-500">
              <Bot size={48} className="mb-3 opacity-30" />
              <p className="text-center">Ask something like "How do I add a product?"</p>
            </div>
          )}

          {messages.map((msg, index) => (

            <div key={index} className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>

              {msg.role === 'ai' && (
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-brand-100 dark:bg-brand-900/30 flex items-center justify-center">
                  <Bot size={16} className="text-brand-600 dark:text-brand-400" />
                </div>
              )}

              <div className={`max-w-[75%] px-4 py-3 rounded-2xl text-sm ${
                msg.role === 'user' 
                  ? 'bg-brand-600 text-white rounded-br-md' 
                  : 'bg-gray-100 dark:bg-dark-700 text-gray-800 dark:text-gray-200 rounded-bl-md'
              }`}>
                {msg.text}
              </div>

              {msg.role === 'user' && (
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-brand-600 flex items-center justify-center">
                  <User size={16} className="text-white" />
                </div>
              )}

            </div>

          ))}

        </div>

        {/* Input area */}
        <div className="border-t border-gray-200 dark:border-dark-700 p-4">
          <div className="flex gap-3">

            <input
              value={input}
              onChange={(e)=>setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask something..."
              className="flex-1 border border-gray-300 dark:border-dark-600 rounded-xl px-4 py-3 bg-white dark:bg-dark-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-brand-500 dark:focus:ring-brand-400 focus:outline-none transition-all"
            />

            <button
              onClick={sendMessage}
              className="bg-brand-600 text-white px-5 py-3 rounded-xl hover:bg-brand-700 transition-all active:scale-95 flex items-center gap-2"
            >
              <Send size={18} />
            </button>

          </div>
        </div>

      </div>

    </div>
  );
};

export default Help;