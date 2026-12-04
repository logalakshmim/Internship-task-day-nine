import { useState } from "react";

import Sidebar from "./components/Sidebar";

import ChatWindow from "./components/ChatWindow";

import ChatInput from "./components/ChatInput";

import { useTheme } from "./context/ThemeContext";

function App() {

    const [message, setMessage] = useState("");

    const [messages, setMessages] = useState([]);

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");

    const { darkMode } = useTheme();

    // Send message to backend

    const sendMessage = async () => {

        if (!message.trim()) {

            setError("Please enter a message");

            return;

        }

        const userMessage = message.trim();

        setMessage("");

        setError("");

        setMessages(prev => [

            ...prev,

            {
                id: crypto.randomUUID(),
                role: "user",
                content: userMessage
            }

        ]);

        setLoading(true);

        try {

            const response = await fetch(
                `${import.meta.env.VITE_API_BASE_URL || ""}/api/ai/chat`,
                {

                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({

                        message: userMessage

                    })

                }
            );

            const data = await response.json();

            if (!response.ok) {

                throw new Error(data.message || "Something went wrong");

            }

            setMessages(prev => [

                ...prev,

                {
                    id: crypto.randomUUID(),

                    role: "assistant",

                    content: data.reply

                }

            ]);

        }

        catch (err) {

            setError(err.message || "Unable to connect to server");

        }

        finally {

            setLoading(false);

        }

    };

    // New chat

    const newChat = () => {

        setMessages([]);

        setMessage("");

        setError("");

    };

    return (

        <div className={`flex min-h-screen ${
            darkMode
                ? "dark bg-gray-950 text-white"
                : "bg-gray-100 text-gray-900"
        }`}>

            <div className="hidden md:block">

                <Sidebar newChat={newChat} />

            </div>

            <div className="flex flex-col flex-1 min-h-screen">

                <header className="p-4 border-b border-gray-700 flex justify-between">

                    <h1 className="font-bold text-xl">

                        AI Chatbot

                    </h1>

                    <span className="text-sm text-gray-400">

                        Powered by Gemini

                    </span>

                </header>

                <ChatWindow
                    messages={messages}
                    loading={loading}
                />

                <div className="w-full max-w-4xl mx-auto p-4">

                    {error && (

                        <p className="text-red-500 mb-3">

                            {error}

                        </p>

                    )}

                    <ChatInput

                        message={message}

                        setMessage={setMessage}

                        sendMessage={sendMessage}

                        loading={loading}

                    />

                    <p className="text-center text-xs text-gray-500 mt-3">

                        AI can make mistakes. Verify important information.
                    </p>
                </div>
            </div>
        </div>
    );
}

export default App;
