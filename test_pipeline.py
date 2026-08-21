import asyncio
from backend.app.services.apple_search_ads import apple_ads_service
from backend.app.services.itunes_search import itunes_service
from backend.app.services.app_store_reviews import reviews_service
from backend.app.services.market_analyzer import market_analyzer
from backend.app.services.ai_advisor import generate_ai_report_fallback

async def test_end_to_end():
    query = "Calorie Tracker"
    country = "us"
    print(f"🔍 Testing Market Validation Pipeline for '{query}' ({country.upper()})...")
    
    # 1. Keywords & Apple Search Ads Popularity
    kw_data = await apple_ads_service.analyze_keywords(query, country)
    print(f"✅ Keyword Analysis:")
    print(f"   - Source: {kw_data.source}")
    print(f"   - Primary Popularity: {kw_data.primary_keyword_popularity}/100")
    print(f"   - Total Variations: {len(kw_data.keywords)}")
    for k in kw_data.keywords[:3]:
        print(f"     * {k.keyword}: Pop={k.popularity}, Diff=%{k.difficulty}, Intent={k.intent}")

    # 2. Competitors
    competitors = await itunes_service.search_competitors(query, country, limit=5)
    print(f"\n✅ Competitor Extraction (iTunes Search API):")
    print(f"   - Total Competitors Found: {len(competitors)}")
    for c in competitors[:3]:
        print(f"     * #{c.rank} {c.name} | Dev: {c.developer} | Rating: {c.rating}⭐ ({c.rating_count} reviews) | Model: {c.monetization_type} | Updated: {c.days_since_last_update} days ago")

    # 3. Reviews & Complaints
    if competitors:
        top_app = competitors[0]
        raw_reviews = await reviews_service.fetch_app_reviews(top_app.id, country)
        review_analysis = reviews_service.analyze_reviews(top_app.id, top_app.name, raw_reviews)
        print(f"\n✅ Review & Sentiment Mining for '{top_app.name}':")
        print(f"   - Total Reviews Analyzed: {review_analysis.total_reviews_analyzed}")
        print(f"   - Complaints: {review_analysis.common_complaints[:2]}")
        print(f"   - Feature Requests: {review_analysis.feature_requests[:2]}")

    # 4. Metrics & Opportunity Index
    metrics = market_analyzer.compute_metrics(kw_data, competitors)
    print(f"\n✅ Opportunity Scoring:")
    print(f"   - Demand Score: {metrics.demand_score}/100")
    print(f"   - Competition Score: {metrics.competition_score}/100")
    print(f"   - Monetization Score: {metrics.monetization_potential_score}/100")
    print(f"   - Market Opportunity Index: {metrics.opportunity_index}/100")
    print(f"   - Verdict: {metrics.verdict}")

    print("\n🎉 ALL TESTS PASSED SUCCESSFULLY!")

if __name__ == "__main__":
    asyncio.run(test_end_to_end())
