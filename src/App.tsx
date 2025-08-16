import React, { useState } from 'react';
import Robot from './components/Robot';
import LanguageSelector from './components/LanguageSelector';
import ChatInterface from './components/ChatInterface';
import ResponseDisplay from './components/ResponseDisplay';

function App() {
  const [currentLanguage, setCurrentLanguage] = useState('es');
  const [currentResponse, setCurrentResponse] = useState('');
  const [showResponse, setShowResponse] = useState(false);
  const [questionsData, setQuestionsData] = useState<any>(null);

  // Load questions data when language changes
  React.useEffect(() => {
    const loadQuestions = async () => {
      try {
        const data = await import(`./data/preguntas_${currentLanguage}.json`);
        setQuestionsData(data.default);
      } catch (error) {
        console.error('Error loading questions:', error);
      }
    };
    loadQuestions();
  }, [currentLanguage]);

  const handleQuestionSubmit = (question: string) => {
    if (!questionsData) return;
    
    const normalizedQuestion = question.toLowerCase().trim();
    
    // Buscar coincidencia en las preguntas
    const matchedQuestion = questionsData.preguntas.find((item: any) => 
      normalizedQuestion.includes(item.pregunta.toLowerCase()) ||
      item.pregunta.toLowerCase().includes(normalizedQuestion)
    );

    if (matchedQuestion) {
      setCurrentResponse(matchedQuestion.respuesta);
    } else {
      setCurrentResponse(questionsData.noResponse);
    }
    
    setShowResponse(true);
  };

  if (!questionsData) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-sky-200 to-sky-100 flex items-center justify-center" style={{ backgroundColor: '#d6f0ff' }}>
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando...</p>
        </div>
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-200 to-sky-100" style={{ backgroundColor: '#d6f0ff' }}>
      {/* Header */}
      <div className="text-center py-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">RoomMate AI Hotel</h1>
        <p className="text-gray-600 text-lg">
          {currentLanguage === 'es' && 'Tu asistente virtual de hotel'}
          {currentLanguage === 'en' && 'Your virtual hotel assistant'}
          {currentLanguage === 'fr' && 'Votre assistant virtuel d\'hôtel'}
          {currentLanguage === 'de' && 'Ihr virtueller Hotel-Assistent'}
          {currentLanguage === 'it' && 'Il tuo assistente virtuale dell\'hotel'}
        </p>
        
        {/* Language Selector */}
        <div className="flex justify-center mt-4">
          <LanguageSelector 
            currentLanguage={currentLanguage} 
            onLanguageChange={setCurrentLanguage}
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 flex flex-col items-center">
        {/* Robot */}
        <div className="mb-12">
          <Robot />
        </div>

        {/* Response Display */}
        <ResponseDisplay response={currentResponse} isVisible={showResponse} />

        {/* Chat Interface */}
        <div className="mt-8 w-full max-w-md">
          <ChatInterface 
            onQuestionSubmit={handleQuestionSubmit} 
            placeholder={questionsData.placeholder}
          />
        </div>

        {/* Sugerencias */}
        <div className="mt-8 text-center">
          <p className="text-gray-600 mb-2">
            {currentLanguage === 'es' && 'Prueba preguntándome:'}
            {currentLanguage === 'en' && 'Try asking me:'}
            {currentLanguage === 'fr' && 'Essayez de me demander:'}
            {currentLanguage === 'de' && 'Versuchen Sie mich zu fragen:'}
            {currentLanguage === 'it' && 'Prova a chiedermi:'}
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {questionsData.suggestions.map((suggestion: string, index: number) => (
              <button
                key={index}
                onClick={() => handleQuestionSubmit(suggestion)}
                className="bg-white/60 hover:bg-white/80 text-gray-700 px-3 py-1 rounded-full text-sm border border-blue-200 transition-colors duration-200"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center py-8 mt-16">
        <p className="text-gray-500 text-sm">
          {currentLanguage === 'es' && 'Prototipo RoomMate AI Hotel - Demo Frontend'}
          {currentLanguage === 'en' && 'RoomMate AI Hotel Prototype - Frontend Demo'}
          {currentLanguage === 'fr' && 'Prototype RoomMate AI Hôtel - Démo Frontend'}
          {currentLanguage === 'de' && 'RoomMate AI Hotel Prototyp - Frontend Demo'}
          {currentLanguage === 'it' && 'Prototipo RoomMate AI Hotel - Demo Frontend'}
        </p>
      </div>
    </div>
  );
}

export default App;