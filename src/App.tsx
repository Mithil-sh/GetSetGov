import React, { useState, useEffect, useRef } from "react";
import { Header } from "./components/Header";
import { HomePage } from "./components/HomePage";
import { TopicPills } from "./components/TopicPills";
import { ChatMessage } from "./components/ChatMessage";
import { ChatInputBar } from "./components/ChatInputBar";
import { LegalClarifierModal } from "./components/LegalClarifierModal";
import { OnboardingModal } from "./components/OnboardingModal";
import { CitizenProfileBar } from "./components/CitizenProfileBar";
import { ChatMessageItem, LegalTerm, UserProfile } from "./types";
import { speechManager } from "./utils/speech";
import { 
  Sparkles, 
  Loader2, 
  Compass, 
  Volume2, 
  VolumeX, 
  CheckCircle2,
  FileCheck2,
  BadgeAlert,
  ArrowLeft
} from "lucide-react";

const STORAGE_KEY = "getsetgov_user_profile";

function buildWelcomeGreeting(profile: UserProfile): string {
  let occText: string = profile.occupationStatus;
  if (profile.occupationStatus === "student" && profile.studentLevel) {
    const studentMap: Record<string, string> = {
      school: "School (Up to Class 10)",
      "11th_12th": "11th & 12th (Higher Secondary)",
      undergraduate: "Undergraduate (UG)",
      postgraduate: "Postgraduate (PG)",
      phd: "PhD / Research Scholar",
    };
    occText = `Student — ${studentMap[profile.studentLevel] || profile.studentLevel}`;
  } else if (profile.occupationStatus === "working" && profile.workingType) {
    const workMap: Record<string, string> = {
      agriculture: "Agriculture (Farmer / Cultivator / Agri-worker)",
      business: "Business (MSME / Trader / Enterprise)",
      job: "Job (Salaried / Private / Govt)",
      freelancer: "Freelancer / Self-Employed / Gig Worker",
      army: "Armed Forces / Defence / Paramilitary",
      other: "Informal / Daily Wage",
    };
    occText = `Working in ${workMap[profile.workingType] || profile.workingType}`;
  } else if (profile.occupationStatus === "housewife_househusband") {
    occText = "Housewife / Househusband (Homemaker)";
  } else if (profile.occupationStatus === "unemployed") {
    occText = "Unemployed (Job Seeker)";
  } else if (profile.occupationStatus === "retired") {
    occText = "Retired Senior Citizen";
  }

  return `### Namaste! Welcome to GetSetGov
I have loaded your profile details:

- **State / UT:** ${profile.state}
- **Age:** ${profile.age} years old
- **Gender:** ${profile.gender || "Not specified"}
- **Category:** ${profile.caste}
- **Living Area:** ${profile.areaType}
- **Annual Family Income:** ${profile.annualFamilyIncome.split("—")[0].trim()}
- **Status / Occupation:** ${occText}

---

### Recommended First Questions for You:
1. **"What top Central & ${profile.state} government schemes am I eligible for right now?"**
2. **"Which scholarships, fee concessions, or financial subsidies can I apply for with my family income?"**
3. **"What mandatory documents (Aadhaar-DBT, Domicile, Caste, Income Certificate) do I need?"**

Ask me anything about Indian schemes, eligibility rules, application portals (myscheme.gov.in, NSP, state e-district), or click any topic above to explore!`;
}

