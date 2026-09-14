import React, { useState } from "react";
import { 
  INDIAN_STATES_AND_UTS, 
  GENDER_OPTIONS,
  CASTE_CATEGORIES, 
  AREA_TYPES, 
  INCOME_SLABS, 
  OCCUPATION_OPTIONS, 
  STUDENT_LEVEL_OPTIONS, 
  WORKING_TYPE_OPTIONS 
} from "../data/indiaData";
import { 
  UserProfile, 
  GenderOption,
  CasteCategory, 
  AreaType, 
  OccupationStatus, 
  StudentLevel, 
  WorkingType 
} from "../types";
import { 
  Landmark, 
  Sparkles, 
  UserCheck, 
  MapPin, 
  Calendar, 
  Users, 
  Home, 
  IndianRupee, 
  Briefcase, 
  GraduationCap, 
  Check, 
  ArrowRight,
  ShieldCheck,
  Info
} from "lucide-react";

interface OnboardingModalProps {
  isOpen: boolean;
  initialProfile?: UserProfile | null;
  onComplete: (profile: UserProfile) => void;
  onCancel?: () => void;
  isEditing?: boolean;
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({
  isOpen,
  initialProfile,
  onComplete,
  onCancel,
  isEditing = false,
}) => {
  const [state, setState] = useState<string>(initialProfile?.state || "Maharashtra");
  const [age, setAge] = useState<string | number>(initialProfile?.age || "22");
  const [gender, setGender] = useState<GenderOption>(initialProfile?.gender || "Female");
  const [caste, setCaste] = useState<CasteCategory>(initialProfile?.caste || "General");
  const [areaType, setAreaType] = useState<AreaType>(initialProfile?.areaType || "Urban");
  const [annualFamilyIncome, setAnnualFamilyIncome] = useState<string>(
    initialProfile?.annualFamilyIncome || INCOME_SLABS[1].label
  );
  const [occupationStatus, setOccupationStatus] = useState<OccupationStatus>(
    initialProfile?.occupationStatus || "student"
  );
  const [studentLevel, setStudentLevel] = useState<StudentLevel>(
    initialProfile?.studentLevel || "undergraduate"
  );
  const [workingType, setWorkingType] = useState<WorkingType>(
    initialProfile?.workingType || "job"
  );

  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!state) {
      setErrorMsg("Please select your State or Union Territory.");
      return;
    }
    const ageNum = Number(age);
    if (!age || isNaN(ageNum) || ageNum < 1 || ageNum > 120) {
      setErrorMsg("Please enter a valid age (between 1 and 120).");
      return;
    }

    const profile: UserProfile = {
      state,
      age: ageNum,
      gender,
      caste,
      areaType,
      annualFamilyIncome,
      occupationStatus,
      studentLevel: occupationStatus === "student" ? studentLevel : undefined,
      workingType: occupationStatus === "working" ? workingType : undefined,
    };

