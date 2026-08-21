import React from 'react';
import { Compass, Settings as SettingsIcon, ShieldCheck, Sparkles, Globe } from 'lucide-react';
import { SettingsStatus } from '../types';

interface HeaderProps {
  settings: SettingsStatus | null;
  onOpenSettings: () => void;
  selectedCountry: string;
  onSelectCountry: (country: string) => void;
}

const COUNTRIES = [
  { code: 'us', name: 'United States (US)', flag: '🇺🇸' },
  { code: 'tr', name: 'Türkiye (TR)', flag: '🇹🇷' },
  { code: 'gb', name: 'United Kingdom (UK)', flag: '🇬🇧' },
  { code: 'de', name: 'Germany (DE)', flag: '🇩🇪' },
  { code: 'ca', name: 'Canada (CA)', flag: '🇨🇦' },
  { code: 'au', name: 'Australia (AU)', flag: '🇦🇺' },
  { code: 'fr', name: 'France (FR)', flag: '🇫🇷' },
  { code: 'jp', name: 'Japan (JP)', flag: '🇯🇵' },
];

export const Header: React.FC<HeaderProps> = ({
  settings,
  onOpenSettings,
  selectedCountry,
  onSelectCountry
}) => {
  const isLive = settings?.apple_ads_live_connected;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-800/80 bg-slate-950/85 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo & Brand */}
        <div className="flex items-center space-x-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-500 to-purple-500 flex items-center justify-center shadow-lg shadow-blue-500/20 ring-1 ring-white/20">
            <Compass className="h-6 w-6 text-white animate-pulse" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-bold text-lg tracking-tight text-white bg-clip-text">
                AppNiche Validator
              </span>
              <span className="text-[10px] uppercase font-semibold px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/30">
                PRO ASO
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Apple Search Ads & App Store Market Intelligence
            </p>
          </div>
        </div>

        {/* Center/Right Controls */}
        <div className="flex items-center space-x-3 sm:space-x-4">
          {/* Storefront Country Selector */}
          <div className="relative flex items-center">
            <Globe className="h-4 w-4 text-slate-400 absolute left-2.5 pointer-events-none" />
            <select
              value={selectedCountry}
              onChange={(e) => onSelectCountry(e.target.value)}
              className="pl-8 pr-3 py-1.5 text-xs font-medium bg-slate-900/90 border border-slate-700/80 rounded-lg text-slate-200 hover:border-slate-600 focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer transition-colors"
            >
              {COUNTRIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.flag} {c.code.toUpperCase()}
                </option>
              ))}
            </select>
          </div>

          {/* Engine Status Badge */}
          <div className="hidden sm:flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs">
            {isLive ? (
              <>
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                <span className="text-emerald-400 font-medium">Apple Search Ads Live API</span>
              </>
            ) : (
              <>
                <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
                <span className="text-slate-300 font-medium">ASA Intelligence & Storefront API</span>
              </>
            )}
          </div>

          {/* Settings Trigger */}
          <button
            onClick={onOpenSettings}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-slate-300 hover:text-white transition-all text-xs font-medium shadow-sm"
            title="Apple Search Ads API Settings"
          >
            <SettingsIcon className="h-4 w-4 text-slate-400" />
            <span className="hidden md:inline">API Ayarları</span>
          </button>
        </div>
      </div>
    </header>
  );
};
