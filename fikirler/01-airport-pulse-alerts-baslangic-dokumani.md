# Airport Pulse Alerts — Ürün ve Teknik Başlangıç Dokümanı

**Belge sürümü:** 1.0  
**Tarih:** 19 Ağustos 2026  
**Platform:** iPhone, ABD App Store  
**Çalışma adı:** Airport Pulse Alerts  
**Hedef MVP süresi:** 5 hafta  
**Teknik zorluk:** Orta

> Bu belge, ürün sahibiyle yapılan görüşmelerde alınan kararları geliştiriciye aktarır. Buradaki kapsam MVP için bağlayıcıdır. Uygulama adı ve görsel kimlik yayından önce marka araştırması yapılarak değiştirilebilir.

## 1. Ürünün tek cümlelik tanımı

Airport Pulse Alerts, kullanıcının seçtiği ABD havalimanında **ground stop, ground delay program, kapanma veya önemli varış/kalkış gecikmesi başladığında ya da değiştiğinde bildirim gönderen**, FAA operasyon verisine odaklı küçük bir iPhone uygulamasıdır.

Bu ürün bir uçuş takip uygulaması değildir.

## 2. Çözülen tek temel problem

FAA, ABD hava sahasındaki önemli operasyon olaylarını yayımlar; ancak bilgi teknik terminoloji içerir ve kullanıcının kaynağı sürekli kontrol etmesini gerektirir.

Ürünün cevapladığı soru:

> “Takip ettiğim havalimanının operasyon durumu önemli biçimde değişti mi; değiştiyse bunun anlamı nedir?”

Ürün yeni havacılık verisi veya gecikme tahmini üretmez. Var olan FAA verisini alır, normalize eder, önceki durumla karşılaştırır, anlaşılır biçimde gösterir ve yalnızca anlamlı değişikliklerde bildirim yollar.

```text
FAA verisi
  → ortak olay modeline dönüştür
  → önceki durumla karşılaştır
  → önemli değişikliği belirle
  → sade metin üret
  → ilgili cihazlara bildir
```

## 3. Hedef kullanıcı

### Birincil kullanıcı

- Havayolu pilotları
- Kabin ekipleri
- Uçuş operasyonu ve dispatch çalışanları
- Genel havacılık pilotları
- Aynı havalimanlarına düzenli gidip gelen havacılık profesyonelleri

### İkincil kullanıcı

- Çok sık uçan yolcular
- Havalimanından düzenli yolcu karşılayan profesyonel sürücüler

### Bilinçli olarak hedeflenmeyen kullanıcı beklentisi

“UA123 uçuşum gecikecek mi?” sorusuna uçuş bazlı cevap arayan yolcu bu ürünün ana kullanıcısı değildir. Uygulama belirli bir uçuşun zamanında gerçekleşeceğini veya gecikeceğini söylemez.

## 4. Pazar kanıtı ve ürün boşluğu

### Doğrulanmış

- FAA NAS Status, aktif havalimanı ve en-route olaylarını makine tarafından okunabilir biçimde sunmaktadır.
- NAS Status rehberine göre sistem yaklaşık dakikalık güncellenir; varış ve kalkış gecikmelerinin raporlanması için en az 15 dakikalık eşik kullanılır.
- FAAwait, aynı genel veri alanına hizmet eden eski ve küçük bir ücretli uygulamadır. App Store yorumlarında daha güncel bir deneyim talebi görülmektedir.
- Airport Delay Status yorumlarında favori havalimanı ve daha sade kullanım talepleri vardır.

### Ürün hipotezi

Havacılık profesyonelleri, uçuş numarası eklemek zorunda kalmadan favori havalimanlarının operasyon durumunu görmek ve kritik değişiklikleri almak için yılda yaklaşık 10 dolar ödeyebilir.

### Tahmini skorlar

- Talep: **7/10**
- Rekabet yoğunluğu: **3/10**
- Gelir potansiyeli: **7/10**
- Bağımsız geliştiriciye uygunluk: **8/10**

## 5. Ürün ilkeleri

