import React, { useState } from "react";

export default function Chatbot() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    const userMsg = { text: input, user: true };

    let botReply = "I suggest checking our trending products!";

    if (input.toLowerCase().includes("cheap")) {
      botReply = "Check products under ₹1000!";
    }
    if (input.toLowerCase().includes("electronics")) {
      botReply = "We have great electronics available!";
    }

    setMessages([...messages, userMsg, { text: botReply, user: false }]);

    setInput("");
  };

  return (
    <div className="fixed bottom-4 right-4 bg-white p-3 shadow-lg w-64">
      <div className="h-40 overflow-y-auto">
        {messages.map((msg, i) => (
          <p key={i} style={{ textAlign: msg.user ? "right" : "left" }}>
            {msg.text}
          </p>
        ))}
      </div>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Ask something..."
      />

      <button onClick={handleSend}>Send</button>
    </div>
  );
}
