import { useEffect, useRef, useState } from 'react';

export default function ChatView() {
  const [messages, setMessages] = useState<any[]>([]);
  const [topic, setTopic] = useState<string>('');
  const [input, setInput] = useState<string>('');

  // WebSocket stored in a ref
  const wsRef = useRef<WebSocket | null>(null);

  // Store this user's ID (assigned by backend)
  const myIdRef = useRef<number | null>(null);

  useEffect(() => {
    if (wsRef.current) return; // Prevent double connection

    console.log("Creating WebSocket...");
    const socket = new WebSocket('ws://localhost:4000');
    wsRef.current = socket;

    socket.onopen = () => {
      console.log("WS OPEN");
    };

    socket.onerror = (err) => {
      console.log("WS ERROR", err);
    };

    socket.onclose = (event) => {
      console.log("WS CLOSED", event.code, event.reason);
    };

    socket.onmessage = (event: MessageEvent) => {
      console.log("WS MESSAGE:", event.data);
      const msg = JSON.parse(event.data);

      if (msg.type === 'topic') {
        setTopic(msg.topic);
        return;
      }

      if (msg.type === 'message') {
        // First time we see our own ID
        if (myIdRef.current === null && msg.sender) {
          myIdRef.current = msg.sender;
        }
        setMessages(prev => [...prev, msg]);
      }
    };

    return () => {
      if (wsRef.current === socket) {
        socket.close();
      }
    };
  }, []);

  function sendMessage() {
    const socket = wsRef.current;

    if (!socket) return;
    if (socket.readyState !== WebSocket.OPEN) {
      console.warn("WebSocket not open, cannot send");
      return;
    }

    if (!input.trim()) return;

    socket.send(input);
    setInput("");
  }

  return (
    <div className="container my-4">
      <div className="card shadow-sm">
        <div className="card-body">
          <h4 className="card-title">Chat Room</h4>
          <p className="text-muted">Topic: {topic}</p>

          {/* Chat messages */}
          <div
            className="border rounded p-3 mb-3"
            style={{ height: '250px', overflowY: 'auto', background: '#fafafa' }}
          >
            {messages.map((m, i) => {
              const isMe = m.sender === myIdRef.current;

              return (
                <div
                  key={i}
                  className="mb-2 d-flex"
                  style={{ justifyContent: isMe ? 'flex-end' : 'flex-start' }}
                >
                  <div
                    style={{
                      background: isMe ? '#007bff' : '#e0e0e0',
                      color: isMe ? 'white' : 'black',
                      padding: '8px 12px',
                      borderRadius: '12px',
                      maxWidth: '70%',
                      whiteSpace: 'pre-wrap'
                    }}
                  >
                    {m.text}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Input */}
          <div className="input-group">
            <input
              type="text"
              className="form-control"
              placeholder="Type a message..."
              value={input}
              onChange={e => setInput(e.target.value)}
            />
            <button className="btn btn-primary" onClick={sendMessage}>
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
