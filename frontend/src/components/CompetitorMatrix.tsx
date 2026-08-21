import React, { useState } from 'react';
import { CompetitorApp, MarketRevenueMetrics } from '../types';
import { LayoutGrid, Star, ExternalLink, MessageSquare, Clock, AlertCircle, CheckCircle, DollarSign, TrendingUp, Download, PieChart, Award, Filter } from 'lucide-react';

interface CompetitorMatrixProps {
  competitors: CompetitorApp[];
  revenueMetrics?: MarketRevenueMetrics;
  onSelectAppReviews: (app: CompetitorApp) => void;
}

export const CompetitorMatrix: React.FC<CompetitorMatrixProps> = ({
  competitors,
  revenueMetrics,
  onSelectAppReviews
}) => {
  const [sortBy, setSortBy] = useState<'rank' | 'revenue' | 'downloads' | 'rating'>('rank');

  const formatRatingCount = (num: number) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
  };

  const getFreshnessBadge = (days: number | undefined) => {
    if (days === undefined || days === null) {
      return (
        <span className="inline-flex items-center text-[10px] text-slate-400">
          <Clock className="h-3 w-3 mr-1" /> Bilinmiyor
        </span>
      );
    }
    if (days <= 45) {
      return (
        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
          <CheckCircle className="h-2.5 w-2.5 mr-1" /> {days} gün önce (Aktif)
        </span>
      );
    }
    if (days <= 180) {
      return (
        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
          <Clock className="h-2.5 w-2.5 mr-1" /> {Math.round(days / 30)} ay önce
        </span>
      );
    }
    return (
      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/20">
        <AlertCircle className="h-2.5 w-2.5 mr-1" /> {Math.round(days / 30)} aydır terk edilmiş!
      </span>
    );
  };

  const getRevenueBadge = (modelCategory: string) => {
    switch (modelCategory) {
      case 'Subscription MRR':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-purple-500/15 text-purple-300 border border-purple-500/30">Abonelik (MRR)</span>;
      case 'Paid Upfront':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">Ücretli İndirme</span>;
      default:
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-blue-500/15 text-blue-300 border border-blue-500/30">Tek Seferlik IAP</span>;
    }
  };

  const sortedCompetitors = [...competitors].sort((a, b) => {
    if (sortBy === 'revenue') return b.estimated_monthly_revenue - a.estimated_monthly_revenue;
    if (sortBy === 'downloads') return b.estimated_monthly_downloads - a.estimated_monthly_downloads;
    if (sortBy === 'rating') return b.rating - a.rating;
    return a.rank - b.rank;
  });

  return (
    <div className="space-y-6 mb-8">
      {/* 1. Niche Market Revenue Overview Cards */}
      {revenueMetrics && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Total Market Pool */}
          <div className="glass-panel rounded-2xl p-4 border border-emerald-500/25 bg-gradient-to-b from-emerald-950/20 to-slate-900/60 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-emerald-400">Toplam Niş Gelir Havuzu</span>
              <DollarSign className="h-4 w-4 text-emerald-400" />
            </div>
            <div className="flex items-baseline space-x-1.5 my-1">
              <span className="text-2xl sm:text-3xl font-extrabold text-white">
                {revenueMetrics.formatted_total_monthly_revenue}
              </span>
            </div>
            <p className="text-[11px] text-slate-400">
              İlk {competitors.length} rakibin toplam tahmini aylık kazancı
            </p>
          </div>

          {/* Average Competitor Revenue */}
          <div className="glass-panel rounded-2xl p-4 border border-blue-500/25 bg-gradient-to-b from-blue-950/20 to-slate-900/60 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-blue-400">Ortalama Rakip Geliri</span>
              <TrendingUp className="h-4 w-4 text-blue-400" />
            </div>
            <div className="flex items-baseline space-x-1.5 my-1">
              <span className="text-2xl sm:text-3xl font-extrabold text-white">
                {revenueMetrics.formatted_average_revenue}
              </span>
            </div>
            <p className="text-[11px] text-slate-400">
              Medyan: <strong className="text-slate-200">{revenueMetrics.formatted_median_revenue}</strong>
            </p>
          </div>

          {/* Top Earner in Niche */}
          <div className="glass-panel rounded-2xl p-4 border border-purple-500/25 bg-gradient-to-b from-purple-950/20 to-slate-900/60 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-purple-400">Pazar Lideri Kazancı</span>
              <Award className="h-4 w-4 text-purple-400" />
            </div>
            <div className="flex items-baseline space-x-1.5 my-1">
              <span className="text-2xl sm:text-3xl font-extrabold text-white">
                {revenueMetrics.top_earner_monthly_revenue}
              </span>
            </div>
            <p className="text-[11px] text-slate-300 truncate font-medium">
              👑 {revenueMetrics.top_earner_name}
            </p>
          </div>

          {/* Monthly Downloads Pool */}
          <div className="glass-panel rounded-2xl p-4 border border-indigo-500/25 bg-gradient-to-b from-indigo-950/20 to-slate-900/60 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-indigo-400">Aylık İndirme Havuzu</span>
              <Download className="h-4 w-4 text-indigo-400" />
            </div>
            <div className="flex items-baseline space-x-1.5 my-1">
              <span className="text-2xl sm:text-3xl font-extrabold text-white">
                {revenueMetrics.formatted_total_downloads_pool}
              </span>
            </div>
            <div className="flex items-center space-x-1.5 text-[11px] text-slate-400">
              <PieChart className="h-3 w-3 text-purple-400" />
              <span>%{revenueMetrics.subscription_dominance_pct} Abonelik Baskın</span>
            </div>
          </div>
        </div>
      )}

      {/* 2. Main Competitors List Card */}
      <div className="glass-panel rounded-2xl p-6 sm:p-8 shadow-xl">
        {/* Header with Sort Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
          <div>
            <div className="flex items-center space-x-2">
              <LayoutGrid className="h-5 w-5 text-indigo-400" />
              <h2 className="text-xl font-bold text-white tracking-tight">
                Canlı Rakip & Gelir Matrisi ({competitors.length} Uygulama)
              </h2>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              iTunes Search API ve sektör standardı ASO gelir/indirme tahminleme modeliyle hesaplanmıştır
            </p>
          </div>

          {/* Sort Tabs */}
          <div className="flex items-center space-x-1.5 bg-slate-900 p-1 rounded-xl border border-slate-800 text-xs self-start sm:self-auto">
            <span className="text-[11px] text-slate-500 px-2 flex items-center gap-1">
              <Filter className="h-3 w-3" /> Sırala:
            </span>
            <button
              onClick={() => setSortBy('rank')}
              className={`px-2.5 py-1 rounded-lg font-medium transition-all cursor-pointer ${
                sortBy === 'rank' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Sıralama
            </button>
            <button
              onClick={() => setSortBy('revenue')}
              className={`px-2.5 py-1 rounded-lg font-medium transition-all cursor-pointer ${
                sortBy === 'revenue' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              💵 En Çok Kazanan
            </button>
            <button
              onClick={() => setSortBy('downloads')}
              className={`px-2.5 py-1 rounded-lg font-medium transition-all cursor-pointer ${
                sortBy === 'downloads' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              📥 İndirme
            </button>
          </div>
        </div>

        {/* Competitors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
          {sortedCompetitors.map((app) => (
            <div
              key={app.id}
              className="glass-card rounded-xl p-4 flex flex-col justify-between hover:border-slate-700/90 transition-all group relative overflow-hidden"
            >
              <div>
                {/* App Info Header */}
                <div className="flex items-start space-x-3.5 mb-3">
                  <div className="relative shrink-0">
                    <img
                      src={app.icon_url}
                      alt={app.name}
                      className="w-14 h-14 rounded-2xl bg-slate-800 object-cover shadow-md ring-1 ring-white/10"
                      loading="lazy"
                    />
                    <span className="absolute -top-1.5 -left-1.5 w-5 h-5 rounded-full bg-slate-900 border border-slate-700 text-slate-300 font-bold text-[10px] flex items-center justify-center shadow">
                      #{app.rank}
                    </span>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-sm sm:text-base text-white truncate group-hover:text-blue-400 transition-colors">
                        {app.name}
                      </h3>
                      <a
                        href={app.app_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-500 hover:text-white transition-colors p-1"
                        title="App Store'da Aç"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                    <p className="text-xs text-slate-400 truncate">{app.developer}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[11px] text-slate-500">{app.primary_genre}</span>
                      {getRevenueBadge(app.revenue_model_category)}
                    </div>
                  </div>
                </div>

                {/* Revenue & Downloads Highlight Box */}
                <div className="grid grid-cols-2 gap-2 p-2.5 rounded-lg bg-emerald-950/20 border border-emerald-500/25 mb-3">
                  <div>
                    <span className="text-[10px] text-emerald-400/90 font-semibold block">Tahmini Aylık Gelir</span>
                    <div className="flex items-baseline space-x-1 mt-0.5">
                      <span className="text-sm sm:text-base font-extrabold text-emerald-300">
                        {app.formatted_monthly_revenue}
                      </span>
                    </div>
                    <span className="text-[10px] text-slate-400 block mt-0.5">
                      {app.formatted_annual_revenue}
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] text-blue-400/90 font-semibold block">Tahmini İndirme</span>
                    <div className="flex items-baseline space-x-1 mt-0.5">
                      <span className="text-sm sm:text-base font-extrabold text-blue-300">
                        {app.formatted_monthly_downloads}
                      </span>
                    </div>
                    <span className="text-[10px] text-slate-400 block mt-0.5">
                      Fiyat: {app.formatted_price}
                    </span>
                  </div>
                </div>

                {/* Metrics Row */}
                <div className="grid grid-cols-2 gap-2 py-2 px-3 rounded-lg bg-slate-900/70 border border-slate-800 text-center mb-3">
                  <div>
                    <span className="text-[10px] text-slate-400 block">Kullanıcı Puanı</span>
                    <div className="flex items-center justify-center space-x-1 mt-0.5">
                      <Star className="h-3 w-3 text-amber-400 fill-amber-400" />
                      <span className="text-xs font-bold text-white">
                        {app.rating > 0 ? app.rating.toFixed(1) : 'Yeni'}
                      </span>
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] text-slate-400 block">Toplam Yorum Sayısı</span>
                    <span className="text-xs font-bold text-slate-200 block mt-0.5">
                      {formatRatingCount(app.rating_count)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom Actions: Freshness & Review mining trigger */}
              <div className="flex items-center justify-between pt-2 border-t border-slate-800/80">
                <div>{getFreshnessBadge(app.days_since_last_update)}</div>

                <button
                  onClick={() => onSelectAppReviews(app)}
                  className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-medium transition-colors cursor-pointer"
                >
                  <MessageSquare className="h-3 w-3 text-indigo-400" />
                  <span>Şikayetleri Gör</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