1. **Favoriler önce gelir.** Açılış ekranı ABD haritası değil, takip edilen havalimanlarıdır.
2. **Ham veriye sadakat korunur.** Uygulama FAA’nın söylemediği sonucu üretmez.
3. **Bildirim sayısı değil güvenilirliği önemlidir.** Metin değişti diye bildirim gönderilmez.
4. **Veri yaşı her zaman görünürdür.** Eski veri güncelmiş gibi gösterilmez.
5. **Profesyonel ve hızlıdır.** Yerel saat ile UTC/Zulu arasında geçiş bulunur.
6. **Hesap gerektirmez.** MVP anonim cihaz kaydıyla çalışır.
7. **FAA ürünü gibi davranmaz.** FAA logosu kullanılmaz; bağımsız ürün olduğu açıkça belirtilir.

## 6. MVP kapsamı

### Dahil

- ABD havalimanı kataloğunda ad, IATA/ICAO kodu ve şehir ile arama
- Havalimanını favorilere ekleme ve çıkarma
- Favori havalimanlarının canlı durum kartları
- Airport closure
- Ground stop
- Ground delay program (GDP)
- Arrival delay
- Departure delay
- Deicing
- Olay başladı, anlamlı biçimde değişti ve sona erdi bildirimleri
- Kullanıcı tarafından seçilebilir gecikme eşiği
- Yerel saat / UTC-Zulu geçişi
- Olay nedeni, başlangıç, tahmini bitiş, kapsam ve uzatma olasılığı
- FAA ham kaynak metni veya kaynak sayfasına bağlantı
- Son başarılı veri zamanı ve veri sağlık durumu
- Koyu ve açık tema; sistem teması varsayılan
- StoreKit 2 ile yıllık Pro aboneliği
- Hesapsız kullanım

### MVP dışında

- Uçuş numarası takibi
- Uçak haritası veya canlı uçak konumu
- Kapı, terminal, bagaj ve havayolu bilgisi
- Bilet/e-posta/takvim içe aktarma
- Kullanıcının uçuşu için gecikme tahmini
- Kendi hava durumu veya makine öğrenmesi modeli
- METAR/TAF ekranı
- Apple Watch uygulaması
- Ana ekran veya kilit ekranı widget'ı
- Geçmiş grafikleri
- Günün ilerleyen saatlerine ait Operations Plan tahmin uyarıları
- Android veya web uygulaması
- Kullanıcı hesabı ve cihazlar arası tercih senkronizasyonu

## 7. Bilgi mimarisi ve ekranlar

Alt menü üç bölümden oluşur:

1. **Airports**
2. **Alerts**
3. **Settings**

### 7.1 İlk açılış

Akış:

1. Ürünün ne yaptığı tek ekranda anlatılır.
2. “Track Airports” seçilir.
3. Kullanıcı en az bir havalimanı ekler.
4. Bildirim izni, havalimanı seçildikten ve fayda anlatıldıktan sonra istenir.
5. Varsayılan alarm türleri gösterilir.
6. Ana ekrana geçilir.

İlk ekranda “uçuş gecikmesini garanti etmez” açıklaması kısa biçimde gösterilir.

### 7.2 Airports / ana ekran

Her kart şunları içerir:

- IATA kodu ve kısa havalimanı adı
- En yüksek önem seviyesindeki aktif durum
- Gecikme aralığı veya tahmini bitiş
- Nedenin sadeleştirilmiş etiketi
- Son güncelleme zamanı
- Normal / Advisory / Major durum rengi ve simgesi

Örnek:

```text
EWR · Newark Liberty
GROUND STOP
Weather · Estimated end 10:30 local
Updated 2 min ago
```

“Normal” metninin alt anlamı yalnızca “aktif FAA operasyon olayı bulunamadı”dır. Kart veya bilgi ikonunda bu açıkça belirtilir.

Sıralama:

1. Closure
2. Ground stop
3. Ground delay program
4. Arrival/departure delay
5. Deicing/advisory
6. Normal

Aynı önem düzeyinde kullanıcı sırası korunur.

