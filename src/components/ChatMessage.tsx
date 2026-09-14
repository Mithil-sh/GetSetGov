import React, { useState, useMemo } from "react";
import Markdown from "react-markdown";
import { 
  Volume2, 
  VolumeX, 
  Copy, 
  Check, 
  Landmark, 
  User, 
  CheckSquare, 
  Square, 
  ListChecks,
  Printer
} from "lucide-react";
import { ChatMessageItem } from "../types";

interface ChatMessageProps {
  message: ChatMessageItem;
  isSpeaking: boolean;
  onSpeak: (text: string, messageId: string) => void;
  onStopSpeaking: () => void;
  currentlySpeakingId: string | null;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({
  message,
  isSpeaking,
  onSpeak,
  onStopSpeaking,
  currentlySpeakingId,
}) => {
  const isUser = message.role === "user";
  const [copied, setCopied] = useState(false);
  const isThisMessageSpeaking = isSpeaking && currentlySpeakingId === message.id;

  // Extract checklist items if present in assistant responses
  const detectedChecklist = useMemo(() => {
    if (isUser) return [];
    const lines = message.text.split("\n");
    const items: { id: string; text: string; done: boolean }[] = [];
    
    // Look for markdown checklist lines or bullet items after "Required Documents" or "Checklist"
    let inChecklistSection = false;
    
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      if (/checklist|required document|documents needed|items needed/i.test(line)) {
        inChecklistSection = true;
        continue;
      }
      if (inChecklistSection && line.startsWith("###")) {
        inChecklistSection = false;
      }
      
      // Check for markdown task item: - [ ] or - [x]
      const taskMatch = line.match(/^[-*]\s*\[([ xX])\]\s*(.+)$/);
      if (taskMatch) {
        items.push({
          id: `check-${i}`,
          text: taskMatch[2].replace(/\*\*/g, ""),
          done: taskMatch[1].toLowerCase() === "x",
        });
      } else if (inChecklistSection && line.match(/^[-*•]\s+(.+)$/)) {
        const bulletMatch = line.match(/^[-*•]\s+(.+)$/);
        if (bulletMatch && bulletMatch[1].length > 3 && bulletMatch[1].length < 150) {
          items.push({
            id: `check-${i}`,
            text: bulletMatch[1].replace(/\*\*/g, ""),
            done: false,
          });
        }
      }
    }
    return items;
  }, [message.text, isUser]);

  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  const toggleCheck = (id: string) => {
    setCheckedItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(message.text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrintChecklist = () => {
    if (detectedChecklist.length === 0) return;
    const printWindow = window.open("", "_blank");
    if (!printWindow) return;
    const checklistHtml = detectedChecklist
      .map(
        (item) =>
          `<li style="margin-bottom: 8px;">[ ${checkedItems[item.id] ? "X" : " "} ] ${item.text}</li>`
      )
      .join("");

    printWindow.document.write(`
      <html>
        <head>
          <title>Citizen Document Checklist - Government Services Guide</title>
          <style>
            body { font-family: sans-serif; padding: 30px; line-height: 1.6; color: #1e293b; }
            h1 { font-size: 20px; border-bottom: 2px solid #0f172a; padding-bottom: 8px; }
            p { font-size: 13px; color: #64748b; margin-bottom: 20px; }
            ul { list-style: none; padding-left: 0; font-size: 15px; }
            .notice { margin-top: 30px; padding: 12px; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 12px; color: #475569; }
          </style>
        </head>
        <body>
          <h1>Required Documents & Readiness Checklist</h1>
          <p>Jurisdiction: ${message.jurisdiction || "General"} &bull; Date: ${new Date().toLocaleDateString()}</p>
          <ul>${checklistHtml}</ul>
          <div class="notice">
            <strong>Official Advisory:</strong> Please confirm original vs photocopy requirements with the specific departmental office before your appointment.
          </div>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
  };

  return (
    <div
      id={`chat-message-${message.id}`}
      className={`flex gap-3 my-4 w-full ${isUser ? "justify-end" : "justify-start"}`}
    >
      {/* Assistant Avatar */}
      {!isUser && (
        <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-orange-600 to-amber-600 text-white flex items-center justify-center shrink-0 shadow-2xs mt-1">
          <Landmark className="w-4 h-4" />
        </div>
      )}

      {/* Bubble Container */}
      <div
        className={`relative max-w-2xl rounded-2xl p-4 transition-all ${
          isUser
            ? "bg-slate-900 text-white shadow-xs rounded-tr-xs"
            : "bg-white text-slate-800 border border-slate-200 shadow-2xs rounded-tl-xs"
        }`}
      >
        {/* Header line inside bubble */}
        <div className="flex items-center justify-between gap-3 text-xs mb-2 pb-1.5 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <span className={`font-semibold ${isUser ? "text-slate-200" : "text-slate-900"}`}>
              {isUser ? "You (Citizen)" : "GetSetGov Advisor"}
            </span>
            {message.jurisdiction && (
              <span className={`text-[10px] px-1.5 py-0.5 rounded-md ${
                isUser ? "bg-slate-800 text-slate-300" : "bg-orange-50 text-orange-800 border border-orange-200"
              }`}>
                {message.jurisdiction}
              </span>
            )}
          </div>
          <span className={`text-[11px] ${isUser ? "text-slate-400" : "text-slate-400"}`}>
            {message.timestamp}
          </span>
        </div>

        {/* Message Content with Markdown */}
        <div className={`prose prose-sm max-w-none break-words ${
          isUser 
            ? "prose-invert text-white [&_p]:text-white [&_strong]:text-white" 
            : "text-slate-800 [&_h3]:text-slate-900 [&_h3]:font-bold [&_h3]:text-sm [&_h3]:mt-3 [&_h3]:mb-1.5 [&_p]:mb-2 [&_p]:leading-relaxed [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:mb-2 [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:mb-2 [&_li]:mb-1 [&_strong]:text-slate-900 [&_blockquote]:border-l-4 [&_blockquote]:border-blue-500 [&_blockquote]:bg-blue-50/50 [&_blockquote]:p-2 [&_blockquote]:rounded-r [&_blockquote]:text-xs [&_blockquote]:text-slate-700"
        }`}>
          <Markdown>{message.text}</Markdown>
        </div>

        {/* Interactive Document Checklist Tracker if items detected */}
        {detectedChecklist.length > 0 && (
          <div id={`checklist-${message.id}`} className="mt-4 pt-3 border-t border-slate-100 bg-slate-50/80 -mx-4 -mb-4 p-4 rounded-b-2xl border-t border-slate-200">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
                <ListChecks className="w-4 h-4 text-blue-600" />
                <span>Interactive Document Preparation Checklist</span>
              </div>
              <button
                onClick={handlePrintChecklist}
                className="flex items-center gap-1 text-[11px] font-medium text-slate-600 hover:text-slate-900 bg-white border border-slate-200 hover:border-slate-300 px-2 py-0.5 rounded transition-colors shadow-2xs"
                title="Print or Save Checklist"
              >
                <Printer className="w-3 h-3 text-slate-500" />
                <span>Print</span>
              </button>
            </div>
            <p className="text-[11px] text-slate-500 mb-2">
              Track your readiness before visiting government offices or submitting online:
            </p>
            <div className="space-y-1.5">
              {detectedChecklist.map((item) => {
                const isChecked = checkedItems[item.id] || item.done;
                return (
                  <button
                    key={item.id}
                    onClick={() => toggleCheck(item.id)}
                    className={`w-full text-left flex items-start gap-2 text-xs p-2 rounded-lg border transition-all ${
                      isChecked
                        ? "bg-emerald-50 text-emerald-900 border-emerald-200"
                        : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    <span className="mt-0.5 shrink-0">
                      {isChecked ? (
                        <CheckSquare className="w-4 h-4 text-emerald-600" />
                      ) : (
                        <Square className="w-4 h-4 text-slate-400" />
                      )}
                    </span>
                    <span className={isChecked ? "line-through opacity-80" : ""}>
                      {item.text}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Message Action Footer (Audio Read Aloud & Copy) */}
        {!isUser && (
          <div className="mt-3 pt-2.5 flex items-center justify-between border-t border-slate-100 text-xs">
            <div className="flex items-center gap-2">
              {/* Talk / Listen button */}
              <button
                onClick={() => {
                  if (isThisMessageSpeaking) {
                    onStopSpeaking();
                  } else {
                    onSpeak(message.text, message.id);
                  }
                }}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md font-medium text-xs transition-all border ${
                  isThisMessageSpeaking
                    ? "bg-amber-100 text-amber-900 border-amber-300 animate-pulse"
                    : "bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200"
                }`}
                title={isThisMessageSpeaking ? "Stop talking" : "Talk to me: Listen to this guidance aloud"}
              >
                {isThisMessageSpeaking ? (
                  <>
                    <VolumeX className="w-3.5 h-3.5 text-amber-700" />
                    <span>Stop Voice</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-3.5 h-3.5 text-blue-600" />
                    <span>Listen Aloud</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={handleCopy}
                className="flex items-center gap-1 px-2 py-1 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded transition-colors"
                title="Copy guidance text"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-emerald-600 text-[11px]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-slate-400" />
                    <span className="text-[11px]">Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* User Avatar */}
      {isUser && (
        <div className="w-8 h-8 rounded-lg bg-slate-800 text-slate-200 flex items-center justify-center shrink-0 shadow-2xs mt-1">
          <User className="w-4 h-4" />
        </div>
      )}
    </div>
  );
};
