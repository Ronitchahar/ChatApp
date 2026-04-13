import React, { useState, useEffect, useRef } from "react";

export default function ChatApp() {

  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);

  const socketRef = useRef(null);

  useEffect(() => {
    socketRef.current = new WebSocket("wss://echo.websocket.org");

    socketRef.current.onopen = () => {
      setMessages((prevMessages) => [...prevMessages, "Connected to server"]);
    };

    socketRef.current.onmessage = (event) => {
      setMessages((prevMessages) => [...prevMessages, event.data]);
    };

    socketRef.current.onerror = (error) => {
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

  return (
    <div className="chat-container">
      <h2>Real-Time Chat</h2>

      <div className="chat-box">
        {messages.map((msg, index) => (
          <div key={index}>{msg}</div>
        ))}
      </div>

      <input
        data-testid="chat-input"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button data-testid="send-button" onClick={sendMessage}>
        Send
      </button>
    </div>
  );
}