#!/usr/bin/env python3
"""
App Store Market & Apple Search Ads Intelligence MCP Server
Exposes tools for App Store market validation, keyword popularity (5-100),
competitor intelligence, and customer review mining.
"""
import sys
import os
import json
import asyncio

# Ensure project root is in sys.path
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
if BASE_DIR not in sys.path:
    sys.path.insert(0, BASE_DIR)

from mcp.server import MCPServer
from backend.app.services.apple_search_ads import apple_ads_service
from backend.app.services.itunes_search import itunes_service
from backend.app.services.app_store_reviews import reviews_service
from backend.app.services.market_analyzer import market_analyzer
from backend.app.services.ai_advisor import generate_ai_report_fallback

mcp = MCPServer(
    name="app-store-market-intelligence",
    version="1.0.0",
    description="Apple Search Ads (5-100 Popularity) & App Store Competitor Market Validation Engine"
)

@mcp.tool(
    name="validate_app_market",
    description=(
        "Performs complete pre-launch market validation for an App Store idea or keyword. "
        "Returns Market Opportunity Score (0-100), Search Demand, Competition Intensity, "
        "Monetization Potential, live competitors, user complaints, recommended USP, MVP roadmap, and ASO keywords."
    )
)
async def validate_app_market(
    query: str,
    country: str = "us",
    limit_competitors: int = 15
) -> str:
    """
    Validates whether there is real market demand and paying buyers for an app idea.
    
    Args:
        query: App idea or main keyword to validate (e.g. 'AI Calorie Scanner', 'Habit Tracker')
        country: App Store country code (us, tr, gb, de, etc.)
        limit_competitors: Number of competitors to inspect (5 to 30)
    """
    country_clean = country.lower().strip()
    
    # 1. Concurrently fetch keyword data and competitors
    kw_task = apple_ads_service.analyze_keywords(query, country_clean)
    comp_task = itunes_service.search_competitors(query, country_clean, limit=limit_competitors)
    
    kw_data, competitors = await asyncio.gather(kw_task, comp_task)
    
    # 2. Review mining
    top_reviews = None
    if competitors:
        top_app = competitors[0]
        raw_reviews = await reviews_service.fetch_app_reviews(top_app.id, country_clean)
        top_reviews = reviews_service.analyze_reviews(
            top_app.id,
            top_app.name,
            raw_reviews,
            top_app.description or ""
        )
        
    # 3. Metrics & Revenue Intelligence
    metrics = market_analyzer.compute_metrics(kw_data, competitors)
    revenue_metrics = market_analyzer.compute_revenue_metrics(competitors)
    gaps = market_analyzer.extract_market_gaps(competitors, top_reviews)
    
    # 4. Strategic AI Dossier
    report = generate_ai_report_fallback(
        query=query,
        country=country_clean,
        metrics=metrics,
        keyword_data=kw_data,
        competitors=competitors,
        review_insights=top_reviews
    )
    
    result = {
        "query": query,
        "country": country_clean.upper(),
        "market_opportunity_score": f"{metrics.opportunity_index}/100",
        "verdict": metrics.verdict,
        "verdict_summary": metrics.verdict_summary,
        "market_revenue_intelligence": {
            "total_niche_monthly_revenue": revenue_metrics.formatted_total_monthly_revenue,
            "average_competitor_monthly_revenue": revenue_metrics.formatted_average_revenue,
            "median_competitor_monthly_revenue": revenue_metrics.formatted_median_revenue,
            "top_earning_app": f"{revenue_metrics.top_earner_name} ({revenue_metrics.top_earner_monthly_revenue})",
            "total_monthly_downloads_pool": revenue_metrics.formatted_total_downloads_pool,
            "subscription_dominance": f"%{revenue_metrics.subscription_dominance_pct} Subscription MRR"
        },
        "metrics": {
            "demand_score": f"{metrics.demand_score}/100 (Apple Search Ads Popularity & Volume)",
            "competition_score": f"{metrics.competition_score}/100 (Competitor Dominance & Ratings)",
            "monetization_potential_score": f"{metrics.monetization_potential_score}/100 (Commercial/Subscription viability)"
        },
        "apple_search_ads_keywords": [
            {
                "keyword": k.keyword,
                "apple_popularity": f"{k.popularity}/100",
                "difficulty": f"%{k.difficulty}",
                "intent": k.intent,
                "monthly_searches_est": k.estimated_monthly_searches
            }
            for k in kw_data.keywords[:10]
        ],
        "top_competitors": [
            {
                "rank": c.rank,
                "name": c.name,
                "developer": c.developer,
                "rating": f"{c.rating}⭐ ({c.rating_count:,} reviews)",
                "estimated_monthly_revenue": c.formatted_monthly_revenue,
                "estimated_annual_revenue": c.formatted_annual_revenue,
                "estimated_monthly_downloads": c.formatted_monthly_downloads,
                "monetization_model": c.revenue_model_category,
                "price": c.formatted_price,
                "days_since_update": c.days_since_last_update,
                "is_active": c.is_actively_maintained,
                "url": c.app_url
            }
            for c in competitors[:8]
        ],
        "competitor_review_complaints": top_reviews.common_complaints if top_reviews else [],
        "competitor_missing_features": top_reviews.feature_requests if top_reviews else [],
        "strategy": {
            "recommended_usp": report["recommended_usp"],
            "target_audience": report["target_audience"],
            "suggested_mvp_v1_features": report["suggested_mvp_features"],
            "pricing_strategy": report["pricing_strategy"],
            "market_gaps": gaps,
            "aso_recommendations": report["aso_recommendations"],
            "risks_and_mitigation": report["risks_and_mitigation"]
        }
    }
    
    return json.dumps(result, indent=2, ensure_ascii=False)

