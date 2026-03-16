import React, { useState } from "react";
import axios from "axios";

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

  return (

    <div className="p-6">

      <h1 className="text-2xl font-bold mb-4">
        AI Help Assistant
      </h1>

      <div className="border rounded-lg p-4 h-[350px] overflow-y-auto mb-4 bg-white">

        {messages.length === 0 && (
          <p className="text-gray-400">
            Ask something like "How do I add product?"
          </p>
        )}

        {messages.map((msg, index) => (

          <div key={index} className="mb-3">

            <span className="font-semibold">
              {msg.role === "user" ? "You:" : "AI:"}
            </span>

            <span className="ml-2">
              {msg.text}
            </span>

          </div>

        ))}

      </div>

      <div className="flex gap-2">

        <input
          value={input}
          onChange={(e)=>setInput(e.target.value)}
          placeholder="Ask something..."
          className="border rounded-lg px-4 py-2 flex-1"
        />

        <button
          onClick={sendMessage}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          Send
        </button>

      </div>

    </div>
  );
};

export default Help;