# 🚀 AppNiche Validator — Apple Search Ads & App Store Market Intelligence

> **Uygulama geliştirmeye başlamadan önce pazar talebini, rakipleri, kullanıcı şikayetlerini ve pazar fırsat skorunu doğrulayan kapsamlı ASO & Pazar İstihbarat Platformu.**

---

## 🎯 Projenin Amacı ve Kullanılan API'lar

Bu uygulama, App Store'a yeni bir ürün sunmak isteyen geliştiriciler ve girişimciler için pazar riskini sıfıra indirmek üzere tasarlanmıştır:

1. **Apple Search Ads (ASA) API & Keyword Intelligence**:
   - **Search Popularity Index (5 - 100)**: Apple'ın resmi arama hacmi skalası.
   - **Search Terms & Keyword Expansion**: Kullanıcıların App Store arama çubuğuna yazdığı varyasyonlar, niyet (Commercial / Transactional / Informational) ve organik sıralama zorluğu.
   - **Canlı & Akıllı Mod**: Apple Search Ads v5 OAuth2 (ES256 JWT) entegrasyonu + API anahtarı olmadan anında çalışan heuristik tahminleme motoru.

2. **iTunes Search API & App Store Storefront**:
   - Belirlenen anahtar kelimede sıralanan **gerçek rakipler**.
   - Puanlama güçleri (⭐ 4.8 / 350K+ yorum), fiyat ve gelir modelleri (Free, In-App Purchase, Subscription, Paid).
   - **Güncellik Analizi**: Rakiplerin ne zaman güncellendiği (Aktif vs. 6+ aydır güncellenmemiş terk edilmiş uygulamalar).

3. **App Store Review & Sentiment Mining**:
   - Rakip uygulamaların müşteri yorumlarından **en sık yapılan şikayetler** ve **talep edilen eksik özellikler**.

4. **Pazar Fırsat Skoru (Market Opportunity Index: 0 - 100)**:
   - Formül: $\text{Fırsat Skoru} = (\text{Talep} \times 0.50) + ((100 - \text{Rekabet}) \times 0.35) + (\text{Monetizasyon} \times 0.15)$
   - Rozetler: 🚀 **Yüksek Fırsat (Mavi Okyanus)**, ⚡ **Dengeli Niş**, ⚠️ **Kırmızı Okyanus (Doymuş Pazar)**, ⛔ **Yüksek Risk**.

5. **Strateji & MVP Raporu**:
   - Önerilen Farklılaşma (USP), Hedef Kitle (ICP), MVP Özellik Listesi (V1), Fiyatlandırma Stratejisi, ASO Başlık & 100 Karakter Anahtar Kelime Alanı, Risk Matrisi ve Markdown Dışa Aktarma (.MD).

---

## 🏗️ Proje Mimarisi

```
├── backend/
│   ├── app/
│   │   ├── config.py                 # Konfigürasyon ve API ayarları
│   │   ├── main.py                   # FastAPI uygulaması ve SPA servis sağlayıcı
│   │   ├── models/
│   │   │   └── schemas.py            # Pydantic veri modelleri
│   │   ├── routers/
│   │   │   ├── validate.py           # /api/validate (Ana doğrulama hattı)
│   │   │   ├── keywords.py           # /api/keywords/search-popularity
│   │   │   ├── competitors.py        # /api/competitors (Canlı rakipler & yorumlar)
│   │   │   └── settings.py           # /api/settings (Apple Search Ads anahtarları)
│   │   └── services/
│   │       ├── apple_search_ads.py   # Apple Search Ads v5 & JWT motoru
│   │       ├── itunes_search.py      # iTunes Search API & rakip analiz motoru
│   │       ├── app_store_reviews.py  # App Store RSS yorum madenciliği
│   │       ├── market_analyzer.py    # Fırsat skoru algoritması
│   │       └── ai_advisor.py         # Strateji & ASO raporu üretici
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.tsx            # Üst bar, ülke seçici & durum
│   │   │   ├── SearchHero.tsx        # Arama çubuğu, hazır niş şablonları
│   │   │   ├── OpportunityScoreCard.tsx # Fırsat göstergesi ve 3 sütun
│   │   │   ├── KeywordPopularityView.tsx# 5-100 Popülerlik tablosu & filtreler
│   │   │   ├── CompetitorMatrix.tsx  # Rakip uygulamalar matrisi
│   │   │   ├── ReviewInsightsModal.tsx # Şikayet & eksik özellik penceresi
│   │   │   ├── AIStrategyDossier.tsx # USP, MVP, ASO ve Risk stratejisi
│   │   │   └── SettingsModal.tsx     # Apple Search Ads API ayarları
│   │   ├── services/api.ts           # API istemcisi
│   │   ├── types/index.ts            # TypeScript tipleri
│   │   └── App.tsx                   # Ana uygulama & sekmeler
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.ts
├── start.py                          # Tek tıkla başlatıcı
├── test_pipeline.py                  # Uçtan uca test betiği
└── requirements.txt                  # Python bağımlılıkları
```

---

## ⚡ Hızlı Başlangıç

### 1. Uygulamayı Başlatma

Terminalde proje dizinindeyken:

```bash
python3 start.py
```

veya sanal ortam ile:

```bash
./venv/bin/python start.py
```

Tarayıcınızda açın:
- 🌐 **Web Arayüzü:** [http://localhost:8000](http://localhost:8000)
- 📚 **Swagger API Dokümantasyonu:** [http://localhost:8000/docs](http://localhost:8000/docs)

---

### 2. Geliştirici Modu (Frontend Canlı Yenileme ile)

Frontend üzerinde geliştirme yapmak isterseniz:

**Terminal 1 (Backend):**
```bash
./venv/bin/uvicorn backend.app.main:app --reload --port 8000
```

**Terminal 2 (Frontend Vite Dev):**
```bash
cd frontend
npm run dev
```
(Frontend [http://localhost:3000](http://localhost:3000) üzerinde çalışır ve `/api` isteklerini otomatik olarak backend'e yönlendirir.)

---

## 🔑 Apple Search Ads API v5 Bilgilerini Girme (Opsiyonel)

Uygulama, API anahtarı olmadan da yüksek doğruluklu ASO popülerlik tahminlemesi ve canlı iTunes Search API verisiyle çalışır.

Canlı Apple Search Ads API'nizi bağlamak için:
1. Sağ üstteki **"API Ayarları"** butonuna tıklayın.
2. Apple Search Ads hesabınızdan aldığınız:
   - **Client ID** (`SEARCHADS.xxxxxxxx...`)
   - **Team ID** (`SEARCHADS.xxxxxxxx...`)
   - **Key ID** (`xxxxxxxx-xxxx-xxxx...`)
   - **Org ID**
   - **Private Key** (`.p8` dosyanızın içeriği)
3. **"Kaydet ve Doğrula"** butonuna tıklayın. Sistem otomatik olarak `ES256` algoritmasıyla JWT imzalayarak Apple OAuth2 uç noktasına bağlanır.
