import { MessageSquare, Plus, Moon, Sun } from "lucide-react";

import { useTheme } from "../context/ThemeContext";

const Sidebar = ({ newChat }) => {

    const { darkMode, toggleTheme } = useTheme();

    return (

        <div className="w-64 min-h-screen bg-gray-900 text-white p-5 flex flex-col">

            <h1 className="text-2xl font-bold mb-8">
                AI Assistant
            </h1>

            <button
                onClick={newChat}
                className="flex items-center gap-3 border border-gray-600 p-3 rounded-lg hover:bg-gray-700"
            >

                <Plus size={20} />

                New Chat

            </button>

            <div className="mt-8 flex items-center gap-3 text-gray-300">

                <MessageSquare size={18} />

                Chat History

            </div>

            <div className="mt-auto">

                <button
                    onClick={toggleTheme}
                    className="flex items-center gap-3 p-3 w-full hover:bg-gray-700 rounded-lg"
                >

                    {darkMode ? <Sun /> : <Moon />}

                    {darkMode ? "Light Mode" : "Dark Mode"}

                </button>

            </div>

        </div>

    );

};

export default Sidebar;