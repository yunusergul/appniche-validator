import React from 'react';
import { MarketOpportunityMetrics } from '../types';
import { Sparkles, TrendingUp, Users, DollarSign, CheckCircle2, AlertTriangle, AlertCircle, ShieldAlert } from 'lucide-react';

interface OpportunityScoreCardProps {
  metrics: MarketOpportunityMetrics;
  query: string;
  country: string;
}

export const OpportunityScoreCard: React.FC<OpportunityScoreCardProps> = ({
  metrics,
  query,
  country
}) => {
  const score = metrics.opportunity_index;

  // Determine styles based on score
  const getVerdictDetails = (score: number) => {
    if (score >= 72) {
      return {
        bgColor: 'bg-emerald-500/10',
        borderColor: 'border-emerald-500/30',
        textColor: 'text-emerald-400',
        progressGradient: 'from-emerald-500 to-teal-400',
        icon: <CheckCircle2 className="h-6 w-6 text-emerald-400" />
      };
    } else if (score >= 55) {
      return {
        bgColor: 'bg-blue-500/10',
        borderColor: 'border-blue-500/30',
        textColor: 'text-blue-400',
        progressGradient: 'from-blue-500 to-cyan-400',
        icon: <Sparkles className="h-6 w-6 text-blue-400" />
      };
    } else if (score >= 40) {
      return {
        bgColor: 'bg-amber-500/10',
        borderColor: 'border-amber-500/30',
        textColor: 'text-amber-400',
        progressGradient: 'from-amber-500 to-orange-400',
        icon: <AlertTriangle className="h-6 w-6 text-amber-400" />
      };
    } else {
      return {
        bgColor: 'bg-rose-500/10',
        borderColor: 'border-rose-500/30',
        textColor: 'text-rose-400',
        progressGradient: 'from-rose-500 to-red-400',
        icon: <ShieldAlert className="h-6 w-6 text-rose-400" />
      };
    }
  };

  const v = getVerdictDetails(score);

  return (
    <div className="relative overflow-hidden rounded-2xl glass-panel p-6 sm:p-8 shadow-xl mb-8">
      {/* Decorative gradient blur */}
      <div className={`absolute top-0 right-0 w-80 h-80 ${v.bgColor} blur-3xl -z-10 rounded-full pointer-events-none`} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left: Big Score & Verdict */}
        <div className="lg:col-span-5 flex flex-col items-center sm:items-start text-center sm:text-left">
          <div className="flex items-center space-x-2 mb-2">
            <span className="text-xs uppercase font-bold tracking-wider text-slate-400">
              Pazar Fırsat Skoru ({country.toUpperCase()} Mağazası)
            </span>
          </div>

          <div className="flex items-baseline space-x-3 my-2">
            <span className="text-6xl sm:text-7xl font-black tracking-tight text-white">
              {score}
            </span>
            <span className="text-2xl text-slate-500 font-bold">/ 100</span>
          </div>

          {/* Verdict Badge */}
          <div className={`inline-flex items-center space-x-2 px-4 py-2 rounded-xl ${v.bgColor} border ${v.borderColor} mt-2 mb-4`}>
            {v.icon}
            <span className={`text-sm sm:text-base font-bold ${v.textColor}`}>
              {metrics.verdict}
            </span>
          </div>

          <p className="text-slate-300 text-sm leading-relaxed max-w-md">
            {metrics.verdict_summary}
          </p>
        </div>

        {/* Right: The 3 Pillars (Demand, Competition, Monetization) */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* 1. Demand Score */}
          <div className="glass-card rounded-xl p-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-slate-400">Arama Talebi</span>
                <TrendingUp className="h-4 w-4 text-emerald-400" />
              </div>
              <div className="flex items-baseline space-x-1.5">
                <span className="text-3xl font-bold text-white">{metrics.demand_score}</span>
                <span className="text-xs text-slate-500">/ 100</span>
              </div>
              <p className="text-[11px] text-slate-400 mt-1">
                Apple Search Ads hacmi ve popülerlik indeksi
              </p>
            </div>
            {/* Progress Bar */}
            <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden mt-3">
              <div
                className="bg-emerald-500 h-full rounded-full transition-all duration-1000"
                style={{ width: `${metrics.demand_score}%` }}
              />
            </div>
          </div>

          {/* 2. Competition Difficulty */}
          <div className="glass-card rounded-xl p-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-slate-400">Rekabet Zorluğu</span>
                <Users className="h-4 w-4 text-amber-400" />
              </div>
              <div className="flex items-baseline space-x-1.5">
                <span className="text-3xl font-bold text-white">{metrics.competition_score}</span>
                <span className="text-xs text-slate-500">/ 100</span>
              </div>
              <p className="text-[11px] text-slate-400 mt-1">
                Rakip yorum hacmi, memnuniyet & dominasyon
              </p>
            </div>
            {/* Progress Bar */}
            <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden mt-3">
              <div
                className="bg-amber-500 h-full rounded-full transition-all duration-1000"
                style={{ width: `${metrics.competition_score}%` }}
              />
            </div>
          </div>

          {/* 3. Monetization Viability */}
          <div className="glass-card rounded-xl p-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-slate-400">Gelir Potansiyeli</span>
                <DollarSign className="h-4 w-4 text-blue-400" />
              </div>
              <div className="flex items-baseline space-x-1.5">
                <span className="text-3xl font-bold text-white">{metrics.monetization_potential_score}</span>
                <span className="text-xs text-slate-500">/ 100</span>
              </div>
              <p className="text-[11px] text-slate-400 mt-1">
                Abonelik & ticari satın alma niyeti
              </p>
            </div>
            {/* Progress Bar */}
            <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden mt-3">
              <div
                className="bg-blue-500 h-full rounded-full transition-all duration-1000"
                style={{ width: `${metrics.monetization_potential_score}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
