import { useState } from "react";
import axios from "axios";

function ChatBot() {
  const [message, setMessage] = useState("");
  const [chats, setChats] = useState([]);

  const sendMessage = async () => {
    if (!message.trim()) return;

    try {
      const res = await axios.post(
        "http://localhost:3000/api/chatbot",
        { message }
      );

      setChats((prev) => [
        ...prev,
        { sender: "user", text: message },
        { sender: "bot", text: res.data.response },
      ]);

      setMessage("");
    } catch (error) {
      console.error(error);

      setChats((prev) => [
        ...prev,
        { sender: "user", text: message },
        { sender: "bot", text: "Gagal terhubung ke server" },
      ]);
    }
  };

  return (
    <div
      style={{
        maxWidth: "700px",
        margin: "30px auto",
        padding: "20px",
      }}
    >
      <h1>CampusCare Bot 🚀</h1>

      <div
        style={{
          border: "1px solid #ddd",
          borderRadius: "10px",
          height: "400px",
          overflowY: "auto",
          padding: "10px",
          marginBottom: "15px",
        }}
      >
        {chats.map((chat, index) => (
          <div
            key={index}
            style={{
              textAlign:
                chat.sender === "user"
                  ? "right"
                  : "left",
              marginBottom: "10px",
            }}
          >
            <span
              style={{
                display: "inline-block",
                padding: "10px",
                borderRadius: "10px",
                background:
                  chat.sender === "user"
                    ? "#d1e7dd"
                    : "#f8d7da",
              }}
            >
              {chat.text}
            </span>
          </div>
        ))}
      </div>

      <input
        type="text"
        placeholder="Tulis pengaduan..."
        value={message}
        onChange={(e) =>
          setMessage(e.target.value)
        }
        style={{
          width: "75%",
          padding: "10px",
        }}
      />

      <button
        onClick={sendMessage}
        style={{
          padding: "10px 20px",
          marginLeft: "10px",
        }}
      >
        Kirim
      </button>
    </div>
  );
}

export default ChatBot;