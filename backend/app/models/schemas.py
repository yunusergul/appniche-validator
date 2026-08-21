from typing import List, Optional, Dict, Any
from pydantic import BaseModel, Field

class KeywordPopularityItem(BaseModel):
    keyword: str
    popularity: int = Field(..., ge=5, le=100, description="Apple Search Ads Popularity Index (5-100)")
    difficulty: int = Field(..., ge=1, le=100, description="Estimated organic ranking difficulty")
    intent: str = Field(default="Commercial", description="Search Intent: Commercial, Navigational, Informational")
    relevance: float = Field(default=1.0, description="Relevance score (0.0 to 1.0)")
    estimated_monthly_searches: Optional[str] = None

class KeywordAnalysisResponse(BaseModel):
    query: str
    country: str
    source: str = Field(default="apple_search_ads", description="'apple_search_ads_live' or 'apple_search_ads_intelligence'")
    primary_keyword_popularity: int
    keywords: List[KeywordPopularityItem]
    average_popularity: float
    high_volume_keywords_count: int

class CompetitorApp(BaseModel):
    id: str
    name: str
    developer: str
    bundle_id: Optional[str] = None
    icon_url: str
    app_url: str
    rating: float
    rating_count: int
    price: float
    formatted_price: str
    primary_genre: str
    genres: List[str] = []
    current_version_release_date: Optional[str] = None
    days_since_last_update: Optional[int] = None
    is_actively_maintained: bool = True
    description: Optional[str] = None
    screenshots: List[str] = []
    monetization_type: str = "Free"  # Free, Freemium, Paid, Subscription
    rank: int = 1
    # Revenue Intelligence Fields
    estimated_monthly_revenue: float = 0.0
    formatted_monthly_revenue: str = "$0 / ay"
    estimated_annual_revenue: float = 0.0
    formatted_annual_revenue: str = "$0 / yıl"
    estimated_monthly_downloads: int = 0
    formatted_monthly_downloads: str = "0 / ay"
    revenue_model_category: str = "Freemium"  # Subscription MRR, One-Time IAP, Paid Upfront, Ad-Supported

class ReviewItem(BaseModel):
    id: str
    author: str
    title: str
    content: str
    rating: int
    date: str
    vote_count: Optional[int] = 0

class CompetitorReviewAnalysis(BaseModel):
    app_id: str
    app_name: str
    total_reviews_analyzed: int
    average_review_rating: float
    common_complaints: List[str]
    feature_requests: List[str]
    praised_features: List[str]
    sentiment_breakdown: Dict[str, int]
    sample_reviews: List[ReviewItem] = []

class MarketOpportunityMetrics(BaseModel):
    demand_score: int = Field(..., ge=0, le=100, description="0-100 Search Demand based on Apple Search Ads index")
    competition_score: int = Field(..., ge=0, le=100, description="0-100 Competition Intensity")
    monetization_potential_score: int = Field(..., ge=0, le=100, description="0-100 Revenue & Pricing Viability")
    opportunity_index: int = Field(..., ge=0, le=100, description="Overall Market Opportunity Score")
    verdict: str = Field(..., description="HIGH OPPORTUNITY, MODERATE, HIGH COMPETITION, LOW DEMAND")
    verdict_summary: str
    verdict_badge_color: str  # emerald, blue, amber, rose

class MarketRevenueMetrics(BaseModel):
    total_niche_monthly_revenue: float
    formatted_total_monthly_revenue: str
    average_competitor_monthly_revenue: float
    formatted_average_revenue: str
    median_competitor_monthly_revenue: float
    formatted_median_revenue: str
    top_earner_name: str
    top_earner_monthly_revenue: str
    top_earner_downloads: str
    total_monthly_downloads_pool: int
    formatted_total_downloads_pool: str
    subscription_dominance_pct: int
    revenue_breakdown: Dict[str, int]  # e.g. {"Subscription": 65, "One-Time": 25, "Paid": 10}

class ValidationReport(BaseModel):
    query: str
    country: str
    timestamp: str
    metrics: MarketOpportunityMetrics
    revenue_metrics: Optional[MarketRevenueMetrics] = None
    keyword_analysis: KeywordAnalysisResponse
    competitors: List[CompetitorApp]
    review_insights: Optional[CompetitorReviewAnalysis] = None
    executive_summary: str
    target_audience: str
    recommended_usp: str
    gap_analysis: List[str]
    suggested_mvp_features: List[str]
    pricing_strategy: str
    aso_recommendations: Dict[str, Any]
    risks_and_mitigation: List[Dict[str, str]]

class ValidationRequest(BaseModel):
    query: str = Field(..., min_length=2, description="App idea, category, or main keyword to validate")
    country: str = Field(default="us", description="App Store Country / Storefront (us, tr, gb, de, etc.)")
    limit_competitors: int = Field(default=15, ge=5, le=50)

class AppleAdsCredentialsRequest(BaseModel):
    client_id: Optional[str] = None
    team_id: Optional[str] = None
    key_id: Optional[str] = None
    private_key_pem: Optional[str] = None
    org_id: Optional[str] = None