    onComplete(profile);
  };

  return (
    <div
      id="onboarding-modal-overlay"
      className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
    >
      <div
        id="onboarding-modal-card"
        className="bg-white rounded-2xl max-w-2xl w-full my-auto shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]"
      >
        {/* Tricolor Header Banner */}
        <div className="h-1.5 w-full bg-gradient-to-r from-orange-500 via-white to-emerald-600" />

        {/* Modal Top Branding */}
        <div className="p-4 sm:p-6 bg-slate-900 text-white flex items-start justify-between border-b border-slate-800">
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-amber-500 to-orange-600 text-white flex items-center justify-center shadow-md shrink-0 mt-0.5">
              <Landmark className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg sm:text-xl font-extrabold tracking-tight">GetSetGov</h2>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  Citizen Scheme Navigator
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                Answer these simple questions to let our AI identify all applicable Central & State government schemes, scholarships, subsidies, and legal documentation for you.
              </p>
            </div>
          </div>
          {isEditing && onCancel && (
            <button
              onClick={onCancel}
              type="button"
              className="text-xs text-slate-400 hover:text-white px-2 py-1 rounded-md border border-slate-700 hover:bg-slate-800 transition-colors"
            >
              Close
            </button>
          )}
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="overflow-y-auto p-4 sm:p-6 space-y-5 text-slate-800">
          {errorMsg && (
            <div className="p-3 text-xs bg-rose-50 text-rose-800 border border-rose-200 rounded-xl flex items-center gap-2">
              <Info className="w-4 h-4 text-rose-600 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Question 1 & 2: State and Age */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {/* State */}
            <div className="sm:col-span-2">
              <label htmlFor="user-state-select" className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-orange-600" />
                <span>1. State / Union Territory</span>
              </label>
              <select
                id="user-state-select"
                value={state}
                onChange={(e) => setState(e.target.value)}
                className="w-full text-xs font-medium bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                {INDIAN_STATES_AND_UTS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              <span className="text-[11px] text-slate-400 mt-0.5 block">
                Unlocks your state-specific welfare & scholarship schemes
              </span>
            </div>

            {/* Age */}
            <div>
              <label htmlFor="user-age-input" className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-blue-600" />
                <span>2. Age (Years)</span>
              </label>
              <input
                id="user-age-input"
                type="number"
                min={1}
                max={120}
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="e.g. 21"
                className="w-full text-xs font-medium bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
              <span className="text-[11px] text-slate-400 mt-0.5 block">
                Determines age-specific benefits
              </span>
            </div>
          </div>

          {/* Question 3: Gender */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
              <UserCheck className="w-3.5 h-3.5 text-rose-600" />
              <span>3. Gender</span>
            </label>
            <div className="grid grid-cols-3 gap-2">
              {GENDER_OPTIONS.map((g) => {
                const isSelected = gender === g.id;
                return (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setGender(g.id)}
                    className={`p-2.5 rounded-xl border text-left transition-all ${
                      isSelected
                        ? "bg-rose-50 border-rose-600 text-rose-950 ring-1 ring-rose-600 shadow-xs"
                        : "bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-700"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold">{g.label}</span>
                      {isSelected && <Check className="w-3.5 h-3.5 text-rose-600" />}
                    </div>
                    <span className="text-[10px] text-slate-500 block leading-tight mt-1 line-clamp-2">
                      {g.id === "Female"
                        ? "Women-centric & maternal schemes"
                        : g.id === "Male"
                        ? "Individual & enterprise schemes"
                        : "SMILE & transgender benefits"}
                    </span>
                  </button>
                );
              })}
            </div>
            <span className="text-[11px] text-slate-400 mt-1 block">
              Essential for unlocking women-specific programs (Ladli Behna, PMMVY, Sukanya Samriddhi) or transgender welfare initiatives.
            </span>
          </div>

          {/* Question 4: Caste / Social Category */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-indigo-600" />
              <span>4. Social Category / Caste</span>
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {CASTE_CATEGORIES.map((cat) => {
                const isSelected = caste === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCaste(cat.id)}
                    className={`p-2.5 rounded-xl border text-left transition-all ${
                      isSelected
                        ? "bg-indigo-50 border-indigo-600 text-indigo-950 ring-1 ring-indigo-600 shadow-xs"
                        : "bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-700"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold">{cat.id}</span>
                      {isSelected && <Check className="w-3.5 h-3.5 text-indigo-600" />}
                    </div>
                    <span className="text-[10px] text-slate-500 block leading-tight mt-1">
                      {cat.id === "General" ? "Open" : cat.id}
                    </span>
                  </button>
                );
              })}
            </div>
            <span className="text-[11px] text-slate-400 mt-1 block">
              Used strictly to identify targeted reservation quotas, fee waivers, and central scholarships.
            </span>
          </div>

          {/* Question 5: Rural / Urban */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
              <Home className="w-3.5 h-3.5 text-emerald-600" />
              <span>5. Living Locality (Rural / Urban)</span>
            </label>
            <div className="grid grid-cols-2 gap-3">
              {AREA_TYPES.map((area) => {
                const isSelected = areaType === area.id;
                return (
                  <button
                    key={area.id}
                    type="button"
                    onClick={() => setAreaType(area.id)}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      isSelected
                        ? "bg-emerald-50 border-emerald-600 text-emerald-950 ring-1 ring-emerald-600 shadow-xs"
                        : "bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-700"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold">{area.label}</span>
                      {isSelected && <Check className="w-4 h-4 text-emerald-600" />}
                    </div>
                    <span className="text-[11px] text-slate-500 block mt-1">
                      {area.description}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Question 6: Annual Family Income */}
          <div>
            <label htmlFor="user-income-select" className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1.5">
              <IndianRupee className="w-3.5 h-3.5 text-amber-600" />
              <span>6. Annual Family Income</span>
            </label>
            <select
              id="user-income-select"
              value={annualFamilyIncome}
              onChange={(e) => setAnnualFamilyIncome(e.target.value)}
              className="w-full text-xs font-medium bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500"
            >
              {INCOME_SLABS.map((slab) => (
                <option key={slab.id} value={slab.label}>
                  {slab.label} — ({slab.note})
                </option>
              ))}
            </select>
            <span className="text-[11px] text-slate-400 mt-0.5 block">
              Directly determines BPL subsidies, EWS ceilings, and full scholarship eligibility
            </span>
          </div>

          {/* Question 7: Occupation / Status */}
          <div className="pt-2 border-t border-slate-200">
            <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
              <Briefcase className="w-3.5 h-3.5 text-purple-600" />
              <span>7. Current Status / Occupation</span>
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {OCCUPATION_OPTIONS.map((occ) => {
                const isSelected = occupationStatus === occ.id;
                return (
                  <button
                    key={occ.id}
                    type="button"
                    onClick={() => setOccupationStatus(occ.id)}
                    className={`p-2.5 rounded-xl border text-left transition-all ${
                      isSelected
                        ? "bg-purple-50 border-purple-600 text-purple-950 ring-1 ring-purple-600 shadow-xs"
                        : "bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-700"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold">{occ.label}</span>
                      {isSelected && <Check className="w-3.5 h-3.5 text-purple-600" />}
                    </div>
                    <span className="text-[10px] text-slate-500 block leading-tight mt-1">
                      {occ.hint}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Conditional Question 7: If Student */}
          {occupationStatus === "student" && (
            <div className="p-3.5 bg-blue-50/70 border border-blue-200 rounded-xl animate-fadeIn">
              <label className="block text-xs font-bold text-blue-950 mb-1.5 flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-blue-600" />
                <span>Education Level (Select your current study)</span>
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {STUDENT_LEVEL_OPTIONS.map((st) => {
                  const isSelected = studentLevel === st.id;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => setStudentLevel(st.id)}
                      className={`p-2 rounded-lg border text-left text-xs font-medium transition-all flex items-center justify-between ${
                        isSelected
                          ? "bg-blue-600 text-white border-blue-600 shadow-xs"
                          : "bg-white text-slate-700 border-blue-200 hover:bg-blue-100/50"
                      }`}
                    >
                      <span>{st.label}</span>
                      {isSelected && <Check className="w-3.5 h-3.5 text-white shrink-0" />}
                    </button>
                  );
                })}
              </div>
              <span className="text-[11px] text-blue-700 mt-1.5 block">
                Unlocks Pre-Matric, Post-Matric, Higher Education loans, and AICTE/UGC research fellowships.
              </span>
            </div>
          )}

          {/* Conditional Question 7: If Working */}
          {occupationStatus === "working" && (
            <div className="p-3.5 bg-emerald-50/70 border border-emerald-200 rounded-xl animate-fadeIn">
              <label className="block text-xs font-bold text-emerald-950 mb-1.5 flex items-center gap-1.5">
                <Briefcase className="w-4 h-4 text-emerald-600" />
                <span>Working Sector (Select your employment type)</span>
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {WORKING_TYPE_OPTIONS.map((wt) => {
                  const isSelected = workingType === wt.id;
                  return (
                    <button
                      key={wt.id}
                      type="button"
                      onClick={() => setWorkingType(wt.id)}
                      className={`p-2 rounded-lg border text-left text-xs font-medium transition-all flex items-center justify-between ${
                        isSelected
                          ? "bg-emerald-600 text-white border-emerald-600 shadow-xs"
                          : "bg-white text-slate-700 border-emerald-200 hover:bg-emerald-100/50"
                      }`}
                    >
                      <span>{wt.label}</span>
                      {isSelected && <Check className="w-3.5 h-3.5 text-white shrink-0" />}
                    </button>
                  );
                })}
              </div>
              <span className="text-[11px] text-emerald-700 mt-1.5 block">
                Matches you with PM-KISAN, MSME Mudra loans, PMEGP subsidies, E-Shram, or Defence welfare.
              </span>
            </div>
          )}

          {/* Submit Button Bar */}
          <div className="pt-3 border-t border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Your profile is kept locally in your browser.</span>
            </div>
            <button
              id="complete-onboarding-btn"
              type="submit"
              className="flex items-center gap-2 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-xl shadow-md transition-all active:scale-95"
            >
              <span>{isEditing ? "Save & Update Schemes" : "Enter Chat & Find My Schemes"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
