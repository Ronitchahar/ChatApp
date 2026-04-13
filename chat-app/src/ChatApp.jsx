import React, { useState, useEffect, useRef } from "react";

export default function ChatApp() {

  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [status, setStatus] = useState("Connecting...");

  const socketRef = useRef(null);

  useEffect(() => {
    socketRef.current = new WebSocket("wss://echo.websocket.org");

    socketRef.current.onopen = () => {
      setStatus("Connected");
    };

    socketRef.current.onmessage = (event) => {
      setMessages((prevMessages) => [...prevMessages, event.data]);
    };

    socketRef.current.onclose = () => {
      setStatus("Disconnected");
    };

    socketRef.current.onerror = () => {
      setMessages((prevMessages) => [...prevMessages, "Connection error"]);
    };

    return () => {
      socketRef.current.close();
    };
  }, []);

  const sendMessage = () => {

    if (input.trim() !== "") {

      socketRef.current.send(input);

      setInput("");

    }

  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      sendMessage();
    }
  };

  const clearChat = () => {
    setMessages([]);
  };

  return (
    <div className="chat-container">
      <h2>Real-Time Chat</h2>

      <span data-testid="connection-status">{status}</span>

      <div className="chat-box">
        {messages.map((msg, index) => (
          <div key={index}>{msg}</div>
        ))}
      </div>

      <div className="chat-input-container">
        <input
          data-testid="chat-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
        />

        <button data-testid="send-button" onClick={sendMessage}>
          Send
        </button>
      </div>

      <button data-testid="clear-button" className="clear-button" onClick={clearChat}>
        Clear Chat
      </button>
    </div>
  );
}