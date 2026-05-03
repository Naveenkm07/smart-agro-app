import { useState } from "react";
import { useNavigate } from "react-router";
import { Mic, MicOff, Volume2, Info } from "lucide-react";

const suggestions = [
  "What crop should I plant this season?",
  "How to treat leaf blight?",
  "Today's weather forecast",
  "Market price for rice",
];

const sampleConversation = [
  { type: "user", text: "What's the best fertilizer for wheat?" },
  {
    type: "assistant",
    text: "For wheat cultivation, I recommend using a balanced NPK fertilizer (19-19-19) at sowing, followed by Urea for nitrogen boost during tillering stage. Apply 100 kg DAP per acre at planting and 50 kg Urea after 30 days.",
  },
];

export function VoiceAssistant() {
  const navigate = useNavigate();
  const [isListening, setIsListening] = useState(false);
  const [conversation, setConversation] = useState(sampleConversation);

  const toggleListening = () => {
    setIsListening(!isListening);
    if (!isListening) {
      setTimeout(() => {
        setConversation([
          ...conversation,
          { type: "user", text: "Tell me about crop rotation" },
          {
            type: "assistant",
            text: "Crop rotation is essential for soil health. For your region, I recommend: Rice → Pulses → Wheat cycle. This helps fix nitrogen in soil, breaks pest cycles, and improves yield. Rotate crops every season for best results.",
          },
        ]);
        setIsListening(false);
      }, 3000);
    }
  };

  return (
    <div className="h-screen bg-gray-50 flex flex-col">
      <div className="bg-gradient-to-br from-purple-500 to-violet-600 text-white p-6 pb-8">
        <button onClick={() => navigate("/app")} className="mb-6 text-white/80 hover:text-white">
          ← Back
        </button>
        <div className="flex items-center gap-3 mb-3">
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
            <Mic className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold">Voice Assistant</h1>
        </div>
        <p className="text-white/90">Ask anything about farming</p>
      </div>

      <div className="flex-1 overflow-auto px-4 py-6 space-y-4">
        {conversation.map((msg, index) => (
          <div
            key={index}
            className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[80%] rounded-2xl p-4 ${
                msg.type === "user"
                  ? "bg-[#2E7D32] text-white"
                  : "bg-white shadow-md text-gray-800"
              }`}
            >
              {msg.type === "assistant" && (
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center">
                    <Mic className="w-3 h-3 text-purple-600" />
                  </div>
                  <span className="text-sm font-medium text-purple-600">KrushikaDhara AI</span>
                </div>
              )}
              <p className="text-sm leading-relaxed">{msg.text}</p>
              {msg.type === "assistant" && (
                <button className="mt-2 text-xs text-purple-600 flex items-center gap-1">
                  <Volume2 className="w-3 h-3" />
                  Listen
                </button>
              )}
            </div>
          </div>
        ))}

        {isListening && (
          <div className="flex justify-start">
            <div className="bg-white shadow-md rounded-2xl p-4">
              <div className="flex items-center gap-2">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                  <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                  <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
                <span className="text-sm text-gray-600">Listening...</span>
              </div>
            </div>
          </div>
        )}

        {conversation.length === 2 && (
          <div className="bg-blue-50 rounded-2xl p-5 border border-blue-200">
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-blue-900 mb-2">Try asking:</p>
                <div className="flex flex-wrap gap-2">
                  {suggestions.map((suggestion, i) => (
                    <button
                      key={i}
                      className="px-3 py-2 bg-white text-blue-700 rounded-full text-xs font-medium border border-blue-200 hover:bg-blue-50"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 bg-white border-t border-gray-200">
        <div className="max-w-md mx-auto">
          <button
            onClick={toggleListening}
            className={`w-full py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 shadow-lg transition-all ${
              isListening
                ? "bg-red-500 text-white animate-pulse"
                : "bg-gradient-to-r from-purple-500 to-violet-600 text-white"
            }`}
          >
            {isListening ? (
              <>
                <MicOff className="w-6 h-6" />
                Stop Listening
              </>
            ) : (
              <>
                <Mic className="w-6 h-6" />
                Tap to Speak
              </>
            )}
          </button>
          <p className="text-center text-sm text-gray-500 mt-3">
            Supports: English, ಕನ್ನಡ, हिन्दी, తెలుగు
          </p>
        </div>
      </div>
    </div>
  );
}
