import React, { useState } from 'react';
import { Search, Sparkles, ArrowRight, Loader2, TrendingUp, BarChart3 } from 'lucide-react';

interface SearchHeroProps {
  onSearch: (query: string, country: string) => void;
  isLoading: boolean;
  selectedCountry: string;
  onSelectCountry: (country: string) => void;
}

const PRESET_IDEAS = [
  { label: 'AI Calorie Scanner', query: 'AI Calorie Scanner', badge: '🔥 Yüksek Trend' },
  { label: 'Pomodoro Habit Tracker', query: 'Pomodoro Habit Tracker', badge: '📈 Popüler' },
  { label: 'Freelancer Invoice Maker', query: 'Freelancer Invoice Maker', badge: '💰 Yüksek Gelir' },
  { label: 'Voice Notes to Text AI', query: 'Voice Notes to Text AI', badge: '⚡ AI Niche' },
  { label: 'Water Reminder & Widget', query: 'Water Reminder & Widget', badge: '💧 Evergreen' },
  { label: 'Minimalist Workout Log', query: 'Minimalist Workout Log', badge: '🏋️‍♂️ Fitness' }
];

export const SearchHero: React.FC<SearchHeroProps> = ({
  onSearch,
  isLoading,
  selectedCountry,
  onSelectCountry
}) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim() && !isLoading) {
      onSearch(query.trim(), selectedCountry);
    }
  };

  const handlePresetClick = (presetQuery: string) => {
    setQuery(presetQuery);
    if (!isLoading) {
      onSearch(presetQuery, selectedCountry);
    }
  };

  return (
    <div className="relative py-8 md:py-12 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-64 bg-gradient-to-r from-blue-600/15 via-indigo-600/15 to-purple-600/15 blur-3xl -z-10 pointer-events-none rounded-full" />

      <div className="max-w-4xl mx-auto text-center">
        {/* Top Tagline */}
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-900/90 border border-slate-700/60 text-xs font-medium text-slate-300 mb-6 shadow-sm">
          <Sparkles className="h-3.5 w-3.5 text-blue-400" />
          <span>Apple Search Ads (5-100 Popülerlik) & iTunes Search API Tabanlı Pazar Doğrulama</span>
        </div>

        {/* Main Title */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight mb-4">
          Kod Yazmadan Önce <br className="hidden sm:inline" />
          <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
            Uygulamanızın Alıcısı & Pazarını Doğrulayın
          </span>
        </h1>

        <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto mb-8">
          Apple Search Ads arama hacimlerini, App Store rakip yoğunluğunu, kullanıcı şikayetlerini ve pazar fırsat skorunu tek tıkla analiz edin.
        </p>

        {/* Search Input Box */}
        <form onSubmit={handleSubmit} className="relative max-w-3xl mx-auto mb-6">
          <div className="relative flex items-center shadow-2xl rounded-2xl bg-slate-900/90 border border-slate-700/80 p-1.5 focus-within:border-blue-500/80 focus-within:ring-2 focus-within:ring-blue-500/20 transition-all">
            <div className="pl-3.5 pr-2 text-slate-400">
              <Search className="h-5 w-5" />
            </div>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Uygulama fikri, niş veya anahtar kelime yazın (ör: 'AI Calorie Scanner', 'Habit Tracker')..."
              disabled={isLoading}
              className="w-full bg-transparent border-0 py-3 text-sm sm:text-base text-white placeholder-slate-500 focus:outline-none focus:ring-0 disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={!query.trim() || isLoading}
              className="inline-flex items-center justify-center space-x-2 px-5 sm:px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-sm shadow-md shadow-blue-500/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer shrink-0"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Analiz Ediliyor...</span>
                </>
              ) : (
                <>
                  <span>Pazarı Doğrula</span>
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </div>
        </form>

        {/* Preset quick ideas */}
        <div className="flex flex-wrap items-center justify-center gap-2 max-w-3xl mx-auto text-xs">
          <span className="text-slate-500 flex items-center gap-1 font-medium mr-1">
            <TrendingUp className="h-3.5 w-3.5 text-blue-400" /> Popüler Örnekler:
          </span>
          {PRESET_IDEAS.map((item) => (
            <button
              key={item.query}
              type="button"
              onClick={() => handlePresetClick(item.query)}
              disabled={isLoading}
              className="group flex items-center space-x-1.5 px-3 py-1 rounded-lg bg-slate-900/60 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white transition-all cursor-pointer"
            >
              <span>{item.label}</span>
              <span className="text-[10px] text-slate-500 group-hover:text-blue-400">{item.badge}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
