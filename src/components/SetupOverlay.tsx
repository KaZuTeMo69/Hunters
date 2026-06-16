import { useState } from "react";
import { X } from "lucide-react";

interface SetupOverlayProps {
  onSetup: (url: string) => void;
  onClose?: () => void;
  error: string | null;
  isLoading: boolean;
  loadingPct: number;
  loadingMsg: string;
}

export default function SetupOverlay({ onSetup, onClose, error, isLoading, loadingPct, loadingMsg }: SetupOverlayProps) {
  const [url, setUrl] = useState("");

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-[#141414] flex flex-col items-center justify-center z-[9999] gap-5 px-6">
        <div className="flex items-center justify-center animate-pulse">
          <img 
            src="/logo.png" 
            alt="noon minutes" 
            className="h-16 w-auto object-contain rounded-xl shadow-2xl"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
        </div>
        <div className="w-[200px] h-[3px] bg-[#383838] rounded-full overflow-hidden shadow-inner">
          <div 
            className="h-full bg-[#FECC00] transition-all duration-500 ease-out" 
            style={{ width: `${loadingPct}%` }}
          />
        </div>
        <div className="text-[13px] text-[#9a9a9a] font-semibold tracking-tight uppercase tracking-widest">{loadingMsg}</div>
      </div>
    );
  }

  const handleInitialize = () => {
    if (url.trim()) {
      onSetup(url.trim());
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-black/80 flex items-center justify-center z-[9000] backdrop-blur-md p-4 sm:p-6 cursor-default"
      onClick={() => onClose?.()}
    >
      <div 
        className="relative bg-[#111111] border border-[#262626] rounded-[24px] p-6 sm:p-10 w-full max-w-[580px] animate-in fade-in slide-in-from-bottom-6 duration-300 shadow-[0_30px_80px_rgba(0,0,0,0.8)] overflow-y-auto max-h-[92vh] scrollbar-thin"
        onClick={(e) => e.stopPropagation()}
      >
        {onClose && (
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/5 rounded-full transition-all cursor-pointer border border-[#262626]/40 hover:border-[#383838] shadow"
            title="Close Setup"
          >
            <X size={16} />
          </button>
        )}

        <div className="flex flex-col mb-7">
          <h1 className="text-4xl sm:text-5xl font-black tracking-tighter text-white mb-2 italic uppercase font-['Oswald'] leading-none">
            NOON <span className="text-[#FECC00]">MINUTES</span>
          </h1>
          <div className="text-[10px] text-gray-500 font-bold tracking-[0.25em] uppercase opacity-75">
            Dark Store Tracker · KSA Operations
          </div>
        </div>
        
        <div className="bg-[#181818] border border-[#222222] rounded-2xl p-5 sm:p-6 mb-6 shadow-inner">
          <div className="text-[10px] font-black uppercase tracking-[0.2em] text-[#FECC00] mb-5 border-b border-white/5 pb-2.5">
            Sheet Configuration Instructions
          </div>
          <div className="space-y-4 text-xs sm:text-sm text-gray-300">
            <div className="flex gap-3.5 items-start">
              <div className="w-6 h-6 rounded-full bg-[#FECC00] text-black text-xs font-black flex items-center justify-center shrink-0 shadow-[0_0_12px_rgba(254,204,0,0.3)] select-none">
                1
              </div>
              <div className="leading-relaxed font-sans text-gray-300">
                Open your Google Sheet → click <span className="bg-black border border-white/10 px-2 py-0.5 rounded text-white font-bold text-xs uppercase tracking-wider select-all">Share</span>
              </div>
            </div>
            <div className="flex gap-3.5 items-start">
              <div className="w-6 h-6 rounded-full bg-[#FECC00] text-black text-xs font-black flex items-center justify-center shrink-0 shadow-[0_0_12px_rgba(254,204,0,0.3)] select-none">
                2
              </div>
              <div className="leading-relaxed font-sans text-gray-300">
                Set access to <span className="bg-[#FECC00]/10 text-[#FECC00] px-2 py-0.5 border border-[#FECC00]/25 rounded font-bold text-xs">Anyone with the link → Viewer</span>
              </div>
            </div>
            <div className="flex gap-3.5 items-start">
              <div className="w-6 h-6 rounded-full bg-[#FECC00] text-black text-xs font-black flex items-center justify-center shrink-0 shadow-[0_0_12px_rgba(254,204,0,0.3)] select-none">
                3
              </div>
              <div className="leading-relaxed font-sans text-gray-300">
                Copy the full URL from your browser address bar
              </div>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <div className="flex justify-between items-end mb-2.5">
            <label className="block text-[9px] font-black uppercase tracking-[0.2em] text-gray-500">
              Google Sheet Link
            </label>
          </div>
          <input 
            type="url" 
            placeholder="https://docs.google.com/spreadsheets/d/..." 
            className="w-full bg-[#181818] border border-[#222222] hover:border-[#333] focus:border-[#FECC00] text-white text-sm font-mono outline-none transition-all placeholder:text-gray-700 rounded-xl px-4 py-3.5"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleInitialize()}
          />
        </div>

        <button 
          disabled={!url.trim()}
          className="w-full bg-[#FECC00] disabled:bg-[#FECC00]/40 disabled:text-black/50 disabled:cursor-not-allowed text-black border-none rounded-xl py-4 font-black text-base cursor-pointer tracking-wider hover:bg-[#ffe169] active:scale-[0.99] transition-all shadow-[0_12px_30px_rgba(254,204,0,0.15)] uppercase group flex items-center justify-center gap-2"
          onClick={handleInitialize}
        >
          <span>Initialize Dashboard</span>
          <span className="inline-block group-hover:scale-110 transition-transform">⚡</span>
        </button>

        {error && (
          <div className="mt-5 p-3.5 bg-red-500/10 border border-red-500/20 text-red-400 text-xs rounded-xl leading-relaxed animate-in fade-in duration-300">
            {error}
          </div>
        )}

        <div className="mt-8 pt-6 border-t border-white/5">
          <p className="text-[9px] font-black uppercase tracking-[0.2em] text-gray-500 mb-3.5">
            Expected Column Schema (A-M)
          </p>
          <div className="flex flex-wrap gap-1.5 font-mono text-[9px]">
            {["Store Name", "City", "DS Code", "Contract Duration", "Paid  / Not Paid", "Live / Not Live", "Contract Start Date", "Area (sqm.)", "Rent/sqm. (SAR)", "Annual Rent W/O VAT", "Location", "Lat", "Lng"].map((col, idx) => (
              <span key={idx} className="bg-black/40 border border-[#222] rounded px-2.5 py-1.5 text-gray-400">
                {col}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
