import { useState } from "react";
import api from "../services/api";

function ChatBot() {
  const [open, setOpen] = useState(false);

  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hello 👋 Ask me anything",
    },
  ]);

  const [input, setInput] = useState("");

  const sendMessage = async () => {
    if (!input) return;

    const userMessage = {
      sender: "user",
      text: input,
    };

    setMessages((prev) => [...prev, userMessage]);

    try {
      const response = await api.post("/ai", {
        message: input,
      });

      const botMessage = {
        sender: "bot",
        text: response.data.reply,
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.log(error);
      console.log(error.response.data);

      const botMessage = {
        sender: "bot",
        text: "AI Error",
      };

      setMessages((prev) => [...prev, botMessage]);
    }

    setInput("");
  };
  return (
    <>
      {/* BUTTON */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 bg-cyan-500 w-16 h-16 rounded-full text-3xl shadow-2xl z-50"
      >
        💬
      </button>

      {/* CHAT */}
      {open && (
        <div className="fixed bottom-24 right-6 w-96 bg-slate-800 rounded-3xl shadow-2xl overflow-hidden border border-slate-700 z-50">
          {/* HEADER */}
          <div className="bg-cyan-500 p-4 text-xl font-bold">
            Gemini AI Assistant
          </div>

          {/* MESSAGES */}
          <div className="h-96 overflow-y-auto p-4 space-y-4">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`max-w-[80%] p-3 rounded-2xl whitespace-pre-wrap ${
                  msg.sender === "user" ? "bg-cyan-500 ml-auto" : "bg-slate-700"
                }`}
              >
                {msg.text}
              </div>
            ))}

            {loading && (
              <div className="bg-slate-700 w-fit p-3 rounded-2xl">
                Typing...
              </div>
            )}
          </div>

          {/* INPUT */}
          <div className="p-4 flex gap-2 border-t border-slate-700">
            <input
              type="text"
              placeholder="Ask AI..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              className="flex-1 p-3 rounded-xl bg-slate-700 outline-none"
            />

            <button
              onClick={sendMessage}
              className="bg-cyan-500 px-5 rounded-xl"
            >
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default ChatBot;