### 7.3 Havalimanı ayrıntısı

- Güncel genel durum
- Birden fazla aktif olay varsa ayrı olay kartları
- Olay türü
- Operasyonel anlamın deterministik sade açıklaması
- Neden
- Başlangıç zamanı
- Tahmini bitiş zamanı
- Uzatma olasılığı varsa Low / Medium / High
- Kapsam veya etkilenen trafik bilgisi
- Son FAA güncellemesi
- Son başarılı sistem veri alımı
- “View FAA source” bağlantısı
- Bu havalimanına özgü alarm ayarları

### 7.4 Alerts

MVP’de son 24 saatte bu cihaza gönderilen bildirimlerin yerel listesi gösterilir. Bu bir analitik geçmiş veya gecikme grafiği değildir.

Her satır:

- Havalimanı
- Olay özeti
- Gönderim zamanı
- Başladı / Güncellendi / Sona erdi etiketi

Liste cihazda tutulur; sunucudaki bildirim kaydı destek amaçlı en fazla 30 gün saklanır.

### 7.5 Settings

- Yerel saat veya Zulu
- Varsayılan gecikme eşiği: 15 / 30 / 45 / 60 dakika
- Ground stop bildirimleri
- Ground delay bildirimleri
- Closure bildirimleri
- Arrival delay bildirimleri
- Departure delay bildirimleri
- Deicing bildirimleri
- Resolved bildirimleri
- Tema
- Pro satın alma/geri yükleme
- Veri kaynağı ve sorumluluk reddi
- Gizlilik politikası ve destek

## 8. Olay dili ve sadeleştirme

MVP’de çalışma zamanında LLM veya üretken yapay zekâ kullanılmaz. Teknik metin, olay türü ve alanlara göre deterministik şablonlarla sadeleştirilir.

Örnek kaynak:

```text
GROUND STOP SFO DUE TO LOW CEILINGS AND VISIBILITY.
PROBABILITY OF EXTENSION MEDIUM. END TIME 1730Z.
```

Gösterim:

```text
SFO’da Ground Stop başladı.
Düşük bulut ve görüş mesafesi nedeniyle kapsamdaki varış uçuşları
kalkış havalimanlarında bekletiliyor. Tahmini bitiş 10:30 yerel saat.
Uzatılma olasılığı: Orta.
```

Kaynakta bulunmayan hiçbir neden, kapsam veya sonuç eklenmez. Parser’ın tanımadığı metin olduğu gibi “FAA notice” alanında gösterilir; uygulama yorum uydurmaz.

## 9. Bildirim kuralları

### Varsayılan ücretsiz kullanıcı

- Bir favori havalimanı
- Ground stop başlangıcı
- Airport closure başlangıcı
- Olay sona erdi bildirimi kapalı

### Pro kullanıcı

- En fazla 20 favori havalimanı
- Tüm olay türleri
- Özel gecikme eşikleri
- Olay sona erdi bildirimleri

### Değişiklik kuralları

- Normal → Ground Stop: bildir
- Normal → Closure: bildir
- Ground Stop tahmini bitişi en az 15 dakika değişti: bildir
- Gecikme kullanıcının seçtiği eşiği yukarı geçti: bildir
- Gecikme aynı eşik bandında kaldı: bildirme
- Olay önem seviyesi yükseldi: bildir
- Sadece noktalama veya açıklama metni değişti: bildirme
- Olay sona erdi: ayar açıksa bir kez bildir
- Aynı olay/revizyon tekrar geldi: bildirme
- Veri kaynağı geçici olarak kesildi: havalimanı olay bildirimi gönderme

Bildirim örnekleri:

```text
EWR Ground Stop başladı
Hava koşulları nedeniyle kapsamdaki varışlar bekletiliyor.
Tahmini bitiş 10:30 yerel.
```

```text
JFK gecikmesi arttı
Kalkış gecikmesi 30–45 dakika aralığına yükseldi.
```

```text
SFO operasyon olayı sona erdi
Önceki Ground Delay Program artık FAA tarafından aktif gösterilmiyor.
```

