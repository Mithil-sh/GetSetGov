import React from "react";
import { 
  Landmark, 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck, 
  Sparkles, 
  Users, 
  FileText, 
  MapPin, 
  Award,
  BookOpen,
  ChevronDown
} from "lucide-react";

interface HomePageProps {
  onGetStarted: () => void;
  hasExistingProfile: boolean;
  onContinueChat?: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onGetStarted,
  hasExistingProfile,
  onContinueChat,
}) => {
  const scrollToTeam = () => {
    const el = document.getElementById("our-team-section");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div id="home-page-container" className="min-h-screen bg-slate-50 flex flex-col selection:bg-orange-100 selection:text-orange-900">
      {/* Top Banner Notice */}
      <div className="bg-slate-900 text-slate-200 text-xs px-4 py-2 border-b border-slate-800">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 font-medium tracking-wide">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>Digital India Citizen Welfare & Scheme Intelligence Initiative</span>
          </div>
          <div className="hidden sm:flex items-center gap-4 text-slate-400 text-[11px]">
            <span>28 States & 8 Union Territories</span>
            <span>&bull;</span>
            <span>Direct Benefit Transfer (DBT) Ready</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <header className="relative overflow-hidden bg-gradient-to-b from-white via-orange-50/30 to-slate-50 border-b border-slate-200/80 pt-12 pb-16 sm:pt-16 sm:pb-24">
        {/* Subtle Decorative Backdrop Elements */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-orange-100/40 rounded-full blur-3xl pointer-events-none -z-10" />
        <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-emerald-100/30 rounded-full blur-3xl pointer-events-none -z-10" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-100/80 border border-orange-200/90 text-orange-900 text-xs font-bold tracking-wide uppercase shadow-2xs mb-6">
            <Landmark className="w-3.5 h-3.5 text-orange-700" />
            <span>Indian Welfare & Legal Schemes Navigator</span>
          </div>

          {/* Project Title with Distinctive Display Typography */}
          <h1 
            id="hero-project-title"
            className="text-4xl sm:text-6xl md:text-7xl font-black text-slate-900 tracking-tight leading-[1.1] mb-6 font-['Plus_Jakarta_Sans']"
          >
            GetSet<span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 via-amber-600 to-emerald-700">Gov</span>
          </h1>

          {/* Tagline */}
          <p 
            id="hero-tagline"
            className="text-lg sm:text-2xl text-slate-700 max-w-3xl mx-auto font-medium leading-relaxed mb-8"
          >
            Your Gateway to Central & State Government Welfare Schemes, Simplified.
          </p>

          <p className="text-sm sm:text-base text-slate-500 max-w-2xl mx-auto leading-normal mb-10">
            Personalized citizen assistance powered by gazette rules. Find exact schemes you qualify for across scholarships, agriculture, healthcare, housing, pensions, and MSME grants — with instant document checklists.
          </p>

          {/* Call to Action Button */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              id="get-started-btn"
              onClick={onGetStarted}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white font-bold text-base shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-3 group cursor-pointer"
            >
              <span>{hasExistingProfile ? "Re-take Questionnaire" : "Get Started"}</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>

            {hasExistingProfile && onContinueChat && (
              <button
                id="continue-chat-btn"
                onClick={onContinueChat}
                className="w-full sm:w-auto px-6 py-4 rounded-xl bg-white hover:bg-slate-50 text-slate-800 font-semibold text-base border border-slate-300 shadow-2xs transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Continue to Chat</span>
                <Sparkles className="w-4 h-4 text-orange-600" />
              </button>
            )}

            <button
              onClick={scrollToTeam}
              className="w-full sm:w-auto px-5 py-4 rounded-xl text-slate-600 hover:text-slate-900 font-medium text-sm transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>Meet Our Team</span>
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>

          {/* Quick Highlights Strip */}
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left max-w-3xl mx-auto">
            <div className="p-4 rounded-xl bg-white/90 border border-slate-200/80 shadow-2xs">
              <div className="w-8 h-8 rounded-lg bg-orange-100 text-orange-700 flex items-center justify-center mb-3">
                <MapPin className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-slate-900 text-sm mb-1">State & Central Match</h3>
              <p className="text-xs text-slate-600">Filters schemes specifically for your state and union territory.</p>
            </div>

            <div className="p-4 rounded-xl bg-white/90 border border-slate-200/80 shadow-2xs">
              <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center mb-3">
                <FileText className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-slate-900 text-sm mb-1">Document Checklists</h3>
              <p className="text-xs text-slate-600">Know beforehand which certificates and Aadhaar-DBT links are needed.</p>
            </div>

            <div className="p-4 rounded-xl bg-white/90 border border-slate-200/80 shadow-2xs">
              <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center mb-3">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-slate-900 text-sm mb-1">100% Free & Citizen-First</h3>
              <p className="text-xs text-slate-600">No agent fees or middlemen. Direct links to official portals.</p>
            </div>
          </div>
        </div>
      </header>

      {/* How It Works Section */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-xs font-bold uppercase tracking-wider text-orange-600 mb-2">
              Citizen Journey
            </h2>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              How GetSetGov Works
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="relative p-6 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="text-3xl font-black text-orange-200 mb-2">01</div>
              <h4 className="text-base font-bold text-slate-900 mb-2">Answer 7 Quick Questions</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Provide your State, Age, Gender, Caste/Category, Rural/Urban area, Income slab, and Occupation.
              </p>
            </div>

            <div className="relative p-6 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="text-3xl font-black text-amber-200 mb-2">02</div>
              <h4 className="text-base font-bold text-slate-900 mb-2">Personalized Matching</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                The engine reviews both Central schemes (PM-KISAN, Ayushman Bharat, PMAY) and your State-specific welfare schemes.
              </p>
            </div>

            <div className="relative p-6 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="text-3xl font-black text-emerald-200 mb-2">03</div>
              <h4 className="text-base font-bold text-slate-900 mb-2">Ask & Apply with Confidence</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Chat in English or regional languages, listen to speech audio, and check off document prerequisites before applying.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Team Section */}
      <section id="our-team-section" className="py-20 bg-slate-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Our Team
            </h2>
          </div>

          {/* Three Team Members */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {/* Member 1: Mithil */}
            <div 
              id="team-member-mithil"
              className="bg-white rounded-2xl border border-slate-200/90 p-8 text-center shadow-xs hover:shadow-md transition-all hover:-translate-y-1"
            >
              <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-tr from-orange-500 to-amber-500 text-white flex items-center justify-center text-2xl font-black shadow-inner mb-4">
                M
              </div>
              <h3 className="text-xl font-bold text-slate-900 tracking-tight">Mithil</h3>
            </div>

            {/* Member 2: Nishal */}
            <div 
              id="team-member-nishal"
              className="bg-white rounded-2xl border border-slate-200/90 p-8 text-center shadow-xs hover:shadow-md transition-all hover:-translate-y-1"
            >
              <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-tr from-blue-500 to-indigo-600 text-white flex items-center justify-center text-2xl font-black shadow-inner mb-4">
                N
              </div>
              <h3 className="text-xl font-bold text-slate-900 tracking-tight">Nishal</h3>
            </div>

            {/* Member 3: Shivam */}
            <div 
              id="team-member-shivam"
              className="bg-white rounded-2xl border border-slate-200/90 p-8 text-center shadow-xs hover:shadow-md transition-all hover:-translate-y-1"
            >
              <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-tr from-emerald-500 to-teal-600 text-white flex items-center justify-center text-2xl font-black shadow-inner mb-4">
                S
              </div>
              <h3 className="text-xl font-bold text-slate-900 tracking-tight">Shivam</h3>
            </div>
          </div>

          {/* Bottom Banner inside Team */}
          <div className="mt-14 max-w-2xl mx-auto p-6 rounded-2xl bg-gradient-to-r from-orange-50 via-amber-50 to-emerald-50 border border-orange-200/80 text-center">
            <h4 className="text-base font-bold text-slate-900 mb-1">
              Ready to find government schemes you are eligible for?
            </h4>
            <p className="text-xs text-slate-600 mb-4">
              It takes less than 60 seconds to complete the questionnaire and unlock tailored schemes.
            </p>
            <button
              onClick={onGetStarted}
              className="px-6 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
            >
              Get Started Now
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto bg-slate-900 text-slate-400 text-xs py-8 border-t border-slate-800">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-2 font-bold text-slate-200 text-sm">
            <Landmark className="w-4 h-4 text-orange-500" />
            <span>GetSetGov</span>
          </div>
          <p className="text-[11px] text-slate-400 max-w-lg mx-auto mb-3">
            Designed by Mithil, Nishal, and Shivam. Dedicated to Indian citizens seeking verified government welfare programs, scholarships, and statutory documentation requirements.
          </p>
          <p className="text-[10px] text-slate-500">
            Official government portals: myscheme.gov.in &bull; scholarships.gov.in &bull; pmkisan.gov.in
          </p>
        </div>
      </footer>
    </div>
  );
};
