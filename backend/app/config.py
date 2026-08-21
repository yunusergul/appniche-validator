import os
from pydantic import BaseModel
from dotenv import load_dotenv

load_dotenv()

class Settings(BaseModel):
    PROJECT_NAME: str = "AppNiche Validator - Apple Search Ads & App Store Market Intelligence"
    VERSION: str = "1.0.0"
    API_PREFIX: str = "/api"
    
    # Apple Search Ads API Credentials (Optional - can be configured in UI or .env)
    APPLE_ADS_CLIENT_ID: str = os.getenv("APPLE_ADS_CLIENT_ID", "")
    APPLE_ADS_TEAM_ID: str = os.getenv("APPLE_ADS_TEAM_ID", "")
    APPLE_ADS_KEY_ID: str = os.getenv("APPLE_ADS_KEY_ID", "")
    APPLE_ADS_PRIVATE_KEY: str = os.getenv("APPLE_ADS_PRIVATE_KEY", "")
    APPLE_ADS_ORG_ID: str = os.getenv("APPLE_ADS_ORG_ID", "")
    
    # OpenAI / LLM API Key (Optional for enriched AI summary)
    OPENAI_API_KEY: str = os.getenv("OPENAI_API_KEY", "")
    
    # Default storefront
    DEFAULT_COUNTRY: str = os.getenv("DEFAULT_COUNTRY", "us")

settings = Settings()