## 10. Resmî veri kaynakları

### 10.1 Ana kaynak

**FAA NAS Status XML**  
`https://nasstatus.faa.gov/api/airport-status-information`

Üretimde ana ve belgelenmiş kaynak budur. Parser XML şemasını sabit varsaymamalı; eksik alanlara tolerans göstermelidir.

### 10.2 Yardımcı kaynaklar

- Aktif olay JSON: `https://nasstatus.faa.gov/api/airport-events`
- Operations Plan: `https://nasstatus.faa.gov/api/operations-plan`
- Airport metadata: `https://aviationweather.gov/api/data/airport?ids=KJFK&format=json`
- METAR: `https://aviationweather.gov/api/data/metar?ids=KJFK&format=json`
- TAF: `https://aviationweather.gov/api/data/taf?ids=KJFK&format=json`

`airport-events` ve `operations-plan`, FAA arayüzünün kullandığı fakat kararlı/sürümlenmiş genel API sözleşmesi açık olmayan uç noktalardır. MVP’de JSON yalnızca tanılama veya kontrollü fallback için kullanılabilir; kullanıcıya gösterilen ana gerçeklik XML’den gelir. Operations Plan, METAR ve TAF kullanıcı özelliği olarak MVP’ye dahil değildir.

### 10.3 Havalimanı kataloğu

Uygulama paketinde sürümlü bir JSON katalog bulunur:

- IATA
- ICAO
- FAA ID
- Havalimanı adı
- Şehir/eyalet
- Enlem/boylam
- IANA zaman dilimi
- Aktif/pasif durumu

Arama sırasında ağ çağrısı yapılmaz. Katalog uygulama güncellemesiyle yenilenir. Backend aynı kataloğun sürümünü kullanır.

## 11. Teknik mimari

```text
FAA NAS Status XML
        ↓ 60 saniyelik planlı görev
Cloudflare Worker
        ↓ parse + normalize + diff
Cloudflare D1
        ↓ hedef cihazları bul
APNs
        ↓
iOS uygulaması
```

### iOS

- Swift 6
- SwiftUI
- Minimum iOS 17
- SwiftData: favoriler, ayarlar ve yerel alarm geçmişi
- URLSession
- UserNotifications
- StoreKit 2
- Keychain: anonim cihaz sırrı
- XCTest / Swift Testing

### Backend

- Cloudflare Worker, TypeScript
- Cron Trigger: her 60 saniye
- D1: olaylar, cihazlar, abonelikler ve teslimat deduplikasyonu
- APNs token tabanlı JWT; `.p8` anahtarı Worker secret olarak saklanır
- XML parser paket içine gömülür; dış parse servisi kullanılmaz
- Yapılandırılmış log ve sağlık metriği

Tek Worker tüm kullanıcılar adına FAA’yı bir kez sorgular. Kullanıcı veya havalimanı başına FAA isteği yapılmaz.

## 12. Normalize edilmiş olay modeli

```text
AirportEvent
- id: UUID
- source: faaNasStatus
- sourceKey: String?
- airportIata: String
- airportIcao: String?
- type: closure | groundStop | groundDelay | arrivalDelay |
        departureDelay | deicing | advisory
- severity: advisory | moderate | major | critical
- reasonCode: weather | volume | equipment | runway | security |
              deicing | other | unknown
- reasonRaw: String?
- scopeRaw: String?
- delayMinMinutes: Int?
- delayMaxMinutes: Int?
- startedAt: Instant?
- estimatedEndAt: Instant?
- extensionProbability: low | medium | high | unknown
- sourceUpdatedAt: Instant?
- firstSeenAt: Instant
- lastSeenAt: Instant
- resolvedAt: Instant?
- rawText: String?
- normalizedHash: String
- notificationRevision: Int
```

Zamanlar backend’de UTC tutulur. İstemci IANA zaman dilimiyle yerel saate çevirir. Kaynak saat dilimi açık değilse değer tahmin edilmez ve ham metin korunur.

## 13. Backend veri modeli

