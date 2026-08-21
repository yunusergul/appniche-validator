export interface KeywordPopularityItem {
  keyword: string;
  popularity: number; // 5 - 100
  difficulty: number; // 1 - 100
  intent: 'Commercial' | 'Informational' | 'Transactional' | 'Navigational';
  relevance: number;
  estimated_monthly_searches?: string;
}

export interface KeywordAnalysisResponse {
  query: string;
  country: string;
  source: string;
  primary_keyword_popularity: number;
  keywords: KeywordPopularityItem[];
  average_popularity: number;
  high_volume_keywords_count: number;
}

export interface CompetitorApp {
  id: string;
  name: string;
  developer: string;
  bundle_id?: string;
  icon_url: string;
  app_url: string;
  rating: number;
  rating_count: number;
  price: number;
  formatted_price: string;
  primary_genre: string;
  genres: string[];
  current_version_release_date?: string;
  days_since_last_update?: number;
  is_actively_maintained: boolean;
  description?: string;
  screenshots: string[];
  monetization_type: string;
  rank: number;
  // Revenue & Downloads Intelligence
  estimated_monthly_revenue: number;
  formatted_monthly_revenue: string;
  estimated_annual_revenue: number;
  formatted_annual_revenue: string;
  estimated_monthly_downloads: number;
  formatted_monthly_downloads: string;
  revenue_model_category: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  title: string;
  content: string;
  rating: number;
  date: string;
  vote_count?: number;
}

export interface CompetitorReviewAnalysis {
  app_id: string;
  app_name: string;
  total_reviews_analyzed: number;
  average_review_rating: number;
  common_complaints: string[];
  feature_requests: string[];
  praised_features: string[];
  sentiment_breakdown: Record<string, number>;
  sample_reviews: ReviewItem[];
}

export interface MarketOpportunityMetrics {
  demand_score: number;
  competition_score: number;
  monetization_potential_score: number;
  opportunity_index: number;
  verdict: string;
  verdict_summary: string;
  verdict_badge_color: string;
}

export interface MarketRevenueMetrics {
  total_niche_monthly_revenue: number;
  formatted_total_monthly_revenue: string;
  average_competitor_monthly_revenue: number;
  formatted_average_revenue: string;
  median_competitor_monthly_revenue: number;
  formatted_median_revenue: string;
  top_earner_name: string;
  top_earner_monthly_revenue: string;
  top_earner_downloads: string;
  total_monthly_downloads_pool: number;
  formatted_total_downloads_pool: string;
  subscription_dominance_pct: number;
  revenue_breakdown: Record<string, number>;
}

export interface ASOResult {
  recommended_title: string;
  recommended_subtitle: string;
  target_keyword_bank: string[];
  app_store_100_char_field: string;
}

export interface RiskItem {
  risk: string;
  mitigation: string;
}

export interface ValidationReport {
  query: string;
  country: string;
  timestamp: string;
  metrics: MarketOpportunityMetrics;
  revenue_metrics?: MarketRevenueMetrics;
  keyword_analysis: KeywordAnalysisResponse;
  competitors: CompetitorApp[];
  review_insights?: CompetitorReviewAnalysis;
  executive_summary: string;
  target_audience: string;
  recommended_usp: string;
  gap_analysis: string[];
  suggested_mvp_features: string[];
  pricing_strategy: string;
  aso_recommendations: ASOResult;
  risks_and_mitigation: RiskItem[];
}

export interface SettingsStatus {
  apple_ads_live_connected: boolean;
  client_id_configured: boolean;
  team_id_configured: boolean;
  key_id_configured: boolean;
  private_key_configured: boolean;
  mode: string;
  default_country: string;
}
