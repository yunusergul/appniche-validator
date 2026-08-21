from fastapi import APIRouter, HTTPException, Query, Path
from typing import List
from backend.app.models.schemas import CompetitorApp, CompetitorReviewAnalysis
from backend.app.services.itunes_search import itunes_service
from backend.app.services.app_store_reviews import reviews_service

router = APIRouter(prefix="/competitors", tags=["App Store Competitor Intelligence"])

@router.get("/search", response_model=List[CompetitorApp])
async def search_competitor_apps(
    term: str = Query(..., min_length=1, description="App title, category, or keyword"),
    country: str = Query("us", description="Storefront country code"),
    limit: int = Query(20, ge=1, le=50)
):
    """
    Searches live App Store apps via iTunes Search API with ratings, monetization, and update freshness.
    """
    try:
        results = await itunes_service.search_competitors(term, country, limit)
        return results
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to search competitors: {str(e)}")

@router.get("/{app_id}/reviews", response_model=CompetitorReviewAnalysis)
async def get_competitor_reviews(
    app_id: str = Path(..., description="Apple Track ID of the competitor app"),
    country: str = Query("us", description="Storefront country code")
):
    """
    Fetches and analyzes competitor App Store reviews to uncover user complaints, missing features, and sentiment.
    """
    try:
        app_info = await itunes_service.lookup_app(app_id, country)
        app_name = app_info.name if app_info else f"App ID {app_id}"
        
        raw_reviews = await reviews_service.fetch_app_reviews(app_id, country)
        analysis = reviews_service.analyze_reviews(
            app_id,
            app_name,
            raw_reviews,
            app_info.description if app_info else ""
        )
        return analysis
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to fetch competitor reviews: {str(e)}")