### `devices`

- `id`
- `install_secret_hash`
- `apns_token`
- `apns_environment`
- `locale`
- `app_version`
- `pro_expires_at`
- `last_seen_at`
- `created_at`
- `deleted_at`

### `subscriptions`

- `device_id`
- `airport_iata`
- olay türü bayrakları
- gecikme eşiği
- resolved bayrağı
- `updated_at`

### `airport_events`

- normalize edilmiş olay alanları
- ham kaynak gövdesinin checksum'ı
- ilk/son görülme
- çözülme zamanı

### `notification_deliveries`

- `device_id`
- `event_id`
- `revision`
- APNs sonucu
- `sent_at`

`device_id + event_id + revision` benzersiz olmalıdır.

## 14. Mobil-backend API sözleşmesi

Tüm uç noktalar `/v1` altında JSON döndürür.

- `POST /devices` — kurulum kaydı ve APNs token
- `PATCH /devices/{id}` — token, locale, app version
- `DELETE /devices/{id}` — cihaz ve abonelikleri sil
- `GET /airports?query=` — gerekirse katalog sürümü/doğrulama
- `GET /airports/{iata}/status` — güncel normalize durum
- `PUT /devices/{id}/subscriptions` — favori ve alarm ayarlarının tamamını idempotent kaydet
- `GET /devices/{id}/entitlement` — Pro sunucu doğrulama sonucu
- `GET /health/data` — istemcinin veri yaşı göstergesi için genel sağlık

İstekler cihaz ID’si ve Keychain’de tutulan rastgele 256-bit kurulum sırrıyla imzalanır. Endpoint başına rate limit uygulanır. App Attest ilk sürüm için zorunlu değildir; kötüye kullanım görülürse eklenir.

## 15. Durum karşılaştırma algoritması

1. XML alınır ve ham gövde checksum'ı hesaplanır.
2. Aynı checksum ise işlem sonlandırılır.
3. Her kaynak kaydı normalize edilir.
4. Olay kimliği varsa kaynak kimliği kullanılır; yoksa havalimanı + tür + başlangıç + kapsam kombinasyonu kullanılır.
5. Bildirimi etkileyen alanlardan `normalizedHash` üretilir.
6. Önceki aktif olayla karşılaştırılır.
7. Yeni olay, önem artışı, eşik geçişi veya anlamlı süre değişikliği varsa revizyon artırılır.
8. Art arda iki başarılı sorguda görülmeyen olay resolved yapılır. Tek eksik örnek olayın sona erdiğini kanıtlamaz.
9. Abonelikler filtrelenir ve benzersiz teslimat kaydı oluşturulur.

## 16. Veri kesintisi ve hata davranışı

- Son başarılı veri 0–2 dakika önceyse: normal
- 3–5 dakika önceyse: “Data delayed” etiketi
- 5 dakikadan eskiyse: “Status unavailable” ve gri kart
- Eski veri kırmızı/yeşil güncel durum gibi gösterilmez
- Parser beklenmeyen şema görürse önceki olayları hemen resolved yapmaz
- Üç ardışık parse/HTTP hatasında geliştirici alarmı üretilir
- Kaynak toparlandığında snapshot yeniden karşılaştırılır; kesinti sırasında kaçırılmış olay için yanıltıcı “başladı” bildirimi göndermemek adına `firstSeenAt` ile kaynak zamanı ayrıştırılır

Backend sağlık takibinde en az şunlar izlenir:

- Son başarılı fetch
- HTTP durum kodu
- Parse edilen olay sayısı
- Parser uyarı sayısı
- APNs hata oranı
- Cron çalışma süresi

## 17. Satın alma modeli

### Free

- 1 favori havalimanı
- Uygulamayı açarak tüm aktif durumları görme
- Ground stop ve closure başlangıç bildirimi

### Pro — önerilen lansman fiyatı: **$9.99/yıl**

- En fazla 20 favori
- Tüm olay türlerinde bildirim
- 15/30/45/60 dakika özel eşik
- Olay sona erdi bildirimi
- Gelecekte eklenecek widget, Watch ve 30 günlük geçmiş

