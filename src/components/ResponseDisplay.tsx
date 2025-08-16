import React from 'react';

interface ResponseDisplayProps {
  response: string;
  isVisible: boolean;
}

const ResponseDisplay: React.FC<ResponseDisplayProps> = ({ response, isVisible }) => {
  if (!isVisible) return null;

  return (
    <div className="response-display mt-6 max-w-lg mx-auto">
      <div className="bg-white/80 backdrop-blur-sm border border-blue-200 rounded-2xl p-6 shadow-lg animate-fade-in">
        <div className="flex items-start gap-3">
          <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 animate-pulse"></div>
          <p className="text-gray-800 text-lg leading-relaxed">{response}</p>
        </div>
      </div>
    </div>
  );
};

export default ResponseDisplay;