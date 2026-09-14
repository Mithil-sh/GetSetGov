import React, { useState } from "react";
import { X, Search, BookOpen, ArrowRight, ShieldCheck } from "lucide-react";
import { INDIAN_LEGAL_TERMS } from "../data/indiaData";
import { LegalTerm } from "../types";

interface LegalClarifierModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectTerm: (term: LegalTerm) => void;
}

export const LegalClarifierModal: React.FC<LegalClarifierModalProps> = ({
  isOpen,
  onClose,
  onSelectTerm,
}) => {
  const [searchQuery, setSearchQuery] = useState("");

  if (!isOpen) return null;

  const filteredTerms = INDIAN_LEGAL_TERMS.filter(
    (t) =>
      t.term.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.plainMeaning.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.context.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div
      id="legal-clarifier-overlay"
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div
        id="legal-clarifier-modal"
        className="bg-white rounded-2xl max-w-2xl w-full max-h-[85vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden"
      >
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-orange-100 text-orange-700 flex items-center justify-center">
              <BookOpen className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Indian Government Documents & Legal Terminology Clarifier
              </h2>
              <p className="text-xs text-slate-500">
                Plain-language explanations of mandatory certificates, quotas, and portals
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-200 transition-colors"
            title="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Input */}
        <div className="p-4 border-b border-slate-100">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search Indian document/term (e.g. Domicile, Non-Creamy Layer, DBT, EWS, 7/12, Ration Card)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-xs pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-600 focus:bg-white text-slate-800 placeholder:text-slate-400"
            />
          </div>
        </div>

        {/* Content list */}
        <div className="overflow-y-auto p-4 space-y-3 divide-y divide-slate-100">
          {filteredTerms.map((term, idx) => (
            <div key={idx} className="pt-3 first:pt-0">
              <div className="flex items-start justify-between gap-3 mb-1">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-bold text-slate-900">{term.term}</h3>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-orange-50 text-orange-700 font-medium border border-orange-200">
                    {term.context}
                  </span>
                </div>
                <button
                  onClick={() => {
                    onSelectTerm(term);
                    onClose();
                  }}
                  className="flex items-center gap-1 text-xs font-semibold text-orange-600 hover:text-orange-800 transition-colors shrink-0"
                >
                  <span>Ask Guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed mb-1.5">
                <strong className="text-slate-900 font-medium">Plain Meaning: </strong>
                {term.plainMeaning}
              </p>
              <p className="text-[11px] text-slate-500 italic">
                <strong className="text-slate-600 font-normal">Real-world example: </strong>
                "{term.example}"
              </p>
            </div>
          ))}

          {filteredTerms.length === 0 && (
            <div className="text-center py-8 text-slate-500 text-xs">
              No matching terms found. You can ask your specific query about any certificate or scheme directly in the chat!
            </div>
          )}
        </div>

        {/* Footer Notice */}
        <div className="p-3 bg-slate-50 border-t border-slate-200 flex items-center gap-2 text-[11px] text-slate-500">
          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>Educational guidance on Indian statutory documentation and online portal rules.</span>
        </div>
      </div>
    </div>
  );
};