Aylık ve haftalık paket yoktur. StoreKit 2 kullanılır. Abonelik durumu cihazda doğrulanır ve backend’e imzalı işlem bilgisiyle iletilir. App Store Server Notifications V2, yenileme/iptal durumunu backend’de günceller.

Pro özelliği olarak listelenen fakat MVP’de bulunmayan roadmap özellikleri App Store satış metninde yayımlanmadan önce vaat edilmez.

## 18. Gizlilik, güvenlik ve hukuki metin

Toplanan minimum veri:

- Anonim kurulum kimliği
- APNs token
- Takip edilen havalimanları ve alarm tercihleri
- Uygulama sürümü/locale
- Satın alma entitlement durumu

Toplanmayan veri:

- İsim, e-posta, telefon
- Konum
- Uçuş veya seyahat geçmişi
- Kişi listesi
- Reklam kimliği

Uygulama içi zorunlu açıklama:

> Airport Pulse Alerts is an independent application and is not affiliated with or endorsed by the FAA. “Normal” means no active matching FAA NAS Status event was found; it does not guarantee that a flight is on time. Always verify operational decisions with official sources.

Yayın öncesinde FAA’ya veri kullanım biçimi, merkezi dakikalık sorgu, kaynak gösterimi ve ticari kullanım hakkında yazılı teyit talebi gönderilmelidir. Cevap alınmadan yüksek pazarlama harcaması yapılmamalıdır.

## 19. Analitik ve operasyon

MVP’de üçüncü taraf reklam/izleme SDK’sı kullanılmaz. Ürün analitiği için anonim ve toplu olaylar backend’e yazılabilir:

- Onboarding tamamlandı
- Favori eklendi/çıkarıldı
- Bildirim izni sonucu
- Bildirime dokunuldu
- Paywall gösterildi
- Satın alma başladı/başarılı/başarısız

Havalimanı koduyla kullanıcı davranışını uzun süreli profil hâline getiren ham analitik tutulmaz. Operasyon logları 30 gün sonra silinir veya toplulaştırılır.

## 20. Kabul kriterleri

### Fonksiyonel

- Kullanıcı katalogdan havalimanı bulup favoriye ekleyebilir.
- Aktif her desteklenen FAA olay türü doğru karta dönüşür.
- Yerel/Zulu saat geçişi tüm ekranlarda tutarlıdır.
- Ücretsiz limit sunucu ve istemci tarafında uygulanır.
- Pro satın alma ve restore işlemi çalışır.
- Bildirime dokunmak doğru havalimanı/olayı açar.
- APNs token değiştiğinde cihaz kaydı güncellenir.

### Güvenilirlik

- Aynı olay revizyonu aynı cihaza iki kez gönderilmez.
- Normal ağ koşullarında FAA değişikliğinden itibaren iki dakika içinde push oluşturulur.
- Bir kaynak sorgusunda görünmeyen olay hemen resolved olmaz.
- Beş dakikadan eski veri güncel gibi gösterilmez.
- Bilinmeyen XML alanı tüm fetch’i düşürmez.

### Kalite

- En az 100 kaydedilmiş/anonimleştirilmiş FAA fixture'ı parser testinden geçer.
- Ground stop, GDP, closure, arrival/departure delay ve deicing için birim test vardır.
- ABD zaman dilimleri ve yaz saati geçişleri test edilir.
- Bildirim deduplikasyonu yarış koşullarına karşı test edilir.
- VoiceOver, Dynamic Type ve renk körlüğüne uygun durum göstergeleri doğrulanır; durum yalnızca renkle anlatılmaz.

## 21. Test planı

### Otomatik

- XML parser fixture testleri
- Normalize model testleri
- Diff/eşik/dedup testleri
- Zaman dilimi testleri
- API contract testleri
- StoreKit configuration testleri
- SwiftUI temel erişilebilirlik testleri

### Manuel/TestFlight

