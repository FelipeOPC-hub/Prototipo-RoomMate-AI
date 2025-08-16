import React from 'react';

const Robot: React.FC = () => {
  return (
    <div className="robot-container flex flex-col items-center">
      {/* Cabeza */}
      <div className="head relative">
        {/* Cabeza principal */}
        <div className="w-24 h-24 bg-gradient-to-b from-gray-300 to-gray-400 rounded-full relative border-2 border-gray-500 shadow-lg">
          {/* Ojos */}
          <div className="eyes flex justify-between absolute top-6 left-4 right-4">
            <div className="eye-left w-4 h-4 bg-blue-400 rounded-full relative animate-blink">
              <div className="w-2 h-2 bg-white rounded-full absolute top-1 left-1"></div>
            </div>
            <div className="eye-right w-4 h-4 bg-blue-400 rounded-full relative animate-blink">
              <div className="w-2 h-2 bg-white rounded-full absolute top-1 left-1"></div>
            </div>
          </div>
          
          {/* Nariz */}
          <div className="w-1 h-2 bg-gray-600 absolute top-10 left-1/2 transform -translate-x-1/2"></div>
          
          {/* Boca */}
          <div className="w-6 h-3 border-2 border-gray-600 border-t-0 rounded-b-full absolute top-12 left-1/2 transform -translate-x-1/2"></div>
          
          {/* Antenas */}
          <div className="antenna-left w-0.5 h-4 bg-gray-600 absolute -top-4 left-6"></div>
          <div className="antenna-right w-0.5 h-4 bg-gray-600 absolute -top-4 right-6"></div>
          <div className="antenna-ball-left w-2 h-2 bg-red-400 rounded-full absolute -top-6 left-5"></div>
          <div className="antenna-ball-right w-2 h-2 bg-red-400 rounded-full absolute -top-6 right-5"></div>
        </div>
      </div>

      {/* Cuello */}
      <div className="neck w-4 h-6 bg-gradient-to-b from-gray-400 to-gray-500 mt-1"></div>

      {/* Cuerpo */}
      <div className="body relative">
        <div className="w-32 h-40 bg-gradient-to-b from-gray-400 to-gray-600 rounded-lg border-2 border-gray-700 relative shadow-lg">
          {/* Panel del pecho */}
          <div className="chest-panel w-20 h-16 bg-gradient-to-b from-blue-200 to-blue-300 rounded-md absolute top-4 left-1/2 transform -translate-x-1/2 border border-blue-400">
            {/* Botones del panel */}
            <div className="flex justify-around items-center h-full">
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
              <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
              <div className="w-3 h-3 bg-red-400 rounded-full"></div>
            </div>
          </div>
          
          {/* Líneas del torso */}
          <div className="w-24 h-0.5 bg-gray-800 absolute bottom-8 left-1/2 transform -translate-x-1/2"></div>
          <div className="w-20 h-0.5 bg-gray-800 absolute bottom-6 left-1/2 transform -translate-x-1/2"></div>
        </div>
      </div>

      {/* Brazos */}
      <div className="arms flex justify-between absolute top-32" style={{ width: '200px' }}>
        {/* Brazo izquierdo */}
        <div className="arm-left flex flex-col items-center animate-wave">
          <div className="upper-arm w-6 h-16 bg-gradient-to-b from-gray-400 to-gray-500 rounded-full"></div>
          <div className="elbow w-4 h-4 bg-gray-600 rounded-full"></div>
          <div className="lower-arm w-5 h-14 bg-gradient-to-b from-gray-500 to-gray-600 rounded-full"></div>
          <div className="hand w-6 h-8 bg-gradient-to-b from-gray-600 to-gray-700 rounded-full"></div>
        </div>

        {/* Brazo derecho */}
        <div className="arm-right flex flex-col items-center animate-wave-delay">
          <div className="upper-arm w-6 h-16 bg-gradient-to-b from-gray-400 to-gray-500 rounded-full"></div>
          <div className="elbow w-4 h-4 bg-gray-600 rounded-full"></div>
          <div className="lower-arm w-5 h-14 bg-gradient-to-b from-gray-500 to-gray-600 rounded-full"></div>
          <div className="hand w-6 h-8 bg-gradient-to-b from-gray-600 to-gray-700 rounded-full"></div>
        </div>
      </div>

      {/* Piernas */}
      <div className="legs flex justify-around mt-2" style={{ width: '80px' }}>
        {/* Pierna izquierda */}
        <div className="leg-left flex flex-col items-center">
          <div className="upper-leg w-8 h-20 bg-gradient-to-b from-gray-500 to-gray-600 rounded-full"></div>
          <div className="knee w-6 h-6 bg-gray-700 rounded-full"></div>
          <div className="lower-leg w-7 h-18 bg-gradient-to-b from-gray-600 to-gray-700 rounded-full"></div>
          <div className="foot w-10 h-6 bg-gradient-to-r from-gray-700 to-gray-800 rounded-full"></div>
        </div>

        {/* Pierna derecha */}
        <div className="leg-right flex flex-col items-center">
          <div className="upper-leg w-8 h-20 bg-gradient-to-b from-gray-500 to-gray-600 rounded-full"></div>
          <div className="knee w-6 h-6 bg-gray-700 rounded-full"></div>
          <div className="lower-leg w-7 h-18 bg-gradient-to-b from-gray-600 to-gray-700 rounded-full"></div>
          <div className="foot w-10 h-6 bg-gradient-to-r from-gray-700 to-gray-800 rounded-full"></div>
        </div>
      </div>
    </div>
  );
};

export default Robot;