export default function App() {
  // Load saved profile or initialize as null
  const [userProfile, setUserProfile] = useState<UserProfile | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // ignore
    }
    return null;
  });

  // Current main view: "home" or "app"
  const [currentView, setCurrentView] = useState<"home" | "app">("home");

  // Modal opens when user initiates questionnaire
  const [isOnboardingOpen, setIsOnboardingOpen] = useState<boolean>(false);

  const [messages, setMessages] = useState<ChatMessageItem[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed: UserProfile = JSON.parse(saved);
        return [
          {
            id: "initial-msg",
            role: "assistant",
            text: buildWelcomeGreeting(parsed),
            timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
            jurisdiction: `${parsed.state} & Central Govt`,
          },
        ];
      } catch {
        // fallback
      }
    }
    return [
      {
        id: "initial-msg",
        role: "assistant",
        text: `### Namaste! Welcome to GetSetGov
Your personal citizen navigator for **Indian Central & State Government Schemes, Scholarships, Subsidies, and Statutory Documentation**.

Please complete the quick intake questionnaire to unlock personalized scheme eligibility based on your State, Age, Social Category, Income, and Occupation.`,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        jurisdiction: "All India & States",
      },
    ];
  });

  const [selectedCategory, setSelectedCategory] = useState<string>("All Schemes");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [autoSpeak, setAutoSpeak] = useState<boolean>(false);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [currentlySpeakingId, setCurrentlySpeakingId] = useState<string | null>(null);
  const [isLegalModalOpen, setIsLegalModalOpen] = useState<boolean>(false);
  const [showExplorer, setShowExplorer] = useState<boolean>(true);

  const chatBottomRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  // Clean up speech on unmount
  useEffect(() => {
    return () => {
      speechManager.stopSpeaking();
    };
  }, []);

  const handleProfileComplete = (profile: UserProfile) => {
    setUserProfile(profile);
    setIsOnboardingOpen(false);
    setCurrentView("app");
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // ignore
    }

    // Refresh conversation greeting with personalized details
    const newGreeting: ChatMessageItem = {
      id: `welcome-${Date.now()}`,
      role: "assistant",
      text: buildWelcomeGreeting(profile),
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      jurisdiction: `${profile.state} & Central Govt`,
    };
    setMessages([newGreeting]);
  };

  const handleSpeak = (text: string, messageId: string) => {
    setIsSpeaking(true);
    setCurrentlySpeakingId(messageId);
    speechManager.speakText(text, {
      onStart: () => {
        setIsSpeaking(true);
        setCurrentlySpeakingId(messageId);
      },
      onEnd: () => {
        setIsSpeaking(false);
        setCurrentlySpeakingId(null);
      },
      onError: () => {
        setIsSpeaking(false);
        setCurrentlySpeakingId(null);
      },
    });
  };

  const handleStopSpeaking = () => {
    speechManager.stopSpeaking();
    setIsSpeaking(false);
    setCurrentlySpeakingId(null);
  };

  const handleToggleAutoSpeak = () => {
    if (autoSpeak && isSpeaking) {
      handleStopSpeaking();
    }
    setAutoSpeak((prev) => !prev);
  };

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;

    if (isSpeaking) {
      handleStopSpeaking();
    }

    const stateLabel = userProfile ? `${userProfile.state} & Centre` : "India";
    const userMessageId = `user-${Date.now()}`;
    const userMessage: ChatMessageItem = {
      id: userMessageId,
      role: "user",
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      jurisdiction: stateLabel,
      category: selectedCategory,
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const historyPayload = messages.map((m) => ({
        role: m.role,
        text: m.text,
      }));

      // Attempt request with automatic retry if first attempt hits transient error
      let res: Response | null = null;
      let lastErr: any = null;

      for (let attempt = 1; attempt <= 2; attempt++) {
        try {
          res = await fetch("/api/chat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              message: text,
              history: historyPayload,
              userProfile,
              category: selectedCategory,
            }),
          });

          if (res.ok) {
            break;
          } else if (attempt === 1) {
            // Wait 800ms before retrying once
            await new Promise((resolve) => setTimeout(resolve, 800));
          }
        } catch (fetchErr) {
          lastErr = fetchErr;
          if (attempt === 1) {
            await new Promise((resolve) => setTimeout(resolve, 800));
          }
        }
      }

      if (!res || !res.ok) {
        let errMessage = "Server could not process request.";
        if (res) {
          const errData = await res.json().catch(() => ({}));
          errMessage = errData.error || `Server responded with ${res.status}`;
        } else if (lastErr) {
          errMessage = lastErr.message || "Network request failed.";
        }
        throw new Error(errMessage);
      }

      const data = await res.json();
      const replyText = data.reply || "I could not retrieve scheme information. Please try again.";

      const assistantMessageId = `assistant-${Date.now()}`;
      const assistantMessage: ChatMessageItem = {
        id: assistantMessageId,
        role: "assistant",
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        jurisdiction: stateLabel,
        category: selectedCategory,
      };

      setMessages((prev) => [...prev, assistantMessage]);

      if (autoSpeak) {
        handleSpeak(replyText, assistantMessageId);
      }
    } catch (error: any) {
      console.error("Chat failure:", error);
      const errorMessage: ChatMessageItem = {
        id: `error-${Date.now()}`,
        role: "assistant",
        text: `### Notice: Unable to Complete Request\nI encountered an issue retrieving the scheme details: "${error?.message || "Unknown error"}".\n\nPlease check your internet connection and submit your question again.`,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        jurisdiction: stateLabel,
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectPrompt = (prompt: string, category: string) => {
    setSelectedCategory(category);
    handleSendMessage(prompt);
  };

  const handleSelectLegalTerm = (term: LegalTerm) => {
    const stateName = userProfile?.state || "India";
    const prompt = `Can you explain the official requirements, issuing authority, and application process for "${term.term}" in ${stateName}? What common errors or rejections should citizens avoid?`;
    handleSendMessage(prompt);
  };

  const handleResetChat = () => {
    handleStopSpeaking();
    if (userProfile) {
      setMessages([
        {
          id: `msg-${Date.now()}`,
          role: "assistant",
          text: buildWelcomeGreeting(userProfile),
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          jurisdiction: `${userProfile.state} & Central Govt`,
        },
      ]);
    } else {
      setIsOnboardingOpen(true);
    }
  };

  if (currentView === "home") {
    return (
      <div id="getsetgov-root">
        <HomePage
          onGetStarted={() => setIsOnboardingOpen(true)}
          hasExistingProfile={Boolean(userProfile)}
          onContinueChat={() => setCurrentView("app")}
        />

        {/* Questionnaire Modal on top of HomePage */}
        <OnboardingModal
          isOpen={isOnboardingOpen}
          initialProfile={userProfile}
          onComplete={handleProfileComplete}
          isEditing={Boolean(userProfile)}
          onCancel={() => {
            setIsOnboardingOpen(false);
          }}
        />
      </div>
    );
  }

  return (
    <div id="getsetgov-app" className="min-h-screen flex flex-col bg-slate-100 text-slate-900 font-sans">
      {/* Top Navigation Header */}
      <Header
        userProfile={userProfile}
        onEditProfile={() => setIsOnboardingOpen(true)}
        onGoHome={() => setCurrentView("home")}
        autoSpeak={autoSpeak}
        onToggleAutoSpeak={handleToggleAutoSpeak}
        onOpenLegalGlossary={() => setIsLegalModalOpen(true)}
        onResetChat={handleResetChat}
        isSpeaking={isSpeaking}
        onStopSpeaking={handleStopSpeaking}
      />

      {/* Main Content Area */}
      <main id="chat-main-container" className="flex-1 max-w-5xl w-full mx-auto p-3 sm:p-5 flex flex-col">
        {/* Active Citizen Profile Bar */}
        {userProfile && (
          <div className="mb-2">
            <div className="flex items-center justify-between mb-1.5 px-1">
              <button
                onClick={() => setCurrentView("home")}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-orange-600 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Home Page & Team</span>
              </button>
            </div>
            <CitizenProfileBar
              profile={userProfile}
              onEditProfile={() => setIsOnboardingOpen(true)}
            />
          </div>
        )}

        {/* Toggleable Indian Scheme Quick Explorer */}
        <div className="mb-1">
          <div className="flex items-center justify-between mb-2 px-1">
            <button
              onClick={() => setShowExplorer(!showExplorer)}
              className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-orange-950 transition-colors"
            >
              <Compass className="w-3.5 h-3.5 text-orange-600" />
              <span>{showExplorer ? "Hide Quick Scheme Categories" : "Show Quick Scheme Categories"}</span>
            </button>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span>Jurisdiction: <strong className="text-slate-800">{userProfile?.state || "All India"} & Central Govt</strong></span>
            </div>
          </div>

          {showExplorer && (
            <TopicPills
              onSelectPrompt={handleSelectPrompt}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              userProfile={userProfile}
            />
          )}
        </div>

        {/* Message Thread Box */}
        <div
          id="messages-thread"
          className="flex-1 bg-white/80 backdrop-blur-xs rounded-2xl border border-slate-200/90 p-4 sm:p-6 overflow-y-auto shadow-xs min-h-[360px]"
        >
          {messages.map((msg) => (
            <ChatMessage
              key={msg.id}
              message={msg}
              isSpeaking={isSpeaking}
              onSpeak={handleSpeak}
              onStopSpeaking={handleStopSpeaking}
              currentlySpeakingId={currentlySpeakingId}
            />
          ))}

          {/* Loading Indicator */}
          {isLoading && (
            <div id="loading-indicator" className="flex items-center gap-3 my-4 p-4 rounded-xl bg-white border border-orange-200 shadow-2xs max-w-md animate-fadeIn">
              <div className="w-7 h-7 rounded-lg bg-orange-50 text-orange-600 flex items-center justify-center shrink-0">
                <Loader2 className="w-4 h-4 animate-spin text-orange-600" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-800">
                  Verifying Central & {userProfile?.state || "State"} Scheme Gazettes...
                </p>
                <p className="text-[11px] text-slate-500">
                  Matching criteria for {userProfile?.caste || "General"} &bull; {userProfile?.occupationStatus || "Citizen"} &bull; Income limits & checklists.
                </p>
              </div>
            </div>
          )}

          <div ref={chatBottomRef} />
        </div>
      </main>

      {/* Floating Active Voice Banner if speaking */}
      {isSpeaking && (
        <aside
          id="active-speech-banner"
          aria-label="Active speech reading"
          className="bg-slate-900 text-white px-4 py-2 flex items-center justify-between text-xs sticky bottom-16 sm:bottom-20 z-20 shadow-md border-t border-slate-700 mx-4 max-w-4xl self-center rounded-xl mb-2"
        >
          <div className="flex items-center gap-2">
            <Volume2 className="w-4 h-4 text-emerald-400 animate-pulse" />
            <span className="font-medium">GetSetGov is reading the scheme guidance aloud...</span>
          </div>
          <button
            onClick={handleStopSpeaking}
            className="flex items-center gap-1 bg-slate-800 hover:bg-slate-700 text-slate-200 px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors border border-slate-600"
          >
            <VolumeX className="w-3.5 h-3.5" />
            <span>Stop Audio</span>
          </button>
        </aside>
      )}

      {/* Chat Input Bar */}
      <ChatInputBar
        onSendMessage={handleSendMessage}
        isLoading={isLoading}
        isSpeaking={isSpeaking}
      />

      {/* Mandatory Onboarding / Intake Modal */}
      <OnboardingModal
        isOpen={isOnboardingOpen}
        initialProfile={userProfile}
        onComplete={handleProfileComplete}
        isEditing={Boolean(userProfile)}
        onCancel={() => {
          if (userProfile) {
            setIsOnboardingOpen(false);
          }
        }}
      />

      {/* Indian Document & Legal Term Clarifier Modal */}
      <LegalClarifierModal
        isOpen={isLegalModalOpen}
        onClose={() => setIsLegalModalOpen(false)}
        onSelectTerm={handleSelectLegalTerm}
      />
    </div>
  );
}