- 10–15 yoğun havalimanı
- 10 pilot/kabin/operasyon çalışanı
- 10 sık uçan kullanıcı
- En az iki haftalık gerçek olay testi
- Kaynak kesintisi ve eski veri senaryosu
- APNs sandbox ve production testi
- Uçak modu, zayıf ağ ve token yenileme testi

Devam sinyalleri:

- Test kullanıcılarının en az %60’ı bildirimleri açık tutuyor
- Haftalık kullanıcı başına en az iki durum ekranı açılıyor
- 20 katılımcının en az beşi yılda $9.99 ödemeye hazır
- Yinelenen/yanlış olay bildirimi oranı %1’in altında

## 22. Beş haftalık geliştirme planı

### Hafta 1 — Veri omurgası

- FAA XML araştırma ve fixture arşivi
- Parser ve normalize veri modeli
- Havalimanı kataloğu
- Diff algoritması testleri

### Hafta 2 — iOS temel ürün

- Onboarding
- Arama/favoriler
- Durum kartları
- Havalimanı ayrıntısı
- Yerel/Zulu saat

### Hafta 3 — Backend ve bildirim

- Worker cron
- D1 şeması
- Cihaz/abonelik API’si
- APNs
- Dedup ve resolved mantığı

### Hafta 4 — Ücretlendirme ve dayanıklılık

- StoreKit 2
- Alarm ayarları
- Eski veri/kesinti ekranları
- Yerel alarm listesi
- Gizlilik ve disclaimer

### Hafta 5 — Doğrulama ve yayın

- TestFlight gerçek olay testi
- Erişilebilirlik
- Performans ve hata düzeltmeleri
- App Store ekran görüntüleri, açıklama ve inceleme notları
- Üretim APNs/Cloudflare ortamı

## 23. Yayın sonrası yol haritası

Öncelik ancak kullanım verisiyle belirlenir:

1. Widget
2. Apple Watch
3. 30 günlük olay geçmişi ve gecikme grafiği
4. Operations Plan “possible/probable” beta uyarıları
5. METAR/TAF bağlam kartı
6. Cihazlar arası tercih senkronizasyonu

Uçuş bazlı takip, bilet entegrasyonu ve canlı uçak haritası ürünün odağını değiştirdiği için yol haritasına otomatik olarak girmez.

## 24. Geliştirici için kesin kararlar

- Ürün ABD havalimanlarıyla başlar.
- Ana veri kaynağı FAA NAS Status XML’dir.
- Veri tahmini veya ML yapılmaz.
- Ana ekran favori kartlarıdır; harita yoktur.
- Hesap sistemi yoktur.
- Backend Cloudflare Worker + D1’dir.
- Poll aralığı 60 saniyedir.
- iOS minimum sürümü 17’dir.
- Ücretsiz limit bir havalimanıdır.
- Pro yıllık $9.99’dır; haftalık/aylık paket yoktur.
- METAR/TAF, Watch, widget ve geçmiş grafiği MVP dışıdır.
- Bilinmeyen veya eski veri “normal” sayılmaz.

## 25. Kaynaklar

- [FAA NAS Status canlı servis](https://nasstatus.faa.gov/)
- [FAA NAS Status makine-okunur XML](https://nasstatus.faa.gov/api/airport-status-information)
- [FAA NAS Status kullanıcı rehberi](https://nasstatus.faa.gov/static/media/NASStatusUserGuide.cccc6d48.pdf)
- [FAA airport-events JSON](https://nasstatus.faa.gov/api/airport-events)
- [FAA Operations Plan JSON](https://nasstatus.faa.gov/api/operations-plan)
- [Aviation Weather API dokümantasyonu](https://www.connect.aviationweather.gov/data/api/)
- [FAAwait App Store kaydı ve yorumları](https://apps.apple.com/us/app/faawait/id287217531)
- [Airport Delay Status App Store kaydı](https://apps.apple.com/us/app/airport-delay-status/id1000419911)
- [Apple Push Notification service](https://developer.apple.com/documentation/usernotifications/setting-up-a-remote-notification-server)
- [StoreKit 2](https://developer.apple.com/storekit/)

