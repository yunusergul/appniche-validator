import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { SearchHero } from './components/SearchHero';
import { OpportunityScoreCard } from './components/OpportunityScoreCard';
import { KeywordPopularityView } from './components/KeywordPopularityView';
import { CompetitorMatrix } from './components/CompetitorMatrix';
import { AIStrategyDossier } from './components/AIStrategyDossier';
import { ReviewInsightsModal } from './components/ReviewInsightsModal';
import { SettingsModal } from './components/SettingsModal';
import { ValidationReport, CompetitorApp, SettingsStatus } from './types';
import { validateAppIdea, getSettingsStatus } from './services/api';
import { Layers, Key, LayoutGrid, FileText, Download, Share2, Sparkles, Loader2 } from 'lucide-react';

export function App() {
  const [report, setReport] = useState<ValidationReport | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [selectedCountry, setSelectedCountry] = useState('us');
  const [activeTab, setActiveTab] = useState<'strategy' | 'keywords' | 'competitors'>('strategy');
  const [selectedAppForReviews, setSelectedAppForReviews] = useState<CompetitorApp | null>(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [settings, setSettings] = useState<SettingsStatus | null>(null);

  const loadingSteps = [
    'Apple Search Ads Popülerlik İndeksi (5-100) taranıyor...',
    'App Store canlı rakip uygulamaları çekiliyor...',
    'Kullanıcı şikayetleri ve eksik özellikler madenciliği yapılıyor...',
    'Pazar Fırsat Skoru ve MVP strateji raporu hazırlanıyor...'
  ];

  // Fetch settings status on mount
  const refreshSettings = () => {
    getSettingsStatus()
      .then(setSettings)
      .catch((err) => console.error('Settings error:', err));
  };

  useEffect(() => {
    refreshSettings();
  }, []);

  // Handle Validation Search
  const handleSearch = async (query: string, country: string) => {
    setIsLoading(true);
    setError(null);
    setLoadingStep(0);

    const stepInterval = setInterval(() => {
      setLoadingStep((prev) => (prev < loadingSteps.length - 1 ? prev + 1 : prev));
    }, 1200);

    try {
      const data = await validateAppIdea(query, country, 18);
      setReport(data);
      setActiveTab('strategy');
    } catch (err: any) {
      setError(err.message || 'Pazar doğrulanırken bir hata oluştu');
    } finally {
      clearInterval(stepInterval);
      setIsLoading(false);
    }
  };

  const handleExportMarkdown = () => {
    if (!report) return;
    const rev = report.revenue_metrics;
    const content = `# App Store Pazar Doğrulama Raporu: ${report.query}
**Mağaza:** ${report.country} | **Tarih:** ${new Date(report.timestamp).toLocaleDateString()}
**Fırsat Skoru:** ${report.metrics.opportunity_index}/100 - ${report.metrics.verdict}

## 1. Pazar & Gelir Metrikleri
- **Arama Talebi:** ${report.metrics.demand_score}/100
- **Rekabet Zorluğu:** ${report.metrics.competition_score}/100
- **Gelir Potansiyeli:** ${report.metrics.monetization_potential_score}/100
${rev ? `- **Toplam Niş Gelir Havuzu:** ${rev.formatted_total_monthly_revenue} (~${rev.formatted_total_downloads_pool} indirme/ay)
- **Ortalama Rakip Geliri:** ${rev.formatted_average_revenue} (Medyan: ${rev.formatted_median_revenue})
- **Pazar Lideri:** ${rev.top_earner_name} (${rev.top_earner_monthly_revenue})` : ''}

## 2. Yönetici Özeti & USP
- **Önerilen USP:** ${report.recommended_usp}
- **Özet:** ${report.executive_summary}
- **Hedef Kitle:** ${report.target_audience}

## 3. Önerilen MVP Özellikleri
${report.suggested_mvp_features.map((f) => `- ${f}`).join('\n')}

## 4. Apple Search Ads Anahtar Kelimeler (5-100)
${report.keyword_analysis.keywords.map((k) => `- **${k.keyword}**: Popülerlik ${k.popularity}/100, Zorluk %${k.difficulty}, Niyet: ${k.intent}`).join('\n')}

## 5. Başlıca Rakipler ve Tahmini Gelirleri
${report.competitors.map((c) => `- **#${c.rank} ${c.name}** (${c.developer}) - Gelir: **${c.formatted_monthly_revenue}** (${c.formatted_monthly_downloads}) - Puan: ${c.rating}⭐ (${c.rating_count} yorum) - Model: ${c.revenue_model_category}`).join('\n')}
`;

    const blob = new Blob([content], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Pazar-Raporu-${report.query.replace(/\s+/g, '-')}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-blue-500 selection:text-white">
      {/* Top Header */}
      <Header
        settings={settings}
        onOpenSettings={() => setIsSettingsOpen(true)}
        selectedCountry={selectedCountry}
        onSelectCountry={setSelectedCountry}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        {/* Search Hero */}
        <SearchHero
          onSearch={handleSearch}
          isLoading={isLoading}
          selectedCountry={selectedCountry}
          onSelectCountry={setSelectedCountry}
        />

        {/* Loading Step Animation */}
        {isLoading && (
          <div className="my-12 max-w-lg mx-auto glass-panel p-6 rounded-2xl text-center shadow-2xl border border-blue-500/30">
            <Loader2 className="h-10 w-10 text-blue-500 animate-spin mx-auto mb-4" />
            <h3 className="text-base font-bold text-white mb-2">Pazar Verileri Derleniyor</h3>
            <p className="text-xs text-blue-400 font-medium animate-pulse">
              {loadingSteps[loadingStep]}
            </p>
            <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden mt-4">
              <div
                className="bg-blue-500 h-full rounded-full transition-all duration-700"
                style={{ width: `${((loadingStep + 1) / loadingSteps.length) * 100}%` }}
              />
            </div>
          </div>
        )}

        {/* Error Notification */}
        {error && (
          <div className="my-8 max-w-2xl mx-auto p-4 rounded-xl bg-rose-950/40 border border-rose-500/40 text-rose-300 text-sm text-center">
            {error}
          </div>
        )}

        {/* Report Content */}
        {report && !isLoading && (
          <div className="mt-8 space-y-6">
            {/* Top Opportunity Score Card */}
            <OpportunityScoreCard
              metrics={report.metrics}
              query={report.query}
              country={report.country}
            />

            {/* Navigation Tabs & Actions */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
              {/* Tabs */}
              <div className="flex items-center space-x-2 bg-slate-900/80 p-1.5 rounded-xl border border-slate-800 self-start">
                <button
                  onClick={() => setActiveTab('strategy')}
                  className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    activeTab === 'strategy'
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <FileText className="h-4 w-4" />
                  <span>Strateji & MVP Raporu</span>
                </button>

                <button
                  onClick={() => setActiveTab('keywords')}
                  className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    activeTab === 'keywords'
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Key className="h-4 w-4" />
                  <span>Search Ads Popülerliği ({report.keyword_analysis.keywords.length})</span>
                </button>

                <button
                  onClick={() => setActiveTab('competitors')}
                  className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    activeTab === 'competitors'
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <LayoutGrid className="h-4 w-4" />
                  <span>Rakipler ({report.competitors.length})</span>
                </button>
              </div>

              {/* Action Buttons: Export Markdown */}
              <div className="flex items-center space-x-2 self-end sm:self-auto">
                <button
                  onClick={handleExportMarkdown}
                  className="inline-flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white text-xs font-medium transition-all shadow-sm cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Raporu İndir (.MD)</span>
                </button>
              </div>
            </div>

            {/* Tab Views */}
            {activeTab === 'strategy' && <AIStrategyDossier report={report} />}
            {activeTab === 'keywords' && <KeywordPopularityView keywordData={report.keyword_analysis} />}
            {activeTab === 'competitors' && (
              <CompetitorMatrix
                competitors={report.competitors}
                revenueMetrics={report.revenue_metrics}
                onSelectAppReviews={(app) => setSelectedAppForReviews(app)}
              />
            )}
          </div>
        )}
      </main>

      {/* Competitor Review Insights Modal */}
      <ReviewInsightsModal
        app={selectedAppForReviews}
        country={selectedCountry}
        onClose={() => setSelectedAppForReviews(null)}
      />

      {/* Apple Search Ads Credentials Modal */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={settings}
        onSettingsUpdated={refreshSettings}
      />
    </div>
  );
}

export default App;
