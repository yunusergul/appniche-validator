import statistics
from typing import List, Dict, Any, Tuple, Optional
from backend.app.models.schemas import (
    KeywordAnalysisResponse, CompetitorApp, MarketOpportunityMetrics,
    MarketRevenueMetrics, CompetitorReviewAnalysis, ValidationReport
)
from backend.app.services.ai_advisor import generate_ai_report_fallback

class MarketAnalyzerService:
    """
    Market Opportunity, Demand, Competition, and Monetization Viability Engine.
    Synthesizes Apple Search Ads Popularity & App Store Competitor landscape.
    """

    def calculate_demand_score(self, keyword_data: KeywordAnalysisResponse) -> int:
        """
        Demand score (0-100) based on Apple Search Popularity and volume.
        """
        primary_pop = keyword_data.primary_keyword_popularity
        avg_pop = keyword_data.average_popularity
        high_vol_count = keyword_data.high_volume_keywords_count
        
        # Weighted demand calculation
        score = (primary_pop * 0.50) + (avg_pop * 0.35) + (min(high_vol_count, 8) * 2.5)
        return max(5, min(100, int(score)))

    def calculate_competition_score(self, competitors: List[CompetitorApp]) -> int:
        """
        Competition difficulty score (0-100) based on rating counts, freshness, and brand dominance.
        """
        if not competitors:
            return 20

        top_5 = competitors[:5]
        
        # 1. Rating volume intensity
        total_top5_ratings = sum(c.rating_count for c in top_5)
        if total_top5_ratings > 500000:
            volume_score = 95
        elif total_top5_ratings > 100000:
            volume_score = 80
        elif total_top5_ratings > 25000:
            volume_score = 65
        elif total_top5_ratings > 5000:
            volume_score = 45
        elif total_top5_ratings > 1000:
            volume_score = 30
        else:
            volume_score = 15

        # 2. Competitor satisfaction (Are users satisfied or dissatisfied?)
        avg_rating_top5 = sum(c.rating for c in top_5) / len(top_5) if top_5 else 4.0
        if avg_rating_top5 >= 4.7:
            satisfaction_penalty = 20  # Harder to beat
        elif avg_rating_top5 >= 4.3:
            satisfaction_penalty = 10
        elif avg_rating_top5 >= 3.8:
            satisfaction_penalty = -5  # Opportunity to build better app
        else:
            satisfaction_penalty = -20  # Big flaw in current apps!

        # 3. Active maintenance ratio
        active_count = sum(1 for c in competitors if c.is_actively_maintained)
        active_ratio = active_count / len(competitors)
        freshness_score = int(active_ratio * 20)  # 0 to 20

        comp_score = volume_score * 0.65 + satisfaction_penalty + freshness_score
        return max(10, min(99, int(comp_score)))

    def calculate_monetization_score(self, competitors: List[CompetitorApp], keyword_data: KeywordAnalysisResponse) -> int:
        """
        Monetization viability score (0-100).
        High percentage of subscriptions and commercial keywords indicates paying customers.
        """
        if not competitors:
            return 50

        subscription_apps = sum(1 for c in competitors if "Subscription" in c.monetization_type or "Freemium" in c.monetization_type or c.price > 0)
        sub_ratio = subscription_apps / len(competitors)
        
        commercial_kw = sum(1 for k in keyword_data.keywords if k.intent in ["Commercial", "Transactional"])
        kw_ratio = commercial_kw / len(keyword_data.keywords) if keyword_data.keywords else 0.5
        
        score = (sub_ratio * 60) + (kw_ratio * 40)
        return max(15, min(95, int(score)))

    def compute_metrics(
        self,
        keyword_data: KeywordAnalysisResponse,
        competitors: List[CompetitorApp]
    ) -> MarketOpportunityMetrics:
        """
        Calculates unified Market Opportunity Index (0-100) & Verdict.
        """
        demand = self.calculate_demand_score(keyword_data)
        competition = self.calculate_competition_score(competitors)
        monetization = self.calculate_monetization_score(competitors, keyword_data)

        # Opportunity index balances strong demand with beatable competition
        opp_index = int((demand * 0.50) + ((100 - competition) * 0.35) + (monetization * 0.15))
        opp_index = max(5, min(98, opp_index))

        if opp_index >= 72:
            verdict = "🚀 YÜKSEK FIRSAT / MAVİ OKYANUS (HIGH OPPORTUNITY)"
            summary = "Güçlü arama talebi ve aşılabilir rekabet bariyeri var. Kullanıcılar bu çözümü aktif olarak arıyor ve pazara modern bir ürünle girmek yüksek geri dönüş vadediyor."
            badge_color = "emerald"
        elif opp_index >= 55:
            verdict = "⚡ UYGUN NİŞ / DENGELİ PAZAR (MODERATE NICHE)"
            summary = "İstikrarlı bir arama hacmi ve oturmuş rakipler mevcut. Başarı için net bir USP (farklılaştırıcı özellik) veya daha kullanıcı dostu bir fiyatlandırma stratejisi şart."
            badge_color = "blue"
        elif opp_index >= 40:
            verdict = "⚠️ YÜKSEK REKABET / KIRMIZI OKYANUS (SATURATED MARKET)"
            summary = "Pazar büyük ancak köklü liderler tarafından domine edilmiş durumda. Genel bir klon yerine mikro-dikey bir kitleye (örneğin sadece freelancerlar veya öğrenciler) odaklanılması önerilir."
            badge_color = "amber"
        else:
            verdict = "⛔ DÜŞÜK TALEP VEYA YÜKSEK RİSK (HIGH RISK / LOW DEMAND)"
            summary = "Apple Store arama hacmi sınırlı veya pazar ilgisi düşük. Fikri doğrulamak için harici kanallardan (TikTok, Instagram, Ads) talep toplamak gerekebilir."
            badge_color = "rose"

        return MarketOpportunityMetrics(
            demand_score=demand,
            competition_score=competition,
            monetization_potential_score=monetization,
            opportunity_index=opp_index,
            verdict=verdict,
            verdict_summary=summary,
            verdict_badge_color=badge_color
        )

    def compute_revenue_metrics(self, competitors: List[CompetitorApp]) -> MarketRevenueMetrics:
        """
        Calculates aggregate Market Revenue Metrics (Total MRR pool, average MRR, median, top earner).
        """
        if not competitors:
            return MarketRevenueMetrics(
                total_niche_monthly_revenue=0.0,
                formatted_total_monthly_revenue="$0 / ay",
                average_competitor_monthly_revenue=0.0,
                formatted_average_revenue="$0 / ay",
                median_competitor_monthly_revenue=0.0,
                formatted_median_revenue="$0 / ay",
                top_earner_name="None",
                top_earner_monthly_revenue="$0 / ay",
                top_earner_downloads="0 / ay",
                total_monthly_downloads_pool=0,
                formatted_total_downloads_pool="0 / ay",
                subscription_dominance_pct=0,
                revenue_breakdown={"Subscription": 0, "One-Time": 0, "Paid": 0}
            )

        total_mrr = sum(c.estimated_monthly_revenue for c in competitors)
        total_downloads = sum(c.estimated_monthly_downloads for c in competitors)
        avg_mrr = total_mrr / len(competitors)
        
        all_revenues = [c.estimated_monthly_revenue for c in competitors]
        median_mrr = statistics.median(all_revenues) if all_revenues else 0.0
        
        top_app = max(competitors, key=lambda x: x.estimated_monthly_revenue, default=competitors[0])
        
        # Revenue models breakdown
        sub_count = sum(1 for c in competitors if c.revenue_model_category == "Subscription MRR")
        one_time_count = sum(1 for c in competitors if c.revenue_model_category == "One-Time IAP")
        paid_count = sum(1 for c in competitors if c.revenue_model_category == "Paid Upfront")
        
        total_apps = len(competitors)
        sub_pct = int((sub_count / total_apps) * 100)
        one_time_pct = int((one_time_count / total_apps) * 100)
        paid_pct = int((paid_count / total_apps) * 100)

        def format_currency(amount: float) -> str:
            if amount >= 1_000_000:
                return f"${amount / 1_000_000:.1f}M"
            elif amount >= 1_000:
                return f"${amount / 1_000:.1f}K"
            elif amount > 0:
                return f"${amount:.0f}"
            else:
                return "$0"

        def format_number(num: int) -> str:
            if num >= 1_000_000:
                return f"{num / 1_000_000:.1f}M"
            elif num >= 1_000:
                return f"{num / 1_000:.1f}K"
            else:
                return str(num)

        return MarketRevenueMetrics(
            total_niche_monthly_revenue=round(total_mrr, 2),
            formatted_total_monthly_revenue=f"{format_currency(total_mrr)} / ay",
            average_competitor_monthly_revenue=round(avg_mrr, 2),
            formatted_average_revenue=f"{format_currency(avg_mrr)} / ay",
            median_competitor_monthly_revenue=round(median_mrr, 2),
            formatted_median_revenue=f"{format_currency(median_mrr)} / ay",
            top_earner_name=top_app.name,
            top_earner_monthly_revenue=f"{format_currency(top_app.estimated_monthly_revenue)} / ay",
            top_earner_downloads=f"{format_number(top_app.estimated_monthly_downloads)} / ay",
            total_monthly_downloads_pool=total_downloads,
            formatted_total_downloads_pool=f"~{format_number(total_downloads)} / ay",
            subscription_dominance_pct=sub_pct,
            revenue_breakdown={
                "Abonelik (MRR)": sub_pct,
                "Tek Seferlik IAP": one_time_pct,
                "Ücretli (Paid)": paid_pct
            }
        )

    def extract_market_gaps(self, competitors: List[CompetitorApp], review_data: Optional[CompetitorReviewAnalysis]) -> List[str]:
        gaps = []
        
        # 1. Update gap
        stale_apps = [c for c in competitors if not c.is_actively_maintained]
        if stale_apps:
            gaps.append(f"Top rakiplerden {len(stale_apps)} tanesi son 6 aydır güncellenmemiş; modern iOS tasarım dili ve widget/kısayol entegrasyonu ile öne geçilebilir.")
            
        # 2. Rating gap
        low_rating_apps = [c for c in competitors if c.rating < 4.3 and c.rating_count > 100]
        if low_rating_apps:
            gaps.append(f"Popüler rakiplerden bazılarının ortalama puanı 4.3'ün altında; kullanıcıların memnuniyetsiz kaldığı alanlar giderilerek pazar payı kapılabilir.")
            
        # 3. Monetization gap
        subscription_apps = [c for c in competitors if "Subscription" in c.monetization_type]
        if len(subscription_apps) >= len(competitors) * 0.6:
            gaps.append("Rakiplerin büyük bölümü agresif haftalık abonelik ($6.99 - $9.99/hafta) uyguluyor. Uygun bir 'Ömür Boyu (Lifetime)' veya şeffaf yıllık plan ile yüksek dönüşüm yakalanabilir.")
            
        # 4. Review complaints
        if review_data and review_data.common_complaints:
            for complaint in review_data.common_complaints[:2]:
                gaps.append(f"Kullanıcı şikayeti: {complaint}")

        if not gaps:
            gaps.append("Kullanıcı deneyimini sadeleştiren minimal bir arayüz ve hızlı onboarding ile pazar lideri olunabilir.")
            
        return gaps

market_analyzer = MarketAnalyzerService()
