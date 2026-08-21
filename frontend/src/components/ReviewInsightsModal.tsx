import React, { useEffect, useState } from 'react';
import { CompetitorApp, CompetitorReviewAnalysis } from '../types';
import { fetchCompetitorReviews } from '../services/api';
import { X, MessageSquare, AlertCircle, Sparkles, ThumbsUp, Star, Loader2 } from 'lucide-react';

interface ReviewInsightsModalProps {
  app: CompetitorApp | null;
  country: string;
  onClose: () => void;
}

export const ReviewInsightsModal: React.FC<ReviewInsightsModalProps> = ({
  app,
  country,
  onClose
}) => {
  const [analysis, setAnalysis] = useState<CompetitorReviewAnalysis | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!app) return;
    setIsLoading(true);
    setError(null);
    fetchCompetitorReviews(app.id, country)
      .then((data) => setAnalysis(data))
      .catch((err) => setError(err.message || 'Yorumlar yüklenirken hata oluştu'))
      .finally(() => setIsLoading(false));
  }, [app, country]);

  if (!app) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-3xl glass-panel rounded-2xl p-6 sm:p-8 shadow-2xl border border-slate-700/80 max-h-[90vh] overflow-y-auto">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Header with App Info */}
        <div className="flex items-center space-x-4 pb-6 border-b border-slate-800">
          <img
            src={app.icon_url}
            alt={app.name}
            className="w-14 h-14 rounded-2xl bg-slate-800 object-cover shadow-md"
          />
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs uppercase font-bold text-blue-400">Rakip Yorum & Şikayet Madenciliği</span>
            </div>
            <h3 className="text-xl font-bold text-white">{app.name}</h3>
            <p className="text-xs text-slate-400">{app.developer}</p>
          </div>
        </div>

        {/* Loading state */}
        {isLoading && (
          <div className="py-16 flex flex-col items-center justify-center space-y-3">
            <Loader2 className="h-8 w-8 text-blue-500 animate-spin" />
            <p className="text-sm text-slate-400">App Store kullanıcı yorumları analiz ediliyor...</p>
          </div>
        )}

        {/* Error state */}
        {error && (
          <div className="py-8 text-center text-rose-400 text-sm">
            {error}
          </div>
        )}

        {/* Content when loaded */}
        {!isLoading && analysis && (
          <div className="space-y-6 mt-6">
            {/* Top Cards: Common Complaints & Missing Features */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Complaints / Pain Points */}
              <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/30">
                <div className="flex items-center space-x-2 text-rose-400 font-bold text-sm mb-3">
                  <AlertCircle className="h-4 w-4" />
                  <span>Kullanıcıların En Çok Şikayet Ettiği Konular</span>
                </div>
                <ul className="space-y-2 text-xs text-slate-300">
                  {analysis.common_complaints.map((c, i) => (
                    <li key={i} className="flex items-start space-x-2">
                      <span className="text-rose-400 font-bold">•</span>
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Feature Requests (Opportunity for you!) */}
              <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/30">
                <div className="flex items-center space-x-2 text-emerald-400 font-bold text-sm mb-3">
                  <Sparkles className="h-4 w-4" />
                  <span>Talep Edilen Eksik Özellikler (Fırsat!)</span>
                </div>
                <ul className="space-y-2 text-xs text-slate-300">
                  {analysis.feature_requests.map((f, i) => (
                    <li key={i} className="flex items-start space-x-2">
                      <span className="text-emerald-400 font-bold">•</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Sample Reviews */}
            {analysis.sample_reviews.length > 0 && (
              <div>
                <h4 className="text-sm font-bold text-white mb-3 flex items-center space-x-2">
                  <MessageSquare className="h-4 w-4 text-blue-400" />
                  <span>Gerçek Kullanıcı Yorum Örnekleri</span>
                </h4>
                <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                  {analysis.sample_reviews.map((r, i) => (
                    <div key={i} className="p-3 rounded-lg bg-slate-900/70 border border-slate-800 text-xs">
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center space-x-1">
                          {Array.from({ length: r.rating }).map((_, starIdx) => (
                            <Star key={starIdx} className="h-3 w-3 text-amber-400 fill-amber-400" />
                          ))}
                          <span className="font-bold text-white ml-1">{r.title}</span>
                        </div>
                        <span className="text-slate-500 text-[10px]">{r.author}</span>
                      </div>
                      <p className="text-slate-300 leading-relaxed">{r.content}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
