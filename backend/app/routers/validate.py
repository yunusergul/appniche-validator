import asyncio
from datetime import datetime, timezone
from fastapi import APIRouter, HTTPException
from backend.app.models.schemas import ValidationRequest, ValidationReport
from backend.app.services.apple_search_ads import apple_ads_service
from backend.app.services.itunes_search import itunes_service
from backend.app.services.app_store_reviews import reviews_service
from backend.app.services.market_analyzer import market_analyzer
from backend.app.services.ai_advisor import generate_ai_report_fallback

router = APIRouter(prefix="/validate", tags=["Market Validation"])

@router.post("", response_model=ValidationReport)
async def validate_app_niche(request: ValidationRequest):
    """
    Main Pre-launch Market Validation Pipeline.
    Combines:
    1. Apple Search Ads Keyword Popularity (5-100) & Search Terms
    2. iTunes Search API Competitor Extraction & Pricing Analysis
    3. Competitor Review Sentiment Mining
    4. Market Demand, Competition & Opportunity Scoring
    5. Actionable ASO, USP & MVP Roadmap Report
    """
    query = request.query.strip()
    country = request.country.lower().strip()
    
    if not query:
        raise HTTPException(status_code=400, detail="Query cannot be empty.")

    try:
        # Run keyword analysis and competitor lookup concurrently
        keyword_task = apple_ads_service.analyze_keywords(query, country)
        competitor_task = itunes_service.search_competitors(query, country, limit=request.limit_competitors)
        
        keyword_data, competitors = await asyncio.gather(keyword_task, competitor_task)
        
        # Analyze reviews of top competitor if available
        top_competitor_reviews = None
        if competitors:
            top_app = competitors[0]
            raw_reviews = await reviews_service.fetch_app_reviews(top_app.id, country)
            top_competitor_reviews = reviews_service.analyze_reviews(
                top_app.id,
                top_app.name,
                raw_reviews,
                top_app.description or ""
            )
            
        # Calculate market opportunity & revenue metrics
        metrics = market_analyzer.compute_metrics(keyword_data, competitors)
        revenue_metrics = market_analyzer.compute_revenue_metrics(competitors)
        
        # Extract market gaps
        gaps = market_analyzer.extract_market_gaps(competitors, top_competitor_reviews)
        
        # Generate strategic dossier
        strategic_report = generate_ai_report_fallback(
            query=query,
            country=country,
            metrics=metrics,
            keyword_data=keyword_data,
            competitors=competitors,
            review_insights=top_competitor_reviews
        )
        
        return ValidationReport(
            query=query,
            country=country.upper(),
            timestamp=datetime.now(timezone.utc).isoformat(),
            metrics=metrics,
            revenue_metrics=revenue_metrics,
            keyword_analysis=keyword_data,
            competitors=competitors,
            review_insights=top_competitor_reviews,
            executive_summary=strategic_report["executive_summary"],
            target_audience=strategic_report["target_audience"],
            recommended_usp=strategic_report["recommended_usp"],
            gap_analysis=gaps,
            suggested_mvp_features=strategic_report["suggested_mvp_features"],
            pricing_strategy=strategic_report["pricing_strategy"],
            aso_recommendations=strategic_report["aso_recommendations"],
            risks_and_mitigation=strategic_report["risks_and_mitigation"]
        )
        
    except Exception as e:
        print(f"[ValidateRouter] Error during validation: {e}")
        raise HTTPException(status_code=500, detail=f"Market validation error: {str(e)}")
