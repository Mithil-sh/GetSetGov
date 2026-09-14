import React from "react";
import { UserProfile } from "../types";
import { 
  MapPin, 
  User, 
  UserCheck,
  Users, 
  Home, 
  IndianRupee, 
  Briefcase, 
  GraduationCap, 
  Edit3, 
  Sparkles 
} from "lucide-react";

interface CitizenProfileBarProps {
  profile: UserProfile;
  onEditProfile: () => void;
}

export const CitizenProfileBar: React.FC<CitizenProfileBarProps> = ({
  profile,
  onEditProfile,
}) => {
  const getOccupationLabel = () => {
    if (profile.occupationStatus === "student" && profile.studentLevel) {
      const map: Record<string, string> = {
        school: "School (Up to 10th)",
        "11th_12th": "11th & 12th",
        undergraduate: "Undergraduate (UG)",
        postgraduate: "Postgraduate (PG)",
        phd: "PhD / Research",
      };
      return `Student: ${map[profile.studentLevel] || profile.studentLevel}`;
    }
    if (profile.occupationStatus === "working" && profile.workingType) {
      const map: Record<string, string> = {
        agriculture: "Farmer / Agriculture",
        business: "Business / MSME",
        job: "Salaried Job",
        freelancer: "Freelancer / Gig",
        army: "Armed Forces / Defence",
        other: "Working (Other)",
      };
      return `Working: ${map[profile.workingType] || profile.workingType}`;
    }
    if (profile.occupationStatus === "housewife_househusband") {
      return "Housewife / Househusband";
    }
    if (profile.occupationStatus === "unemployed") {
      return "Unemployed (Job Seeker)";
    }
    if (profile.occupationStatus === "retired") {
      return "Retired Senior";
    }
    return "Citizen";
  };

  return (
    <div
      id="citizen-profile-bar"
      className="w-full bg-gradient-to-r from-orange-50/90 via-white to-emerald-50/90 border border-slate-200/90 rounded-xl p-3 shadow-2xs mb-3 flex flex-wrap items-center justify-between gap-2.5"
    >
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-orange-600 text-white flex items-center justify-center shrink-0 shadow-xs">
          <User className="w-4 h-4" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-900">Your Active Citizen Profile</span>
            <span className="text-[10px] font-semibold px-2 py-0.2 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300 flex items-center gap-1">
              <Sparkles className="w-2.5 h-2.5 text-emerald-600" />
              <span>AI Schemes Personalized</span>
            </span>
          </div>
          <div className="flex items-center flex-wrap gap-1.5 mt-1 text-[11px] text-slate-700 font-medium">
            <span className="inline-flex items-center gap-1 bg-white border border-slate-200 px-2 py-0.5 rounded-md shadow-2xs">
              <MapPin className="w-3 h-3 text-orange-600" />
              <strong>{profile.state}</strong>
            </span>
            <span className="inline-flex items-center gap-1 bg-white border border-slate-200 px-2 py-0.5 rounded-md shadow-2xs">
              <span>{profile.age} yrs</span>
            </span>
            {profile.gender && (
              <span className="inline-flex items-center gap-1 bg-white border border-slate-200 px-2 py-0.5 rounded-md shadow-2xs text-rose-700">
                <UserCheck className="w-3 h-3 text-rose-600" />
                <span>{profile.gender}</span>
              </span>
            )}
            <span className="inline-flex items-center gap-1 bg-white border border-slate-200 px-2 py-0.5 rounded-md shadow-2xs">
              <Users className="w-3 h-3 text-indigo-600" />
              <span>{profile.caste}</span>
            </span>
            <span className="inline-flex items-center gap-1 bg-white border border-slate-200 px-2 py-0.5 rounded-md shadow-2xs">
              <Home className="w-3 h-3 text-emerald-600" />
              <span>{profile.areaType}</span>
            </span>
            <span className="inline-flex items-center gap-1 bg-white border border-slate-200 px-2 py-0.5 rounded-md shadow-2xs">
              <IndianRupee className="w-3 h-3 text-amber-600" />
              <span>{profile.annualFamilyIncome.split("—")[0].trim()}</span>
            </span>
            <span className="inline-flex items-center gap-1 bg-white border border-slate-200 px-2 py-0.5 rounded-md shadow-2xs text-purple-700 font-semibold">
              {profile.occupationStatus === "student" ? (
                <GraduationCap className="w-3 h-3 text-purple-600" />
              ) : (
                <Briefcase className="w-3 h-3 text-purple-600" />
              )}
              <span>{getOccupationLabel()}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Edit Profile Button */}
      <button
        id="edit-profile-btn"
        onClick={onEditProfile}
        className="flex items-center gap-1.5 text-xs font-semibold bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 hover:border-slate-400 px-3 py-1.5 rounded-lg shadow-2xs transition-colors shrink-0"
        title="Change your state, age, caste, income or occupation"
      >
        <Edit3 className="w-3.5 h-3.5 text-orange-600" />
        <span>Change Answers</span>
      </button>
    </div>
  );
};
