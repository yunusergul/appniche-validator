from fastapi import APIRouter
from backend.app.config import settings
from backend.app.models.schemas import AppleAdsCredentialsRequest
from backend.app.services.apple_search_ads import apple_ads_service

router = APIRouter(prefix="/settings", tags=["Settings & Apple Search Ads Credentials"])

@router.get("")
async def get_settings_status():
    """
    Returns current configuration status (whether live Apple Search Ads API is active).
    """
    has_creds = apple_ads_service._has_credentials()
    return {
        "apple_ads_live_connected": has_creds,
        "client_id_configured": bool(settings.APPLE_ADS_CLIENT_ID),
        "team_id_configured": bool(settings.APPLE_ADS_TEAM_ID),
        "key_id_configured": bool(settings.APPLE_ADS_KEY_ID),
        "private_key_configured": bool(settings.APPLE_ADS_PRIVATE_KEY),
        "mode": "Live Apple Search Ads API" if has_creds else "High-Fidelity ASO Intelligence Simulation",
        "default_country": settings.DEFAULT_COUNTRY
    }

@router.post("/apple-ads")
async def update_apple_ads_credentials(creds: AppleAdsCredentialsRequest):
    """
    Updates Apple Search Ads credentials at runtime.
    """
    if creds.client_id is not None:
        settings.APPLE_ADS_CLIENT_ID = creds.client_id
    if creds.team_id is not None:
        settings.APPLE_ADS_TEAM_ID = creds.team_id
    if creds.key_id is not None:
        settings.APPLE_ADS_KEY_ID = creds.key_id
    if creds.private_key_pem is not None:
        settings.APPLE_ADS_PRIVATE_KEY = creds.private_key_pem
    if creds.org_id is not None:
        settings.APPLE_ADS_ORG_ID = creds.org_id
        
    apple_ads_service._access_token = None
    token = await apple_ads_service.get_access_token()
    
    return {
        "success": True,
        "is_authenticated": token is not None,
        "message": "Apple Search Ads credentials updated successfully." if token else "Saved, but authentication failed. Please check your credentials."
    }
