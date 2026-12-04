import { Bot, User } from "lucide-react";

const ChatWindow = ({ messages, loading }) => {

    return (

        <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6">

            {messages.length === 0 && (

                <div className="text-center mt-32">

                    <h1 className="text-3xl font-bold">

                        How can I help you today?

                    </h1>

                    <p className="text-gray-400 mt-3">

                        Ask anything and get AI-powered answers.

                    </p>

                </div>

            )}

            {messages.map((msg) => (

                <div
                    key={msg.id}
                    className={`flex gap-4 ${
                        msg.role === "user" ? "justify-end" : "justify-start"
                    }`}
                >

                    {msg.role === "assistant" && (

                        <Bot className="text-blue-500 shrink-0" />

                    )}

                    <div
                        className={`p-4 rounded-2xl max-w-[85%] whitespace-pre-wrap break-words ${
                            msg.role === "user"
                                ? "bg-blue-600 text-white"
                                : "bg-gray-800 text-white"
                        }`}
                    >

                        {msg.content}

                    </div>

                    {msg.role === "user" && (

                        <User className="text-gray-400 shrink-0" />

                    )}

                </div>

            ))}

            {loading && (

                <div className="text-blue-400 animate-pulse">

                    Gemini is thinking...

                </div>

            )}

        </div>

    );

};

export default ChatWindow;