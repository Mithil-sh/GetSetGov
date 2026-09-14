import React from "react";
import { Landmark, Volume2, VolumeX, BookOpen, RotateCcw, ShieldCheck, UserCheck } from "lucide-react";
import { UserProfile } from "../types";

interface HeaderProps {
  userProfile: UserProfile | null;
  onEditProfile: () => void;
  onGoHome?: () => void;
  autoSpeak: boolean;
  onToggleAutoSpeak: () => void;
  onOpenLegalGlossary: () => void;
  onResetChat: () => void;
  isSpeaking: boolean;
  onStopSpeaking: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  userProfile,
  onEditProfile,
  onGoHome,
  autoSpeak,
  onToggleAutoSpeak,
  onOpenLegalGlossary,
  onResetChat,
  isSpeaking,
  onStopSpeaking,
}) => {
  return (
    <header id="app-header" className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-2xs">
      {/* Indian Civic Notice & Portal Tagline */}
      <div id="civic-notice-bar" className="bg-slate-900 text-slate-200 text-xs px-4 py-1.5 flex items-center justify-between border-b border-slate-800">
        <div className="flex items-center gap-2 font-medium tracking-wide">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          <span>India Central & State Government Schemes Navigator &bull; DBT & Welfare Eligibility Guide</span>
        </div>
        <div className="hidden sm:flex items-center gap-3 text-slate-400 text-[11px]">
          <span>Supporting all 28 States & 8 UTs</span>
        </div>
      </div>

      {/* Main Header Row */}
      <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        {/* Brand & Identity */}
        <div 
          onClick={onGoHome}
          className={`flex items-center gap-3 ${onGoHome ? "cursor-pointer group" : ""}`}
          title={onGoHome ? "Return to GetSetGov Home Page" : undefined}
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-orange-600 via-amber-600 to-emerald-700 text-white flex items-center justify-center shadow-xs shrink-0 group-hover:scale-105 transition-transform">
            <Landmark className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base sm:text-lg font-black text-slate-900 leading-tight tracking-tight group-hover:text-orange-600 transition-colors">
                GetSetGov
              </h1>
              <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md bg-orange-100 text-orange-800 border border-orange-200">
                Bharat Schemes AI
              </span>
            </div>
            <p className="text-xs text-slate-500 hidden sm:block">
              Conversational guide for Central & State welfare, scholarships, subsidies & documents
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center flex-wrap gap-2">
          {/* Profile Badge / Edit */}
          {userProfile && (
            <button
              id="header-profile-btn"
              onClick={onEditProfile}
              className="flex items-center gap-1.5 text-xs font-semibold bg-orange-50 hover:bg-orange-100 text-orange-950 border border-orange-200 rounded-lg px-2.5 py-1.5 transition-colors"
              title="View and update your intake answers (State, Caste, Age, Income, Occupation)"
            >
              <UserCheck className="w-3.5 h-3.5 text-orange-600" />
              <span className="max-w-[140px] truncate">{userProfile.state}</span>
              <span className="text-orange-400">&bull;</span>
              <span>Edit</span>
            </button>
          )}

          {/* Speaking Indicator & Stop Button */}
          {isSpeaking && (
            <button
              id="stop-speaking-btn"
              onClick={onStopSpeaking}
              className="flex items-center gap-1.5 text-xs font-medium bg-amber-100 hover:bg-amber-200 text-amber-800 border border-amber-300 rounded-lg px-2.5 py-1.5 transition-colors animate-pulse"
              title="Stop speaking audio"
            >
              <VolumeX className="w-3.5 h-3.5 text-amber-700" />
              <span>Stop Voice</span>
            </button>
          )}

          {/* Voice Output Toggle */}
          <button
            id="toggle-voice-btn"
            onClick={onToggleAutoSpeak}
            className={`flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1.5 rounded-lg border transition-colors ${
              autoSpeak
                ? "bg-blue-50 text-blue-700 border-blue-300 hover:bg-blue-100"
                : "bg-slate-100 text-slate-600 border-slate-300 hover:bg-slate-200"
            }`}
            title={autoSpeak ? "Voice mode enabled (AI talks aloud)" : "Voice mode muted"}
          >
            {autoSpeak ? (
              <>
                <Volume2 className="w-3.5 h-3.5 text-blue-600" />
                <span className="hidden sm:inline">Voice: On</span>
                <span className="sm:hidden">Voice</span>
              </>
            ) : (
              <>
                <VolumeX className="w-3.5 h-3.5 text-slate-400" />
                <span className="hidden sm:inline">Voice: Muted</span>
                <span className="sm:hidden">Muted</span>
              </>
            )}
          </button>

          {/* Indian Documents & Legal Terms Button */}
          <button
            id="open-glossary-btn"
            onClick={onOpenLegalGlossary}
            className="flex items-center gap-1.5 text-xs font-semibold bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 rounded-lg px-2.5 py-1.5 transition-colors shadow-2xs"
            title="Clarify mandatory government certificates (Aadhaar DBT, Domicile, Non-Creamy Layer, EWS)"
          >
            <BookOpen className="w-3.5 h-3.5 text-indigo-600" />
            <span className="hidden sm:inline">Govt Documents</span>
          </button>

          {/* Reset Chat */}
          <button
            id="reset-chat-btn"
            onClick={onResetChat}
            className="p-1.5 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg border border-transparent hover:border-slate-300 transition-colors"
            title="Start fresh conversation"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};

