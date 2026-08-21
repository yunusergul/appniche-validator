import React from 'react';
import { ValidationReport } from '../types';
import { Lightbulb, Target, CheckCircle, DollarSign, ShieldAlert, Sparkles, Award, Layers } from 'lucide-react';

interface AIStrategyDossierProps {
  report: ValidationReport;
}

export const AIStrategyDossier: React.FC<AIStrategyDossierProps> = ({ report }) => {
  return (
    <div className="space-y-6 mb-12">
      {/* 1. Recommended USP & Market Gap Banner */}
      <div className="glass-panel rounded-2xl p-6 sm:p-8 shadow-xl border-l-4 border-l-blue-500">
        <div className="flex items-center space-x-2 text-blue-400 font-bold text-sm uppercase tracking-wider mb-2">
          <Award className="h-4 w-4" />
          <span>Önerilen Farklılaşma Stratejisi (USP - Unique Selling Proposition)</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">
          "{report.recommended_usp}"
        </h3>
        <p className="text-slate-300 text-sm leading-relaxed mb-4">
          {report.executive_summary}
        </p>

        {/* Market Gaps Checklist */}
        <div className="mt-4 pt-4 border-t border-slate-800">
          <span className="text-xs font-bold uppercase text-slate-400 block mb-2">
            Pazardaki Boşluklar & Kullanıcı İhtiyaçları:
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
            {report.gap_analysis.map((gap, i) => (
              <div key={i} className="flex items-start space-x-2 bg-slate-900/60 p-2.5 rounded-lg border border-slate-800">
                <CheckCircle className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{gap}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Target Audience & MVP Scope & Pricing Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Target Audience */}
        <div className="glass-panel rounded-2xl p-6 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center space-x-2 text-indigo-400 font-bold text-xs uppercase tracking-wider mb-3">
              <Target className="h-4 w-4" />
              <span>Hedef Kitle & İdeal Kullanıcı</span>
            </div>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              {report.target_audience}
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-800/80 text-[11px] text-slate-500">
            Odak: Yüksek yaşam boyu değeri (LTV) ve düşük edinme maliyeti (CAC)
          </div>
        </div>

        {/* Suggested MVP Scope */}
        <div className="glass-panel rounded-2xl p-6 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center space-x-2 text-emerald-400 font-bold text-xs uppercase tracking-wider mb-3">
              <Layers className="h-4 w-4" />
              <span>Önerilen MVP Özellikleri (V1 Sürümü)</span>
            </div>
            <ul className="space-y-2 text-xs text-slate-300">
              {report.suggested_mvp_features.map((feat, i) => (
                <li key={i} className="flex items-start space-x-2">
                  <span className="text-emerald-400 font-bold">•</span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Monetization & Pricing Strategy */}
        <div className="glass-panel rounded-2xl p-6 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center space-x-2 text-blue-400 font-bold text-xs uppercase tracking-wider mb-3">
              <DollarSign className="h-4 w-4" />
              <span>Monetizasyon & Fiyatlandırma</span>
            </div>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-3">
              {report.pricing_strategy}
            </p>
          </div>
          <div className="mt-3 p-2.5 rounded-lg bg-blue-500/10 border border-blue-500/20 text-[11px] text-blue-300">
            💡 İpucu: İlk paywall gösterimini 2. oturumda yaparak App Store onayını ve kullanıcı güvenini hızlandırın.
          </div>
        </div>
      </div>

      {/* 3. ASO Blueprint & Risk Matrix Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* ASO Blueprint */}
        <div className="glass-panel rounded-2xl p-6 shadow-xl">
          <div className="flex items-center space-x-2 text-purple-400 font-bold text-xs uppercase tracking-wider mb-4">
            <Sparkles className="h-4 w-4" />
            <span>App Store Optimization (ASO) Şablonu</span>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <span className="text-slate-400 block text-[11px] font-semibold mb-1">Önerilen Başlık (30 Karakter):</span>
              <div className="p-2.5 rounded-lg bg-slate-900 font-mono text-white border border-slate-800">
                {report.aso_recommendations.recommended_title}
              </div>
            </div>

            <div>
              <span className="text-slate-400 block text-[11px] font-semibold mb-1">Önerilen Alt Başlık (30 Karakter):</span>
              <div className="p-2.5 rounded-lg bg-slate-900 font-mono text-slate-300 border border-slate-800">
                {report.aso_recommendations.recommended_subtitle}
              </div>
            </div>

            <div>
              <span className="text-slate-400 block text-[11px] font-semibold mb-1">App Store Connect 100 Karakter Anahtar Kelime Alanı:</span>
              <div className="p-2.5 rounded-lg bg-slate-900 font-mono text-blue-300 border border-slate-800 break-all">
                {report.aso_recommendations.app_store_100_char_field}
              </div>
            </div>
          </div>
        </div>

        {/* Risk & Mitigation Matrix */}
        <div className="glass-panel rounded-2xl p-6 shadow-xl">
          <div className="flex items-center space-x-2 text-amber-400 font-bold text-xs uppercase tracking-wider mb-4">
            <ShieldAlert className="h-4 w-4" />
            <span>Riskler & Önleme Stratejileri</span>
          </div>

          <div className="space-y-3">
            {report.risks_and_mitigation.map((item, i) => (
              <div key={i} className="p-3 rounded-lg bg-slate-900/80 border border-slate-800 text-xs">
                <div className="font-bold text-rose-400 mb-1 flex items-center space-x-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                  <span>Risk: {item.risk}</span>
                </div>
                <p className="text-slate-300 pl-3 border-l border-slate-700 mt-1">
                  <strong className="text-emerald-400">Çözüm:</strong> {item.mitigation}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
