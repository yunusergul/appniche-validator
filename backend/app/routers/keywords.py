from fastapi import APIRouter, HTTPException, Query
from backend.app.models.schemas import KeywordAnalysisResponse
from backend.app.services.apple_search_ads import apple_ads_service

router = APIRouter(prefix="/keywords", tags=["Apple Search Ads & Keywords"])

@router.get("/search-popularity", response_model=KeywordAnalysisResponse)
async def get_keyword_search_popularity(
    query: str = Query(..., min_length=1, description="Keyword or app idea to analyze"),
    country: str = Query("us", description="App Store storefront country code")
):
    """
    Returns Apple Search Ads Keyword Popularity Index (5-100), ranking difficulty,
    and related high-volume search term variations.
    """
    try:
        data = await apple_ads_service.analyze_keywords(query, country)
        return data
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to fetch keyword popularity: {str(e)}")
