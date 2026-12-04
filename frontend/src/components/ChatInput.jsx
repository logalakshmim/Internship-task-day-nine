import { Send } from "lucide-react";

const ChatInput = ({ message, setMessage, sendMessage, loading }) => {

    const handleSubmit = (e) => {

        e.preventDefault();

        sendMessage();

    };

    return (

        <form
            onSubmit={handleSubmit}
            className="flex items-center gap-3 bg-gray-800 p-3 rounded-2xl border border-gray-700"
        >

            <input

                type="text"

                value={message}

                onChange={(e) => setMessage(e.target.value)}

                placeholder="Ask anything..."

                maxLength={4000}

                className="flex-1 bg-transparent text-white outline-none p-2"

            />

            <button

                type="submit"

                disabled={loading || !message.trim()}

                className="bg-blue-600 text-white p-3 rounded-xl disabled:opacity-50"

            >

                <Send size={20} />

            </button>

        </form>

    );

};

export default ChatInput;