@mcp.tool(
    name="get_keyword_popularity",
    description="Queries Apple Search Ads Keyword Popularity Index (5-100), ranking difficulty, search intent, and related search variations."
)
async def get_keyword_popularity(query: str, country: str = "us") -> str:
    """
    Fetches Apple Search Ads Search Popularity (5-100) and related keyword search volume brackets.
    """
    data = await apple_ads_service.analyze_keywords(query, country.lower().strip())
    result = {
        "query": data.query,
        "country": data.country.upper(),
        "source": data.source,
        "primary_keyword_popularity": f"{data.primary_keyword_popularity}/100",
        "average_popularity": data.average_popularity,
        "keywords": [
            {
                "keyword": k.keyword,
                "apple_popularity": f"{k.popularity}/100",
                "difficulty": f"%{k.difficulty}",
                "intent": k.intent,
                "estimated_monthly_searches": k.estimated_monthly_searches
            }
            for k in data.keywords
        ]
    }
    return json.dumps(result, indent=2, ensure_ascii=False)

@mcp.tool(
    name="search_competitor_apps",
    description="Searches live App Store apps via iTunes Search API with ratings, rating counts, pricing model, update dates, and abandonment indicators."
)
async def search_competitor_apps(term: str, country: str = "us", limit: int = 15) -> str:
    """
    Searches live competitor apps on the Apple App Store.
    """
    apps = await itunes_service.search_competitors(term, country.lower().strip(), limit)
    result = [
        {
            "rank": a.rank,
            "id": a.id,
            "name": a.name,
            "developer": a.developer,
            "rating": a.rating,
            "rating_count": a.rating_count,
            "monetization": a.monetization_type,
            "price": a.formatted_price,
            "category": a.primary_genre,
            "days_since_last_update": a.days_since_last_update,
            "is_actively_maintained": a.is_actively_maintained,
            "app_url": a.app_url
        }
        for a in apps
    ]
    return json.dumps(result, indent=2, ensure_ascii=False)

@mcp.tool(
    name="analyze_competitor_reviews",
    description="Fetches and analyzes App Store customer reviews for any app ID, extracting common user complaints, pain points, and requested features."
)
async def analyze_competitor_reviews(app_id: str, country: str = "us") -> str:
    """
    Analyzes user reviews of a competitor app to find pain points and feature gaps.
    """
    app_info = await itunes_service.lookup_app(app_id, country.lower().strip())
    app_name = app_info.name if app_info else f"App {app_id}"
    raw_reviews = await reviews_service.fetch_app_reviews(app_id, country.lower().strip())
    analysis = reviews_service.analyze_reviews(
        app_id,
        app_name,
        raw_reviews,
        app_info.description if app_info else ""
    )
    
    result = {
        "app_id": analysis.app_id,
        "app_name": analysis.app_name,
        "total_reviews_analyzed": analysis.total_reviews_analyzed,
        "average_review_rating": analysis.average_review_rating,
        "common_complaints": analysis.common_complaints,
        "feature_requests": analysis.feature_requests,
        "praised_features": analysis.praised_features,
        "sentiment_breakdown": analysis.sentiment_breakdown,
        "sample_reviews": [
            {
                "rating": r.rating,
                "title": r.title,
                "content": r.content,
                "author": r.author
            }
            for r in analysis.sample_reviews[:5]
        ]
    }
    return json.dumps(result, indent=2, ensure_ascii=False)

if __name__ == "__main__":
    mcp.run(transport="stdio")
