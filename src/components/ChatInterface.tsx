import React, { useState } from 'react';
import { Send } from 'lucide-react';

interface ChatInterfaceProps {
  onQuestionSubmit: (question: string) => void;
  placeholder: string;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ onQuestionSubmit, placeholder }) => {
  const [question, setQuestion] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (question.trim()) {
      onQuestionSubmit(question.trim());
      setQuestion('');
    }
  };

  return (
    <div className="chat-interface w-full max-w-md mx-auto">
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder={placeholder}
          className="flex-1 px-4 py-3 rounded-full border-2 border-gray-300 focus:border-blue-400 focus:outline-none text-gray-700 shadow-sm"
        />
        <button
          type="submit"
          className="bg-blue-500 hover:bg-blue-600 text-white p-3 rounded-full shadow-md transition-colors duration-200 flex items-center justify-center"
        >
          <Send size={20} />
        </button>
      </form>
    </div>
  );
};

export default ChatInterface;