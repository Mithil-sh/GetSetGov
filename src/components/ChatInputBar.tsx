import React, { useState, useEffect, useRef } from "react";
import { Send, Mic, MicOff, AlertCircle, Loader2 } from "lucide-react";
import { createSpeechRecognition } from "../utils/speech";

interface ChatInputBarProps {
  onSendMessage: (message: string) => void;
  isLoading: boolean;
  isSpeaking: boolean;
}

export const ChatInputBar: React.FC<ChatInputBarProps> = ({
  onSendMessage,
  isLoading,
  isSpeaking,
}) => {
  const [inputText, setInputText] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [speechError, setSpeechError] = useState<string | null>(null);
  const recognitionRef = useRef<any>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // ignore
        }
      }
    };
  }, []);

  const handleToggleVoiceInput = () => {
    if (isListening) {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // ignore
        }
      }
      setIsListening(false);
      return;
    }

    setSpeechError(null);
    const recognition = createSpeechRecognition(
      (transcript, isFinal) => {
        setInputText(transcript);
        if (isFinal) {
          setIsListening(false);
        }
      },
      () => {
        setIsListening(false);
      },
      (error) => {
        setIsListening(false);
        setSpeechError(error);
        setTimeout(() => setSpeechError(null), 4000);
      }
    );

    if (recognition) {
      recognitionRef.current = recognition;
      try {
        recognition.start();
        setIsListening(true);
      } catch (err: any) {
        setSpeechError("Could not access microphone.");
        setIsListening(false);
      }
    }
  };

  const handleSend = () => {
    if (!inputText.trim() || isLoading) return;
    const msg = inputText.trim();
    setInputText("");
    onSendMessage(msg);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div id="chat-input-container" className="w-full bg-white border-t border-slate-200 p-3 sm:p-4 shadow-lg">
      <div className="max-w-4xl mx-auto">
        {/* Error notification if mic fails */}
        {speechError && (
          <div className="mb-2 flex items-center gap-1.5 text-xs text-amber-800 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-lg">
            <AlertCircle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
            <span>{speechError}</span>
          </div>
        )}

        {/* Listening Active Banner */}
        {isListening && (
          <div className="mb-2 flex items-center justify-between text-xs bg-rose-50 text-rose-800 border border-rose-200 px-3 py-1.5 rounded-lg animate-pulse">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-600 animate-ping" />
              <span className="font-semibold">Listening to your voice... Speak your legal or civic question now.</span>
            </div>
            <button
              onClick={handleToggleVoiceInput}
              className="text-[11px] font-bold text-rose-700 underline hover:text-rose-900"
            >
              Cancel
            </button>
          </div>
        )}

        {/* Input Form Box */}
        <div className="relative flex items-end gap-2 bg-slate-50 border border-slate-300 rounded-2xl p-2 focus-within:ring-2 focus-within:ring-blue-600 focus-within:bg-white focus-within:border-transparent transition-all">
          {/* Microphone Voice Input Button */}
          <button
            id="mic-input-btn"
            type="button"
            onClick={handleToggleVoiceInput}
            className={`p-2.5 rounded-xl transition-all shrink-0 ${
              isListening
                ? "bg-rose-600 text-white shadow-md animate-pulse"
                : "bg-white hover:bg-slate-200 text-slate-700 border border-slate-200"
            }`}
            title={isListening ? "Stop listening" : "Talk: Click to speak your question"}
          >
            {isListening ? (
              <MicOff className="w-4 h-4" />
            ) : (
              <Mic className="w-4 h-4 text-blue-600" />
            )}
          </button>

          {/* Text Area */}
          <textarea
            ref={inputRef}
            id="chat-textarea"
            rows={1}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={
              isListening
                ? "Listening... Speak your Indian scheme, scholarship, or certificate question now"
                : "Ask about PM-KISAN, State Scholarships, Ayushman Bharat, PMAY, Mudra Loans, OBC-NCL, EWS..."
            }
            className="w-full text-xs sm:text-sm bg-transparent border-none resize-none focus:outline-none max-h-32 min-h-[38px] py-2 text-slate-800 placeholder:text-slate-400"
          />

          {/* Send Button */}
          <button
            id="send-message-btn"
            type="button"
            onClick={handleSend}
            disabled={!inputText.trim() || isLoading}
            className={`p-2.5 rounded-xl transition-all shrink-0 flex items-center justify-center ${
              inputText.trim() && !isLoading
                ? "bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white shadow-xs"
                : "bg-slate-200 text-slate-400 cursor-not-allowed"
            }`}
            title="Send inquiry"
          >
            {isLoading ? (
              <Loader2 className="w-4 h-4 animate-spin text-slate-500" />
            ) : (
              <Send className="w-4 h-4" />
            )}
          </button>
        </div>

        {/* Footer Subtext */}
        <div className="flex items-center justify-between mt-2 text-[11px] text-slate-400 px-1">
          <div className="flex items-center gap-1.5">
            <span>Press <kbd className="px-1 py-0.5 bg-slate-100 border border-slate-200 rounded text-[10px] text-slate-600">Enter</kbd> to send</span>
            <span>&bull;</span>
            <span>Click <kbd className="px-1 py-0.5 bg-slate-100 border border-slate-200 rounded text-[10px] text-slate-600">Mic</kbd> to talk</span>
          </div>
          <span>Confidential citizen navigation</span>
        </div>
      </div>
    </div>
  );
};
