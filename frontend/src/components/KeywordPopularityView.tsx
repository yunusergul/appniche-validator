import React, { useState } from 'react';
import { KeywordAnalysisResponse, KeywordPopularityItem } from '../types';
import { Key, Flame, BarChart2, Filter, Copy, Check, Info } from 'lucide-react';

interface KeywordPopularityViewProps {
  keywordData: KeywordAnalysisResponse;
}

export const KeywordPopularityView: React.FC<KeywordPopularityViewProps> = ({ keywordData }) => {
  const [filter, setFilter] = useState<'all' | 'high_volume' | 'commercial' | 'low_diff'>('all');
  const [copied, setCopied] = useState(false);

  const filteredKeywords = keywordData.keywords.filter((kw) => {
    if (filter === 'high_volume') return kw.popularity >= 45;
    if (filter === 'commercial') return kw.intent === 'Commercial' || kw.intent === 'Transactional';
    if (filter === 'low_diff') return kw.difficulty <= 40;
    return true;
  });

  const handleCopyKeywords = () => {
    const text = keywordData.keywords.map(k => k.keyword).slice(0, 15).join(',');
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getPopularityColor = (pop: number) => {
    if (pop >= 70) return 'text-emerald-400 bg-emerald-500';
    if (pop >= 50) return 'text-blue-400 bg-blue-500';
    if (pop >= 30) return 'text-amber-400 bg-amber-500';
    return 'text-slate-400 bg-slate-500';
  };

  const getIntentBadge = (intent: string) => {
    switch (intent) {
      case 'Commercial':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-purple-500/10 text-purple-400 border border-purple-500/20">Ticari (Alıcı)</span>;
      case 'Transactional':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">İndirme Odaklı</span>;
      case 'Informational':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20">Bilgi Arayışı</span>;
      default:
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-500/10 text-slate-400 border border-slate-500/20">Doğrudan</span>;
    }
  };

  return (
    <div className="glass-panel rounded-2xl p-6 sm:p-8 shadow-xl mb-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="flex items-center space-x-2">
            <Key className="h-5 w-5 text-blue-400" />
            <h2 className="text-xl font-bold text-white tracking-tight">
              Apple Search Ads Anahtar Kelime Popülerliği (5 - 100)
            </h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Apple'ın resmi arama hacmi skalası (Search Popularity Index) ve kullanıcı arama varyasyonları
          </p>
        </div>

        {/* Copy ASO keywords */}
        <button
          onClick={handleCopyKeywords}
          className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white text-xs font-medium transition-all self-start sm:self-auto cursor-pointer"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
          <span>{copied ? 'Kopyalandı!' : 'ASO Keyword Listesini Kopyala'}</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2 py-4">
        <button
          onClick={() => setFilter('all')}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
            filter === 'all'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'bg-slate-900/60 text-slate-400 hover:text-slate-200 border border-slate-800'
          }`}
        >
          Tüm Kelimeler ({keywordData.keywords.length})
        </button>
        <button
          onClick={() => setFilter('high_volume')}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
            filter === 'high_volume'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'bg-slate-900/60 text-slate-400 hover:text-slate-200 border border-slate-800'
          }`}
        >
          🔥 Yüksek Hacimliler (45+)
        </button>
        <button
          onClick={() => setFilter('commercial')}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
            filter === 'commercial'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'bg-slate-900/60 text-slate-400 hover:text-slate-200 border border-slate-800'
          }`}
        >
          💰 Alıcı Niyeti (Ticari)
        </button>
        <button
          onClick={() => setFilter('low_diff')}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
            filter === 'low_diff'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'bg-slate-900/60 text-slate-400 hover:text-slate-200 border border-slate-800'
          }`}
        >
          ⚡ Düşük Zorluk (Kolay Sıralama)
        </button>
      </div>

      {/* Keywords Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead>
            <tr className="border-b border-slate-800 text-slate-400 font-semibold">
              <th className="pb-3 pl-2">Anahtar Kelime (Search Term)</th>
              <th className="pb-3 text-center">Apple Popülerlik (5-100)</th>
              <th className="pb-3 text-center">Tahmini Aylık Arama</th>
              <th className="pb-3 text-center">Organik Zorluk</th>
              <th className="pb-3 text-center">Arama Niyeti</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 text-slate-300">
            {filteredKeywords.map((item, idx) => {
              const colorInfo = getPopularityColor(item.popularity);
              return (
                <tr key={idx} className="hover:bg-slate-900/40 transition-colors">
                  <td className="py-3 pl-2 font-medium text-white flex items-center space-x-2">
                    <span>{item.keyword}</span>
                    {idx === 0 && (
                      <span className="px-1.5 py-0.5 rounded text-[10px] bg-blue-500/20 text-blue-400 border border-blue-500/30">
                        Ana Kök
                      </span>
                    )}
                  </td>

                  {/* Popularity Bar */}
                  <td className="py-3 text-center">
                    <div className="flex items-center justify-center space-x-2">
                      <span className={`font-bold text-xs ${colorInfo.split(' ')[0]}`}>
                        {item.popularity}
                      </span>
                      <div className="w-20 bg-slate-800 h-2 rounded-full overflow-hidden hidden sm:block">
                        <div
                          className={`h-full rounded-full ${colorInfo.split(' ')[1]}`}
                          style={{ width: `${item.popularity}%` }}
                        />
                      </div>
                    </div>
                  </td>

                  {/* Monthly Searches Estimate */}
                  <td className="py-3 text-center font-mono text-xs text-slate-400">
                    {item.estimated_monthly_searches || '5K - 20K'}
                  </td>

                  {/* Difficulty */}
                  <td className="py-3 text-center">
                    <span
                      className={`font-semibold text-xs px-2 py-0.5 rounded ${
                        item.difficulty > 65
                          ? 'text-rose-400 bg-rose-500/10'
                          : item.difficulty > 35
                          ? 'text-amber-400 bg-amber-500/10'
                          : 'text-emerald-400 bg-emerald-500/10'
                      }`}
                    >
                      %{item.difficulty}
                    </span>
                  </td>

                  {/* Intent */}
                  <td className="py-3 text-center">
                    {getIntentBadge(item.intent)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
