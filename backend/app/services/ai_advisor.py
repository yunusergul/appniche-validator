from typing import List, Dict, Any, Optional
from backend.app.models.schemas import KeywordAnalysisResponse, CompetitorApp, MarketOpportunityMetrics, CompetitorReviewAnalysis

def generate_ai_report_fallback(
    query: str,
    country: str,
    metrics: MarketOpportunityMetrics,
    keyword_data: KeywordAnalysisResponse,
    competitors: List[CompetitorApp],
    review_insights: Optional[CompetitorReviewAnalysis]
) -> Dict[str, Any]:
    """
    Synthesizes deep market intelligence into a tailored, dynamic pre-launch validation dossier.
    """
    top_competitors_names = [c.name for c in competitors[:3]]
    top_keywords = [k.keyword for k in keyword_data.keywords[:5]]
    primary_category = competitors[0].primary_genre if competitors else "Verimlilik / Araçlar"
    
    clean_query = query.strip()
    
    # 1. Executive Summary
    if metrics.opportunity_index >= 70:
        exec_summary = (
            f"'{clean_query}' için App Store'da yüksek arama ilgisi ve güçlü bir pazar hacmi tespit edildi. "
            f"Mevcut rakipler ({', '.join(top_competitors_names[:2]) or 'pazar liderleri'}) belirli kitleleri yakalamış olsa da, "
            f"kullanıcıların şikayetçi olduğu karmaşık arayüzler ve aşırı agresif haftalık abonelikler, "
            f"modern ve hızlı bir alternatif için cazip bir büyüme alanı bırakıyor."
        )
    elif metrics.opportunity_index >= 50:
        exec_summary = (
            f"'{clean_query}' nişinde istikrarlı bir arama hacmi bulunuyor. "
            f"{top_competitors_names[0] if top_competitors_names else 'Başlıca rakipler'} oturmuş bir kullanıcı tabanına sahip. "
            f"Pazara doğrudan genel bir kopyayla girmek yerine, belirli bir alt kitleye veya 1-tıkla sonuca ulaştıran benzersiz bir iş akışına odaklanmak kritik başarı faktörüdür."
        )
    else:
        exec_summary = (
            f"'{clean_query}' aramasında pazar köklü devler tarafından domine edilmiş durumda veya arama hacmi sınırlı. "
            f"Yüksek organik sıralama maliyetleri nedeniyle, doğrudan organik App Store trafiğine bel bağlamak yerine mikro-niş kitlelere ve dış pazarlama kanallarına odaklanılmalıdır."
        )

    # 2. Dynamic Target Audience
    target_audience = (
        f"{clean_query.title()} ihtiyacı duyan, {primary_category} kategorisindeki mevcut uygulamaların gereksiz reklamlarından "
        f"veya pahalı haftalık aboneliklerinden bıkmış, hızlı, gizliliğe önem veren ve modern iOS arayüzü arayan mobil kullanıcılar."
    )

    # 3. Dynamic USP
    if review_insights and review_insights.common_complaints:
        complaint_sample = review_insights.common_complaints[0]
        recommended_usp = f"Rakiplerin en büyük eksiği olan '{complaint_sample}' sorununu kökten çözen, reklamsız ve sürtünmesiz 1-tıkla kullanım deneyimi."
    else:
        recommended_usp = f"'{clean_query.title()}' alanında sıfır sürtünmeli onboarding, anlık sonuç üreten akıllı motor ve şeffaf tek seferlik satın alma avantajı."

    # 4. Dynamic MVP Features according to the niche
    q_lower = clean_query.lower()
    mvp_features = []
    
    if any(w in q_lower for w in ["calorie", "diet", "food", "nutrition", "keto", "fasting"]):
        mvp_features = [
            f"Hızlı Kalori & Makro Kaydı: 3 saniyede barkod veya fotoğraf ile anında besin tanımlama",
            f"Günlük Hedef & Su Takibi: Dinamik kalori açığı ve interaktif iOS kilit ekranı widget'ı",
            f"Kişiselleştirilmiş Öğün Planlayıcı: Kullanıcının hedefine uygun haftalık pratik tarif önerileri",
            f"Apple Health Entegrasyonu: Yakılan kalorileri ve adımları otomatik eşitleme",
            f"Veri İhracı (Export): Diyetisyen veya doktor için tek tıkla PDF/CSV beslenme özeti"
        ]
    elif any(w in q_lower for w in ["habit", "routine", "pomodoro", "focus", "planner", "todo"]):
        mvp_features = [
            f"Sade Alışkanlık Döngüsü: Dikkat dağıtmayan, tek dokunuşla tamamlanan minimal zinciri kırma arayüzü",
            f"İnteraktif iOS & Kilit Ekranı Widget'ları: Uygulamayı açmadan ilerlemeyi işaretleme",
            f"Akıllı Esnek Hatırlatıcılar: Kullanıcının günün saatine göre optimize edilmiş motivasyon bildirimleri",
            f"Pomodoro & Odak Sayacı: Arka plan odak sesleri ve süre takibi",
            f"Gizli & Yerel Veri Tabanı: iCloud üzerinden cihazlar arası sıfır veri sızıntısıyla senkronizasyon"
        ]
    elif any(w in q_lower for w in ["invoice", "freelance", "receipt", "expense", "budget", "finance"]):
        mvp_features = [
            f"Profesyonel Fatura Oluşturucu: Logo ve vergi detaylarıyla 60 saniyede PDF fatura üretme",
            f"Müşteri & Ürün Kataloğu: Sık kullanılan hizmetleri ve saatlik ücretleri tek tıkla ekleme",
            f"Ödeme & Tahsilat Durumu: Ödenen, bekleyen ve geciken faturaları renkli panelle takip etme",
            f"Doğrudan Paylaşım: WhatsApp, iMessage ve E-posta üzerinden tek dokunuşla fatura linki/PDF gönderme",
            f"Çoklu Para Birimi & Çevrimdışı Çalışma: İnternet bağlantısı olmadan da fatura kesebilme"
        ]
    elif any(w in q_lower for w in ["photo", "video", "editor", "filter", "scanner", "pdf"]):
        mvp_features = [
            f"Anında İşleme Motoru: Sıfır gecikmeyle yüksek çözünürlüklü çıktı alma",
            f"Toplu İşlem (Batch Processing): Birden fazla dosyayı tek seferde düzenleme ve dışa aktarma",
            f"Gizlilik Odaklı Yerel İşleme: Fotoğrafları ve belgeleri harici sunucuya göndermeden cihazda işleme",
            f"Filigransız Dışa Aktarma: Temel sürümde dahi can sıkıcı reklam ve filigran barındırmama",
            f"Kestirmeler (Siri Shortcuts) Entegrasyonu: Otomatik iş akışları oluşturabilme"
        ]
    else:
        mvp_features = [
            f"Temel Çözüm Akışı: {clean_query.title()} için kullanıcının ana problemini 3 adımda çözen ana akış",
            f"Sürtünmesiz Onboarding: Kayıt zorunluluğu olmadan ilk değeri hemen yaşatan hızlı başlangıç",
            f"İnteraktif iOS Widget'ları: Kilit ekranı ve ana ekran üzerinden anlık widget erişimi",
            f"Yerel & Güvenli Veri Depolama: iCloud yedekleme ve tam kullanıcı gizliliği",
            f"Dışa Aktarma & Paylaşım: PDF / CSV / JSON olarak verileri serbestçe yedekleyebilme"
        ]

    # 5. Pricing Strategy
    sub_count = sum(1 for c in competitors if "Subscription" in c.monetization_type)
    if sub_count >= len(competitors) * 0.5:
        pricing_strategy = (
            f"Pazardaki rakiplerin çoğu agresif haftalık ($4.99 - $8.99/hafta) abonelik dayatıyor. "
            f"Önerilen Model: Temel özellikler ücretsiz (Freemium), Gelişmiş özellikler için avantajlı $19.99 - $29.99/Yıllık abonelik "
            f"veya rakipleri saf dışı bırakan $39.99 'Tek Seferlik Ömür Boyu (Lifetime)' satın alma seçeneği."
        )
    else:
        pricing_strategy = (
            f"Ücretsiz Başlangıç (Freemium): Kullanıcının ürüne bağlanmasını sağlayan zengin ücretsiz sürüm, "
            f"ekstra şablonlar/gelişmiş araçlar için $4.99 - $9.99 tek seferlik In-App Purchase veya $1.99/aylık hafif abonelik."
        )

    # 6. ASO Blueprint
    primary_kw = top_keywords[0] if top_keywords else clean_query
    secondary_kw = top_keywords[1] if len(top_keywords) > 1 else "Tracker"
    tertiary_kw = top_keywords[2] if len(top_keywords) > 2 else "App"

    aso_recommendations = {
        "recommended_title": f"{clean_query.title()}: {secondary_kw.title()}"[:30],
        "recommended_subtitle": f"Smart {tertiary_kw.title()} & Daily Helper"[:30],
        "target_keyword_bank": top_keywords,
        "app_store_100_char_field": ",".join(top_keywords)[:99]
    }

    # 7. Risks & Mitigation
    risks = [
        {
            "risk": f"Mevcut {top_competitors_names[0] if top_competitors_names else 'liderlerin'} yüksek Apple Search Ads bütçeleri",
            "mitigation": "Geniş anahtar kelimeler yerine daha spesifik uzun kuyruklu (Long-tail) aramalarda ASO odaklı organik sıralama kazanmak."
        },
        {
            "risk": "Abonelik iptalleri (Churn Rate)",
            "mitigation": "Haftalık yerine cazip yıllık ve ömür boyu paketler sunarak kullanıcı bağlılığını ve nakit akışını güvenceye almak."
        },
        {
            "risk": "İlk gün terk etme oranı (Day 1 Drop-off)",
            "mitigation": "Kullanıcıyı uzun formlarla yormadan ilk 20 saniyede temel faydayı sunan sıfır sürtünmeli onboarding tasarlamak."
        }
    ]

    return {
        "executive_summary": exec_summary,
        "target_audience": target_audience,
        "recommended_usp": recommended_usp,
        "suggested_mvp_features": mvp_features,
        "pricing_strategy": pricing_strategy,
        "aso_recommendations": aso_recommendations,
        "risks_and_mitigation": risks
    }
