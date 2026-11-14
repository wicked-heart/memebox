import React from 'react';
import { Volume2, Moon, Database, Shield, Info, Sliders, ChevronRight, Bell } from 'lucide-react';

export const SettingsScreen: React.FC = () => {
  return (
    <div className="min-h-full pb-36 select-none bg-black">
      {/* ─────────────────────────────────────────────────────────────
          1. TOP APP BAR (Matching Search and Library screens)
         ───────────────────────────────────────────────────────────── */}
      <header className="flex items-center justify-between px-7 sm:px-8 pt-11 sm:pt-12 pb-3">
        <h1 className="text-[34px] sm:text-[38px] font-extrabold text-white tracking-tight leading-none">
          Settings
        </h1>
      </header>

      {/* ─────────────────────────────────────────────────────────────
          2. SETTINGS GROUPS
         ───────────────────────────────────────────────────────────── */}
      <div className="px-5 mt-4 space-y-6">
        {/* Playback & Audio */}
        <div>
          <h2 className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-2.5 px-1">
            Playback & Audio
          </h2>
          <div className="bg-[#141414] rounded-2xl divide-y divide-white/5 overflow-hidden border border-white/5">
            <div className="flex items-center justify-between p-4 hover:bg-white/5 transition-colors cursor-pointer">
              <div className="flex items-center gap-3.5">
                <Volume2 className="w-5 h-5 text-neutral-300" />
                <div>
                  <p className="text-sm font-semibold text-white">Audio Quality</p>
                  <p className="text-xs text-neutral-400">High (320 kbps)</p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-neutral-500" />
            </div>

            <div className="flex items-center justify-between p-4 hover:bg-white/5 transition-colors cursor-pointer">
              <div className="flex items-center gap-3.5">
                <Sliders className="w-5 h-5 text-neutral-300" />
                <div>
                  <p className="text-sm font-semibold text-white">Equalizer & Bass Boost</p>
                  <p className="text-xs text-neutral-400">MemeBox Dynamic Profile</p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-neutral-500" />
            </div>
          </div>
        </div>

        {/* Storage & Cache */}
        <div>
          <h2 className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-2.5 px-1">
            Storage & Data
          </h2>
          <div className="bg-[#141414] rounded-2xl divide-y divide-white/5 overflow-hidden border border-white/5">
            <div className="flex items-center justify-between p-4 hover:bg-white/5 transition-colors cursor-pointer">
              <div className="flex items-center gap-3.5">
                <Database className="w-5 h-5 text-neutral-300" />
                <div>
                  <p className="text-sm font-semibold text-white">Clear Audio Cache</p>
                  <p className="text-xs text-neutral-400">Freed up 24.5 MB</p>
                </div>
              </div>
              <span className="text-xs font-semibold text-[#FF2E63] hover:underline">Clear</span>
            </div>

            <div className="flex items-center justify-between p-4 hover:bg-white/5 transition-colors">
              <div className="flex items-center gap-3.5">
                <Moon className="w-5 h-5 text-neutral-300" />
                <div>
                  <p className="text-sm font-semibold text-white">Pure Pitch Black AMOLED</p>
                  <p className="text-xs text-neutral-400">Always active (#000000)</p>
                </div>
              </div>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-sm" />
            </div>
          </div>
        </div>

        {/* About */}
        <div>
          <h2 className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-2.5 px-1">
            About
          </h2>
          <div className="bg-[#141414] rounded-2xl divide-y divide-white/5 overflow-hidden border border-white/5">
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3.5">
                <Info className="w-5 h-5 text-neutral-300" />
                <div>
                  <p className="text-sm font-semibold text-white">MemeBox</p>
                  <p className="text-xs text-neutral-400">Version 1.0.0 (Capacitor Android)</p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3.5">
                <Shield className="w-5 h-5 text-neutral-300" />
                <div>
                  <p className="text-sm font-semibold text-white">Privacy & Offline Data</p>
                  <p className="text-xs text-neutral-400">All saved soundboards stay local</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
