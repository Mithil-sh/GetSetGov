import React, { useState } from "react";
import { 
  Tractor, 
  GraduationCap, 
  HeartPulse, 
  Users, 
  Briefcase, 
  Home,
  Sparkles,
  ChevronRight,
  Layers
} from "lucide-react";
import { INDIAN_SCHEME_CATEGORIES } from "../data/indiaData";
import { ServiceCategory, UserProfile } from "../types";

interface TopicPillsProps {
  onSelectPrompt: (prompt: string, category: string) => void;
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
  userProfile?: UserProfile | null;
}

const ICON_MAP: Record<string, React.ReactNode> = {
  Tractor: <Tractor className="w-4 h-4 text-emerald-600" />,
  GraduationCap: <GraduationCap className="w-4 h-4 text-blue-600" />,
  HeartPulse: <HeartPulse className="w-4 h-4 text-rose-600" />,
  Users: <Users className="w-4 h-4 text-indigo-600" />,
  Briefcase: <Briefcase className="w-4 h-4 text-purple-600" />,
  Home: <Home className="w-4 h-4 text-amber-600" />,
};

export const TopicPills: React.FC<TopicPillsProps> = ({
  onSelectPrompt,
  selectedCategory,
  onSelectCategory,
  userProfile,
}) => {
  // Select initial category based on user profile if possible
  const getInitialCategory = (): ServiceCategory => {
    if (userProfile?.occupationStatus === "student") {
      return INDIAN_SCHEME_CATEGORIES.find((c) => c.id === "education") || INDIAN_SCHEME_CATEGORIES[0];
    }
    if (userProfile?.workingType === "agriculture") {
      return INDIAN_SCHEME_CATEGORIES.find((c) => c.id === "agriculture") || INDIAN_SCHEME_CATEGORIES[0];
    }
    if (userProfile?.occupationStatus === "housewife_househusband") {
      return INDIAN_SCHEME_CATEGORIES.find((c) => c.id === "women_child") || INDIAN_SCHEME_CATEGORIES[0];
    }
    return INDIAN_SCHEME_CATEGORIES[0];
  };

  const [activeCategory, setActiveCategory] = useState<ServiceCategory>(getInitialCategory());

  const handleCategoryClick = (cat: ServiceCategory) => {
    setActiveCategory(cat);
    onSelectCategory(cat.name);
  };

  return (
    <div id="civic-services-explorer" className="w-full bg-white rounded-xl border border-slate-200 p-3.5 shadow-2xs mb-3">
      <div className="flex items-center justify-between mb-2.5">
        <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-700">
          <Sparkles className="w-3.5 h-3.5 text-orange-600" />
          <span>Explore Indian Centre & State Welfare Schemes</span>
        </div>
        {userProfile && (
          <span className="text-[11px] text-orange-700 font-semibold bg-orange-50 px-2 py-0.5 rounded-md border border-orange-200">
            For {userProfile.state} &bull; {userProfile.caste}
          </span>
        )}
      </div>

      {/* Category Pills Slider */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {INDIAN_SCHEME_CATEGORIES.map((cat) => {
          const isSelected = activeCategory.id === cat.id;
          return (
            <button
              key={cat.id}
              id={`cat-btn-${cat.id}`}
              onClick={() => handleCategoryClick(cat)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all border ${
                isSelected
                  ? "bg-slate-900 text-white border-slate-900 shadow-xs"
                  : "bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200"
              }`}
            >
              <span className={isSelected ? "brightness-200" : ""}>
                {ICON_MAP[cat.iconName] || <Layers className="w-4 h-4" />}
              </span>
              <span>{cat.name}</span>
            </button>
          );
        })}
      </div>

      {/* Suggested Inquiries for Active Category */}
      <div className="mt-2.5 pt-2.5 border-t border-slate-100">
        <p className="text-xs text-slate-600 mb-2 font-medium">
          {activeCategory.description}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {activeCategory.popularInquiries.map((inquiry, idx) => (
            <button
              key={idx}
              id={`inquiry-btn-${activeCategory.id}-${idx}`}
              onClick={() => onSelectPrompt(inquiry, activeCategory.name)}
              className="text-left text-xs bg-slate-50 hover:bg-orange-50/70 hover:border-orange-300 border border-slate-200 text-slate-700 hover:text-orange-950 rounded-lg p-2.5 transition-all flex items-start justify-between gap-1.5 group"
            >
              <span className="leading-snug">{inquiry}</span>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-orange-600 shrink-0 mt-0.5 group-hover:translate-x-0.5 transition-transform" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

