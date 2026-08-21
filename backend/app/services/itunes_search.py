import httpx
from datetime import datetime, timezone
from typing import List, Optional, Dict, Any, Tuple
from backend.app.models.schemas import CompetitorApp

class iTunesSearchService:
    """
    Service for querying Apple's iTunes Search API and App Store lookup endpoints.
    Fetches real-time competitor apps, ratings, update frequency, pricing metadata,
    and computes estimated monthly & annual revenue and downloads.
    """
    
    SEARCH_URL = "https://itunes.apple.com/search"
    LOOKUP_URL = "https://itunes.apple.com/lookup"

    def _determine_monetization(self, app_data: Dict[str, Any]) -> Tuple[str, str]:
        """
        Returns (monetization_type, revenue_model_category)
        """
        price = app_data.get("price", 0.0)
        formatted_price = str(app_data.get("formattedPrice", "Free")).lower()
        description = app_data.get("description", "").lower()
        
        if price > 0 or (formatted_price != "free" and "$" in formatted_price):
            return "Paid", "Paid Upfront"
            
        subscription_terms = [
            "subscription", "auto-renew", "monthly", "yearly", "annual",
            "in-app purchase", "premium membership", "pro plan", "free trial", "subscribing"
        ]
        if any(term in description for term in subscription_terms):
            return "Subscription / Freemium", "Subscription MRR"
            
        return "Free / In-App Purchase", "One-Time IAP"

    def _calculate_days_since_update(self, release_date_str: Optional[str]) -> Optional[int]:
        if not release_date_str:
            return None
        try:
            clean_date = release_date_str.replace("Z", "+00:00")
            release_dt = datetime.fromisoformat(clean_date)
            now = datetime.now(timezone.utc)
            delta = now - release_dt
            return max(0, delta.days)
        except Exception:
            return None

    def _calculate_days_since_original_release(self, original_date_str: Optional[str]) -> int:
        if not original_date_str:
            return 730  # Default 2 years
        try:
            clean_date = original_date_str.replace("Z", "+00:00")
            release_dt = datetime.fromisoformat(clean_date)
            now = datetime.now(timezone.utc)
            delta = now - release_dt
            return max(30, delta.days)
        except Exception:
            return 730

    def _estimate_competitor_revenue_and_downloads(
        self,
        rating_count: int,
        price: float,
        genre: str,
        monetization_type: str,
        revenue_model: str,
        days_alive: int,
        rank: int
    ) -> Tuple[float, int]:
        """
        Industry-standard ASO revenue estimation heuristic (similar to Sensor Tower / App Magic).
        Computes (estimated_monthly_revenue_usd, estimated_monthly_downloads).
        """
        months_alive = max(1.0, days_alive / 30.4)
        
        # 1. Rating velocity (ratings gained per month)
        monthly_rating_velocity = rating_count / months_alive
        
        # 2. Download multiplier (1 rating = 35-65 downloads for consumer apps with StoreKit prompt)
        download_multiplier = 45.0
        
        # Rank-based recency boost: Top 3 apps get more current organic volume
        rank_multiplier = max(1.0, 1.8 - (rank * 0.08))
        
        est_monthly_downloads = int(max(
            monthly_rating_velocity * download_multiplier * rank_multiplier,
            rating_count * 0.04  # Minimum baseline for apps with ratings
        ))
        
        # Genre specific ARPU / ARPPU factors
        genre_arpu_factor = 1.0
        genre_lower = genre.lower()
        if any(g in genre_lower for g in ["business", "finance", "productivity", "medical"]):
            genre_arpu_factor = 1.45
        elif any(g in genre_lower for g in ["health", "fitness", "lifestyle", "education"]):
            genre_arpu_factor = 1.20
        elif any(g in genre_lower for g in ["utilities", "tools", "weather"]):
            genre_arpu_factor = 0.95
        else:
            genre_arpu_factor = 0.85

        # 3. Revenue calculation based on model
        if revenue_model == "Paid Upfront" and price > 0:
            # 70% developer net cut
            monthly_revenue = est_monthly_downloads * price * 0.70
        elif revenue_model == "Subscription MRR":
            # Typical conversion: 3.5% to 5.5%
            conv_rate = 0.045
            # Average monthly subscription equivalent ($4.99/mo to $29.99/yr normalized)
            avg_sub_value = 6.50 * genre_arpu_factor
            monthly_revenue = est_monthly_downloads * conv_rate * avg_sub_value * 0.85
        elif revenue_model == "One-Time IAP":
            # Typical one-time unlock conversion: 3.0%
            conv_rate = 0.032
            avg_iap_value = 3.99 * genre_arpu_factor
            monthly_revenue = est_monthly_downloads * conv_rate * avg_iap_value * 0.70
        else:
            # Ad-supported free apps: eCPM ~$2.50 per 1000 impressions
            monthly_revenue = (est_monthly_downloads * 4.0 * 2.50) / 1000.0

        return max(0.0, monthly_revenue), max(0, est_monthly_downloads)

    def _format_currency(self, amount: float) -> str:
        if amount >= 1_000_000:
            return f"${amount / 1_000_000:.1f}M"
        elif amount >= 1_000:
            return f"${amount / 1_000:.1f}K"
        elif amount > 0:
            return f"${amount:.0f}"
        else:
            return "$0"

    def _format_number(self, num: int) -> str:
        if num >= 1_000_000:
            return f"{num / 1_000_000:.1f}M"
        elif num >= 1_000:
            return f"{num / 1_000:.1f}K"
        else:
            return str(num)

    async def search_competitors(
        self,
        term: str,
        country: str = "us",
        limit: int = 20
    ) -> List[CompetitorApp]:
        """
        Fetches live competitor apps from the Apple App Store with full revenue & download intelligence.
        """
        params = {
            "term": term,
            "country": country.lower(),
            "entity": "software",
            "limit": limit
        }
        
        headers = {
            "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko)"
        }
        
        competitors: List[CompetitorApp] = []
        
        try:
            async with httpx.AsyncClient(timeout=15.0) as client:
                response = await client.get(self.SEARCH_URL, params=params, headers=headers)
                if response.status_code == 200:
                    data = response.json()
                    results = data.get("results", [])
                    
                    for rank, item in enumerate(results, start=1):
                        app_id = str(item.get("trackId", ""))
                        app_name = item.get("trackName", "Unknown App")
                        developer = item.get("artistName", "Unknown Developer")
                        bundle_id = item.get("bundleId")
                        icon_url = item.get("artworkUrl512") or item.get("artworkUrl100") or item.get("artworkUrl60", "")
                        app_url = item.get("trackViewUrl", f"https://apps.apple.com/app/id{app_id}")
                        rating = float(item.get("averageUserRating", 0.0) or 0.0)
                        rating_count = int(item.get("userRatingCount", 0) or 0)
                        price = float(item.get("price", 0.0) or 0.0)
                        formatted_price = item.get("formattedPrice", "Free" if price == 0 else f"${price}")
                        primary_genre = item.get("primaryGenreName", "Productivity")
                        genres = item.get("genres", [primary_genre])
                        current_version_date = item.get("currentVersionReleaseDate")
                        original_release_date = item.get("releaseDate")
                        days_since_update = self._calculate_days_since_update(current_version_date)
                        days_alive = self._calculate_days_since_original_release(original_release_date)
                        
                        is_active = (days_since_update is None) or (days_since_update <= 180)
                        description = item.get("description", "")
                        screenshots = item.get("screenshotUrls", [])
                        monetization_type, revenue_model = self._determine_monetization(item)
                        
                        # Calculate Revenue & Downloads
                        m_rev, m_down = self._estimate_competitor_revenue_and_downloads(
                            rating_count=rating_count,
                            price=price,
                            genre=primary_genre,
                            monetization_type=monetization_type,
                            revenue_model=revenue_model,
                            days_alive=days_alive,
                            rank=rank
                        )
                        annual_rev = m_rev * 12.0
                        
                        competitors.append(CompetitorApp(
                            id=app_id,
                            name=app_name,
                            developer=developer,
                            bundle_id=bundle_id,
                            icon_url=icon_url,
                            app_url=app_url,
                            rating=round(rating, 2),
                            rating_count=rating_count,
                            price=price,
                            formatted_price=formatted_price,
                            primary_genre=primary_genre,
                            genres=genres,
                            current_version_release_date=current_version_date,
                            days_since_last_update=days_since_update,
                            is_actively_maintained=is_active,
                            description=description,
                            screenshots=screenshots[:5],
                            monetization_type=monetization_type,
                            rank=rank,
                            estimated_monthly_revenue=round(m_rev, 2),
                            formatted_monthly_revenue=f"{self._format_currency(m_rev)} / ay",
                            estimated_annual_revenue=round(annual_rev, 2),
                            formatted_annual_revenue=f"{self._format_currency(annual_rev)} / yıl",
                            estimated_monthly_downloads=m_down,
                            formatted_monthly_downloads=f"~{self._format_number(m_down)} / ay",
                            revenue_model_category=revenue_model
                        ))
        except Exception as e:
            print(f"[iTunesSearchService] Error searching apps: {e}")
            
        return competitors

    async def lookup_app(self, app_id: str, country: str = "us") -> Optional[CompetitorApp]:
        """
        Lookup single app by Apple ID with revenue metrics.
        """
        params = {"id": app_id, "country": country.lower()}
        try:
            async with httpx.AsyncClient(timeout=10.0) as client:
                response = await client.get(self.LOOKUP_URL, params=params)
                if response.status_code == 200:
                    data = response.json()
                    results = data.get("results", [])
                    if results:
                        item = results[0]
                        current_version_date = item.get("currentVersionReleaseDate")
                        original_date = item.get("releaseDate")
                        days_since_update = self._calculate_days_since_update(current_version_date)
                        days_alive = self._calculate_days_since_original_release(original_date)
                        price = float(item.get("price", 0.0) or 0.0)
                        rating_count = int(item.get("userRatingCount", 0) or 0)
                        primary_genre = item.get("primaryGenreName", "")
                        monetization_type, revenue_model = self._determine_monetization(item)
                        
                        m_rev, m_down = self._estimate_competitor_revenue_and_downloads(
                            rating_count=rating_count,
                            price=price,
                            genre=primary_genre,
                            monetization_type=monetization_type,
                            revenue_model=revenue_model,
                            days_alive=days_alive,
                            rank=1
                        )
                        annual_rev = m_rev * 12.0
                        
                        return CompetitorApp(
                            id=str(item.get("trackId")),
                            name=item.get("trackName", ""),
                            developer=item.get("artistName", ""),
                            bundle_id=item.get("bundleId"),
                            icon_url=item.get("artworkUrl512") or item.get("artworkUrl100", ""),
                            app_url=item.get("trackViewUrl", ""),
                            rating=float(item.get("averageUserRating", 0.0) or 0.0),
                            rating_count=rating_count,
                            price=price,
                            formatted_price=item.get("formattedPrice", "Free"),
                            primary_genre=primary_genre,
                            genres=item.get("genres", []),
                            current_version_release_date=current_version_date,
                            days_since_last_update=days_since_update,
                            is_actively_maintained=(days_since_update is None or days_since_update <= 180),
                            description=item.get("description", ""),
                            screenshots=item.get("screenshotUrls", [])[:5],
                            monetization_type=monetization_type,
                            rank=1,
                            estimated_monthly_revenue=round(m_rev, 2),
                            formatted_monthly_revenue=f"{self._format_currency(m_rev)} / ay",
                            estimated_annual_revenue=round(annual_rev, 2),
                            formatted_annual_revenue=f"{self._format_currency(annual_rev)} / yıl",
                            estimated_monthly_downloads=m_down,
                            formatted_monthly_downloads=f"~{self._format_number(m_down)} / ay",
                            revenue_model_category=revenue_model
                        )
        except Exception as e:
            print(f"[iTunesSearchService] Lookup error: {e}")
        return None

itunes_service = iTunesSearchService()
