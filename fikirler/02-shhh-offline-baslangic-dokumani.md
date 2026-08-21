# Shhh Offline — Ürün ve Teknik Başlangıç Dokümanı

**Belge sürümü:** 1.0  
**Tarih:** 19 Ağustos 2026  
**Platform:** iPhone  
**Çalışma adı:** Shhh Offline  
**App Store alt başlık önerisi:** Private Baby Sound Monitor  
**Hedef MVP süresi:** 6–8 hafta  
**Teknik zorluk:** Orta

> “Offline” adı, sesin cihaz üzerinde analiz edilmesini ve sakinleştirme seslerinin internetsiz çalışmasını ifade eder. Başka telefona anlık bildirim göndermek internet gerektirir. App Store metni bu ayrımı açıkça söylemelidir.

## 1. Ürünün tek cümlelik tanımı

Shhh Offline, bebeğin yanındaki iPhone’da sakinleştirme sesi çalabilen, mikrofon akışını **cihaz üzerinde** analiz ederek huzursuzluk sesi veya ağlama algıladığında eşleştirilmiş diğer ebeveyn telefonuna yalnızca olay bildirimi gönderen özel ve basit bir bebek sesi monitörüdür.

## 2. Çözülen temel problem

Ebeveyn, bebeğin yanında sürekli bulunamadığında ağlama veya tekrarlayan huzursuzluk sesini geç fark edebilir. Piyasadaki basit “shusher” uygulamalarında ise kritik anda sesin kesilmesi, arka planda durması ve basit iş için pahalı abonelikler öne çıkan şikâyetlerdir.

Ürün şu ihtiyacı çözer:

> “Bebeğin yanında bıraktığım telefon güvenilir biçimde ses çalsın; ağlama veya tekrarlayan huzursuzluk sesi algılarsa diğer ebeveyne haber versin, fakat bebeğin sesini kaydetmesin veya sunucuya göndermesin.”

## 3. Konuşmalarda alınan temel ürün kararları

### Yapılacak

- “Huzursuzluk sesi” ve “ağlama” şeklinde iki olay seviyesi
- Bebeğin yanındaki telefon ile anne/baba telefonunun eşleştirilmesi
- Diğer telefona push bildirimi
- Uygulamanın kendi şşş/ninni sesi çalarken analiz
- Tamamen cihaz içi ses sınıflandırma
- Ham sesi kaydetmeme ve sunucuya göndermeme
- Ağlama süresi, olay başlangıcı ve sakinleşme bildirimi

### Bilinçli olarak vazgeçilen iddia

Uygulama ağlamanın nedenini tahmin etmeyecektir. Şunlar söylenmez:

- “Bebek aç”
- “Altı kirli”
- “Gazı var”
- “Ağrısı var”

Bu nedenleri yalnızca sesten güvenilir biçimde ayırmak için yeterli ve dengeli veri bulunmamaktadır; ayrıca yanlış sağlık/güvenlik algısı oluşturur.

Kullanıcıya “bebek huzursuz” değil, **“huzursuzluk sesi algılandı”** denir. Uygulama fiziksel veya duygusal durum teşhis etmez; yalnızca ses örüntüsünü sınıflandırır.

## 4. Hedef kullanıcı

### Birincil

- 0–12 aylık bebeği olan iki ebeveynli haneler
- Bebeği başka odada uyuyan ve ikinci iPhone’u monitör olarak kullanabilen aileler
- Ses kaydının buluta gitmesini istemeyen gizlilik hassasiyetli ebeveynler

### Kullanım koşulu

- Bebeğin yanında, şarja bağlı veya yeterli bataryası olan bir iPhone
- Uzak bildirim için iki cihazda internet
- Alıcı telefonda bildirim izni

Uygulama profesyonel/hardware bebek monitörünün veya yetişkin gözetiminin yerini aldığı iddiasıyla pazarlanmaz.

## 5. Pazar kanıtı ve ürün hipotezi

### Doğrulanmış

- Baby Shusher ücretli ve dar bir uygulama olmasına rağmen yüzlerce App Store puanı almıştır.
- Yorumlarda sesin atlaması, uygulamanın kapanması veya arka planda durması gibi çekirdek güvenilirlik sorunları tekrar eder.
- Bazı yeni rakipler basit sakinleştirme sesi için haftalık veya yüksek yıllık abonelik istemektedir.
- Apple Sound Analysis, ses dosyası veya canlı akış üzerinde 300’den fazla sesi tanıyabilen yerleşik sınıflandırıcı ve özel Core ML modeli desteği sunar.
- `AVAudioSession.playAndRecord`, aynı anda oynatma ve mikrofon kaydını; gerekli background audio yapılandırmasıyla ekran kilitliyken ses oturumunun sürmesini destekler.

### Ürün hipotezi

Ebeveynler ses kaydetmeyen, aboneliksiz veya makul yıllık aile paketli, iki telefon arasında güvenilir ağlama uyarısı gönderen sade bir ürünü tercih eder.

### Tahmini skorlar

- Talep: **8/10**
- Rekabet yoğunluğu: **6/10**
- Gelir potansiyeli: **7/10**
- Teknik risk: **Orta–Yüksek**

## 6. Ürün ilkeleri

1. **Ses cihazdan çıkmaz.** Ham ses hiçbir koşulda backend’e gönderilmez.
2. **Kullanıcı izlemeyi açıkça başlatır.** Gizli veya otomatik mikrofon kullanımı yoktur.
3. **Yanlış kesinlik yoktur.** Neden/teşhis/tıbbi öneri sunulmaz.
4. **Güvenilirlik özellik sayısından önemlidir.** Kesintisiz playback, bağlantı durumu ve az yanlış alarm önceliklidir.
5. **Bildirim garantisi verilmez.** İnternet, APNs, güç ve iOS kesintileri açıklanır.
6. **Kendi sesiyle birlikte çalışma desteklenir.** Üçüncü taraf müzik çalarken güvenilirlik sözü verilmez.
7. **İki seviye zaman örüntüsünden türetilir.** Apple’ın hazır modelinde ayrı “huzursuzluk” etiketi olduğu varsayılmaz.

## 7. MVP kapsamı

### Dahil

- Üç yerel sakinleştirme sesi:
  - Doğal “shhh”
  - Yumuşak ritmik shush
  - Basit ninni/ambient ses
- Gapless loop
- Ses seviyesi
- Tempo ve pitch için güvenli sınırlı ayar
- 15 dk / 30 dk / 1 saat / 2 saat / 8 saat zamanlayıcı
- 60 saniyelik fade-out
- Kilit ekranı playback kontrolü
- Monitör modunu açıkça başlatma/durdurma
- Canlı mikrofon akışını Apple Sound Analysis ile cihaz içinde sınıflandırma
- “Huzursuzluk sesi” ve “Ağlama” olay motoru
- Hassasiyet: Low / Normal / High
- Bildirim öncesi bekleme: 5 / 10 / 20 saniye
- Devam eden ağlama hatırlatması: Off / 1 dk / 3 dk
- Sakinleşti bildirimi
- İki veya en fazla üç alıcı cihaz eşleştirme
- QR ve manuel kodla güvenli eşleştirme
- Monitör çevrimiçi/çevrimdışı durumu
- Diğer telefona push
- Son 24 saat olay geçmişi
- Ham ses saklamama
- StoreKit 2 satın alma

### MVP dışında

- Açlık, bez, ağrı veya gaz nedeni tahmini
- Özel Core ML model eğitimi
- Canlı ses aktarımı
- Ses klibi gönderme veya kaydetme
- Video
- İki yönlü konuşma
- Bulut ses arşivi
- Doktor/sağlık profesyoneli paneli
- Uyku analitiği veya sağlık skoru
- Apple Watch
- Android
- Üçüncü taraf Spotify/Apple Music sesi çalarken çalışma garantisi
- “Critical Alerts” yetkisi veya Rahatsız Etme modunu kesin aşma vaadi

## 8. Roller

Bir cihaz aynı kurulumda tek aktif role sahiptir:

### Monitor Device

- Bebeğin yanında bulunur
- Sesi çalar
- Mikrofonu analiz eder
- Olay üretir
- Bağlantı heartbeat’i gönderir

### Parent Device

- Push bildirimlerini alır
- Monitör durumunu görür
- Son 24 saat olaylarını görür
- Olay/hassasiyet ayarlarını yönetebilir

İlk kurulumda bir telefon hem aile alanını oluşturabilir hem daha sonra “Monitor this iPhone” rolünü seçebilir. Aynı anda bir aile alanında yalnızca bir aktif monitor cihazına izin verilir. Yeni cihaz monitor olduğunda önceki cihazın oturumu kapatılır ve alıcılara bildirilir.

## 9. Ana kullanıcı akışları

### 9.1 İlk telefon / aile alanı oluşturma

1. Kullanıcı gizlilik ve güvenlik açıklamasını görür.
2. “Create Family” seçer.
3. Rastgele aile kimliği ve eşleştirme sırrı oluşturulur.
4. Kullanıcı bu telefonu “Monitor” veya “Parent” olarak adlandırır.
5. Bildirim ve gerekirse mikrofon izni, bağlamı açıklandıktan sonra istenir.
6. Ana ekran açılır.

Hesap, e-posta veya telefon numarası istenmez.

### 9.2 İkinci telefonu eşleştirme

1. Mevcut cihaz “Add Parent Device” seçer.
2. Backend 10 dakika geçerli tek kullanımlık eşleştirme oturumu oluşturur.
3. Ekranda QR ve 6 haneli manuel kod gösterilir.
4. QR içinde tahmin edilemez 128-bit token bulunur; 6 haneli kod yalnızca rate-limitli manuel fallback’tir.
5. İkinci cihaz QR’ı okur veya kodu girer.
6. İlk cihazda “Alperen’s iPhone katılmak istiyor” onayı gösterilir.
7. Onaydan sonra cihaz aile alanına eklenir.

Manuel kod için IP ve aile oturumu başına deneme sınırı uygulanır. Kod hash olarak tutulur ve kullanımdan sonra silinir.

### 9.3 Monitörü başlatma

1. Kullanıcı monitor telefonda “Start Monitor” seçer.
2. Uygulama şunları kontrol eder:
   - Mikrofon izni
   - Ses çıkış rotası
   - İnternet
   - Bildirim alabilecek en az bir eş cihaz
   - Batarya seviyesi
3. 10 saniyelik ortam kalibrasyonu yapılır.
4. İstenirse shush/ninni başlatılır.
5. Ekran “Monitoring” durumuna geçer.
6. Ekran kilitlense bile audio session devam eder.

### 9.4 Olay ve bildirim

```text
Mikrofon akışı
  → Sound Analysis sınıflandırması
  → güven/hassasiyet filtresi
  → zamansal durum makinesi
  → fussing veya crying olayı
  → backend’e yalnızca metadata
  → APNs
  → parent cihaz
```

Örnek bildirimler:

```text
Huzursuzluk sesi algılandı
Son bir dakika içinde tekrarlayan kısa sesler duyuldu.
```

```text
Bebek ağlıyor
Ağlama yaklaşık 12 saniyedir devam ediyor.
```

```text
Ağlama devam ediyor
Ağlama yaklaşık 2 dakikadır sürüyor.
```

```text
Sesler sakinleşti
Son olay 1 dakika 34 saniye sürdü.
```

“Bebek sakinleşti” yerine “Sesler sakinleşti” metni hukuki ve teknik olarak daha doğrudur.

## 10. Ekranlar

Alt menü yerine basit hiyerarşi kullanılır:

- Home
- History
- Settings

### 10.1 Monitor Home

- Büyük Start/Stop düğmesi
- Monitoring / Paused / Interrupted durumu
- Çalışma süresi
- Mikrofon aktif göstergesi
- Ses seçimi ve playback kontrolü
- Eşleşmiş alıcı sayısı
- İnternet/bağlantı durumu
- Batarya ve “şarja bağlayın” uyarısı
- Son algılanan olay

### 10.2 Parent Home

- Monitor online/offline
- Son heartbeat zamanı
- Monitoring başladı/durdu
- Son olay türü ve zamanı
- Bildirim/hassasiyet ayarları
- “Test Notification” düğmesi

Parent cihazdan monitörü uzaktan başlatma MVP’de yoktur. Mikrofonu yalnızca bebeğin yanındaki cihazın kullanıcısı fiziksel olarak başlatabilir.

### 10.3 History

Son 24 saat:

- Olay türü
- Başlangıç
- Yaklaşık süre
- Bildirim gönderildi/gönderilemedi

Ses dalga biçimi, kayıt veya oynatma bulunmaz. 24 saatten eski olaylar otomatik silinir.

### 10.4 Settings

- Huzursuzluk bildirimleri
- Ağlama bildirimleri
- Hassasiyet
- Bildirim bekleme süresi
- Devam eden ağlama hatırlatması
- Sakinleşme bildirimi
- Eşleştirilmiş cihazlar ve kaldırma
- Ses playback varsayılanları
- Test notification
- Gizlilik/sorumluluk reddi
- Satın alma ve restore

## 11. Ses oynatma motoru

- Audio dosyaları uygulama paketinde bulunur; streaming yapılmaz.
- WAV/CAF gibi loop için uygun kayıpsız kaynak kullanılır.
- `AVAudioEngine` + `AVAudioPlayerNode` ile buffer planlama veya testle doğrulanmış gapless mekanizma kullanılır.
- Loop birleşim noktaları sample seviyesinde temizlenir ve gerekirse kısa crossfade uygulanır.
- 8 saatlik testte duyulur boşluk, click veya tempo sıçraması kabul edilmez.
- Pitch/tempo aralıkları, bebeğin kulağını rahatsız edecek yüksek frekans veya ses üretmeyecek şekilde sınırlandırılır.
- Uygulama maksimum güvenli ses seviyesi için uyarı gösterir; tıbbi dB garantisi vermez.

## 12. Audio session yapılandırması

Temel yapı:

- `AVAudioSession.Category.playAndRecord`
- İhtiyaca göre `.defaultToSpeaker`
- Uygulamanın kendi playback’i ve mikrofonu eşzamanlı
- `UIBackgroundModes` içinde `audio`
- `NSMicrophoneUsageDescription`
- Audio interruption ve route change gözlemcileri

Başka uygulamanın sesiyle karışım varsayılan olarak kapalıdır. Ürünün kendi sesi önceliklidir. Bluetooth/AirPods bağlıysa monitor başlamadan önce kullanıcı uyarılır; tercih edilen rota iPhone mikrofonu + hoparlörüdür.

Telefon görüşmesi, Siri, alarm veya audio route değişikliği izlemeyi keserse:

1. Durum `Interrupted` olur.
2. Parent cihazlara “Monitoring interrupted” olayı gönderilir.
3. Sistem izin verince kullanıcıya yeniden başlatma sunulur.
4. Uygulama mikrofonu kullanıcı bilgisi dışında sessizce yeniden etkinleştirmez.

## 13. Ses sınıflandırma kararı

### MVP’de özel model geliştirilmeyecek

Apple’ın yerleşik `SNClassifySoundRequest(classifierIdentifier: .version1)` sınıflandırıcısı kullanılacaktır. Uygulama başlangıcında `knownClassifications` okunur ve hedef iOS sürümündeki gerçek etiketler doğrulanır. Kod, internette bulunan sabit bir etiket adını doğrulamadan varsaymaz.

Apple’ın hazır sınıflandırıcısı yüzlerce sesi ayırt edebilir; ancak ayrı bir “huzursuzluk/mızmızlanma” sınıfı olduğu kabul edilmez. İki ürün seviyesi, aynı bebek ağlama/sesi sinyalinin **zamansal örüntüsünden** türetilir.

### İki olay seviyesinin anlamı

**Huzursuzluk sesi:** Kısa, tekrarlayan ancak sürekli ağlama eşiğine ulaşmayan pozitif ses pencereleri.  
**Ağlama:** Birkaç ardışık pencerede devam eden ve belirlenen süre/güven eşiğini geçen belirgin ağlama sinyali.

Bu ayrım tıbbi sınıflandırma değil, bildirim önceliğidir.

### Özel model için geçiş koşulu

Aşağıdakilerden biri gerçek cihaz testinde oluşursa özel Core ML modeli ayrı bir sonraki aşama olur:

- Yerleşik model sürekli ağlamaların %90’ından azını yakalıyorsa
- Normal ev ortamında dört saat başına birden fazla yanlış ağlama bildirimi oluşuyorsa
- Uygulamanın kendi shush sesiyle güvenilir çalışma sağlanamıyorsa
- Huzursuzluk seviyesi kullanıcılarca anlamsız bulunuyorsa

Özel model geliştirme MVP süresine dahil değildir. Gerekirse veri toplama izni, veri seti lisansı, etiketleme protokolü ve ayrı doğrulama planı hazırlanır.

## 14. Zamansal olay motoru

Durumlar:

```text
idle
→ candidateFussing
→ fussing
→ candidateCrying
→ crying
→ calming
→ idle
```

Başlangıç varsayımları gerçek testle ayarlanacaktır:

- Analiz penceresi: modelin izin verdiği süre; hedef yaklaşık 1–2 saniye
- Pencereler arası overlap: %50
- Tek pozitif pencere: bildirim yok
- Huzursuzluk: son 20 saniyede en az üç kısa pozitif küme, fakat sürekli ağlama eşiği yok
- Ağlama: son beş pencerenin en az dördü pozitif ve en az beş saniye süreklilik
- Varsayılan ilk bildirim: olay 10 saniye devam ettiğinde
- Sakinleşme: 20 saniye boyunca anlamlı pozitif pencere yok
- Aynı olay cooldown: yeni olay başlamadan aynı ilk bildirimi tekrarlama

Hassasiyet profilleri hem güven eşiğini hem süreyi değiştirir:

- **Low:** daha yüksek confidence, daha uzun süre
- **Normal:** varsayılan
- **High:** daha düşük confidence, daha kısa süre; yanlış alarm riski açıklanır

Kullanıcıya model confidence yüzdesi gösterilmez.

## 15. Uygulamanın kendi sesi çalarken algılama

Desteklenen ve test edilmesi gereken senaryo budur. Teknik önlemler:

- Üç paket sesin tamamı test veri karışımlarına eklenir.
- Shush sesi tek başına pozitif olay üretirse confidence/etiket filtresi uygulanır.
- Ortam kalibrasyonunda çalan sesin taban seviyesi ölçülür.
- Mikrofon sinyali doygunsa veya bebeği ayırt etmek için yetersizse “Playback may reduce detection” uyarısı gösterilir.
- Ses seviyesi çok yükseldiğinde kullanıcı uyarılır.
- Karar tek pencereye değil zaman örüntüsüne dayanır.

Üçüncü taraf müzik akışına uygulama erişemez ve bu senaryo için performans garantisi verilmez.

## 16. Teknik mimari

```text
MONITOR IPHONE
AVAudioEngine → Sound Analysis → Temporal Event Engine
                                  ↓ metadata only
                              HTTPS API
                                  ↓
                     Cloudflare Worker + D1
                                  ↓
                                APNs
                                  ↓
PARENT IPHONE ← notification + 24h event metadata
```

### iOS

- Swift 6
- SwiftUI
- Minimum iOS 17
- AVFAudio / AVAudioEngine
- SoundAnalysis
- UserNotifications
- SwiftData: ayarlar ve yerel 24 saat geçmişi
- Keychain: aile/cihaz sırrı
- StoreKit 2
- Background audio capability

### Backend

- Cloudflare Worker, TypeScript
- D1: aile, cihaz, eşleştirme, olay ve push teslimat kayıtları
- APNs JWT anahtarı secret olarak
- Cron/alarmlar: heartbeat kaybını kontrol
- Ham ses kabul eden endpoint bulunmaz

## 17. Backend veri modeli

### `households`

- `id`
- `owner_device_id`
- `created_at`
- `deleted_at`

### `devices`

- `id`
- `household_id`
- `role`: monitor | parent
- `display_name`
- `device_secret_hash`
- `apns_token`
- `last_heartbeat_at`
- `monitor_session_id`
- `app_version`
- `created_at`
- `revoked_at`

### `pairing_sessions`

- `id`
- `household_id`
- `token_hash`
- `manual_code_hash`
- `expires_at`
- `attempt_count`
- `approved_at`
- `consumed_at`

### `sound_events`

- `id`
- `household_id`
- `monitor_device_id`
- `session_id`
- `type`: fussing | crying | continued | calmed | interrupted | offline
- `started_at`
- `ended_at`
- `duration_seconds`
- `intensity`: low | medium | high
- `created_at`
- `expires_at`

Confidence backend’e gönderilmek zorunda değildir. Tanılama beta sürümünde açık kullanıcı rızasıyla toplansa bile ses toplanmaz.

### `notification_deliveries`

- `event_id`
- `device_id`
- `apns_id`
- `status`
- `sent_at`

## 18. API sözleşmesi

- `POST /v1/households`
- `POST /v1/households/{id}/pairing-sessions`
- `POST /v1/pairing-sessions/{id}/claim`
- `POST /v1/pairing-sessions/{id}/approve`
- `GET /v1/households/{id}/devices`
- `DELETE /v1/households/{id}/devices/{deviceId}`
- `POST /v1/monitor-sessions`
- `POST /v1/monitor-sessions/{id}/heartbeat`
- `POST /v1/monitor-sessions/{id}/events`
- `POST /v1/monitor-sessions/{id}/stop`
- `GET /v1/households/{id}/events?since=`
- `DELETE /v1/households/{id}`

Her istek cihaz sırrıyla imzalanır. Bir parent cihaz başka aileye ait olayları okuyamaz. Event endpoint yalnızca izin verilen enum ve metadata alanlarını kabul eder; dosya/multipart upload kabul etmez.

## 19. Heartbeat ve bağlantı güvenilirliği

- Aktif monitor cihazı 60 saniyede bir heartbeat yollar.
- Parent cihaz son heartbeat zamanını gösterir.
- 150 saniye heartbeat gelmezse backend bir kez “Monitor connection lost” bildirimi gönderir.
- Bağlantı geri geldiğinde “Monitor is back online” yalnızca ayar açıksa gönderilir.
- Monitor interneti kesilse bile cihaz içi playback ve olay algılama devam eder.
- Çevrimdışıyken oluşan olaylar en fazla 24 saat yerel tutulur ve internet gelince geçmişe eklenebilir; ancak gecikmiş olay için anlık alarm gibi push gönderilmez.

Push ve heartbeat sağlık sinyalidir; profesyonel alarm garantisi değildir.

## 20. Olay metadata örneği

```json
{
  "id": "01H...",
  "sessionId": "01H...",
  "type": "crying",
  "startedAt": "2026-08-19T23:14:08Z",
  "durationSeconds": 12,
  "intensity": "high"
}
```

Ses örneği, dosya URL’si, transkript veya dalga biçimi gönderilmez.

## 21. Veri saklama ve gizlilik

### Ses

- Mikrofon buffer’ları yalnızca RAM’de analiz edilir.
- Analiz tamamlandıktan sonra buffer serbest bırakılır.
- Dosyaya yazılmaz.
- Analytics/crash log’a ses veya özellik vektörü eklenmez.
- Sunucuya gönderilmez.

### Olay metadata

- Sunucuda 24 saat kullanıcıya gösterilir.
- Silme işi en geç 48 saatte fiziksel olarak kaldırır.
- Push teslimat logları içerik minimumuyla 7 gün saklanır.
- Aile silindiğinde cihaz ve olay verileri silinir.

### Çocuk gizliliği

Uygulama çocuk tarafından kullanılmaz; ebeveyne yönelik araçtır. Buna rağmen çocuk sesi hassas kabul edilir. FTC rehberinin cihazda kalıp hiç gönderilmeyen ses için yaptığı ayrım esas alınır; ürün tasarımı bu sınırı aşmaz.

## 22. Güvenlik ve güvenlik bildirimi

Zorunlu uygulama içi metin:

> Shhh Offline is not a medical device and is not a substitute for adult supervision or a dedicated baby monitor. Detection and notifications can be delayed or fail because of distance, noise, battery, network, iOS interruptions, or notification settings. Audio is analyzed on the monitoring iPhone and is not recorded or uploaded.

- Mikrofon yalnızca kullanıcı “Start Monitor” dedikten sonra açılır.
- iOS’un mikrofon göstergesi gizlenmez.
- Parent cihazdan uzaktan mikrofon açma yoktur.
- “Critical Alerts” kullanılmaz.
- Time Sensitive notification kullanılacaksa kullanıcıya açık ayar sunulur ve yalnızca crying/interrupted olaylarında kullanılır.
- Eşleştirilmiş cihaz kaldırma anında token yetkisi iptal edilir.

## 23. Para kazanma modeli

İki aşamalı lansman önerilir.

### Free

- Üç shush/ninni sesi
- Gapless playback
- Timer ve fade-out
- Tek cihazda ağlama/huzursuzluk göstergesi
- 30 dakikaya kadar monitor denemesi

### Family Unlock — önerilen lansman fiyatı: **$14.99 tek seferlik**

- Sınırsız monitor süresi
- İki/üç cihaz eşleştirme
- Uzak push bildirimleri
- Son 24 saat geçmişi
- Tüm hassasiyet ve reminder ayarları

Haftalık abonelik yoktur. Backend maliyeti beklenenden yüksek çıkarsa yeni kullanıcılara ileride yıllık plan sunulabilir; mevcut lifetime alıcıların hakkı korunur. İlk MVP’de tek seferlik satın alma uygulanır.

## 24. Kabul kriterleri

### Playback

- Uçak modunda tüm sesler çalışır.
- 8 saatlik loop testinde duyulur kesinti/click olmaz.
- Ekran kilitliyken playback ve aktif monitor sürer.
- Fade-out süre sonunda ani kesilmez.

### Algılama

- Doğrulama setindeki en az 10 saniyelik belirgin ağlama örneklerinin en az %90’ı 15 saniye içinde olay üretir.
- Sessiz oda, yetişkin konuşması, televizyon, fan ve paket içi shush testlerinde yanlış ağlama oranı dört saat başına birden düşüktür.
- Tek kısa ses ilk bildirimi üretmez.
- Aynı olay için cooldown süresinde yinelenen ilk bildirim gönderilmez.
- Sakinleşme yalnızca varsayılan sessiz dönem tamamlanınca oluşur.

Bu oranlar pazarlama iddiası değil, dahili yayın kapısıdır. Farklı telefon/oda/bebek koşullarında garanti edilmez.

### Eşleştirme ve bildirim

- Süresi geçmiş kod kullanılamaz.
- İlk cihaz onayı olmadan manuel eşleştirme tamamlanamaz.
- Kaldırılan cihaz yeni olay okuyamaz ve push alamaz.
- Normal ağ koşulunda olay backend’e ulaştıktan sonra medyan push süresi 10 saniyenin altındadır.
- Heartbeat kaybı 150–210 saniye içinde tek bildirim üretir.
- APNs token yenileme ve uygulama yeniden kurma akışları test edilir.

### Gizlilik

- Ağ trafiği denetiminde audio payload bulunmaz.
- Uygulama sandbox’ında ses dosyası oluşmaz.
- Aile silme akışı server metadata’sını kaldırır.

## 25. Test matrisi

### Cihazlar

- En az bir desteklenen en eski iPhone
- Güncel standart iPhone
- Güncel Pro model
- Farklı mikrofon/hoparlör nesilleri

### Ortamlar

- Sessiz oda
- Fan/white noise
- Televizyon ve yetişkin konuşması
- Uygulamanın üç sesi, farklı seviyeler
- Telefon bebeğe 1 m / 3 m / 5 m uzaklıkta
- Wi‑Fi, hücresel, zayıf ağ ve bağlantı kaybı

### Kesintiler

- Ekran kilidi
- Telefon görüşmesi
- Siri
- Alarm
- Bluetooth takma/çıkarma
- Düşük Güç Modu
- Uygulamanın sistem tarafından sonlandırılması
- Mikrofon veya bildirim izninin sonradan kapatılması

## 26. 6–8 haftalık geliştirme planı

### Hafta 1 — Playback ve audio session

- Ses varlıkları
- Gapless loop
- Timer/fade
- Kilit ekranı
- Interruption/route yönetimi

### Hafta 2 — Sound Analysis prototipi

- Yerleşik sınıflandırıcı
- `knownClassifications` doğrulama
- Mikrofon akışı
- Kaydedilmiş test fixture harness’i

### Hafta 3 — Olay motoru

- Zamansal state machine
- Hassasiyet profilleri
- Huzursuzluk/ağlama/sakinleşme
- Kendi sesiyle karışım testleri

### Hafta 4 — Backend ve eşleştirme

- Household/device modeli
- QR/kod eşleştirme
- Güvenlik/rate limit
- APNs

### Hafta 5 — Monitor ve parent deneyimi

- Rol ekranları
- Heartbeat
- Connection lost
- 24 saat geçmiş
- Test notification

### Hafta 6 — Satın alma ve gizlilik

- StoreKit 2
- Family Unlock
- Veri silme
- Privacy labels/policy
- Güvenlik açıklamaları

### Hafta 7 — Gerçek ortam doğrulama

- Çoklu cihaz/oda testleri
- Yanlış alarm tuning
- Batarya/ısınma
- Kesinti senaryoları

### Hafta 8 — Tampon ve yayın

- TestFlight aile testi
- Erişilebilirlik
- App Review notları
- App Store varlıkları
- Üretim backend’i

Eğer yayın kapıları altıncı haftada sağlanırsa yedinci/sekizinci hafta yayın sonrası beta olarak kullanılabilir; algılama kalitesi karşılanmıyorsa yayın aceleye getirilmez.

## 27. Yayın sonrası yol haritası

1. Ev ortamı ayar sihirbazı
2. Daha gelişmiş cihaz içi gürültü uyarısı
3. İsteğe bağlı ailede birden fazla monitor profili
4. Apple Watch alıcı bildirim ekranı
5. Açık lisanslı ve etik onaylı veriyle özel model fizibilitesi

Canlı ses/video, ağlama nedeni tahmini ve sağlık tavsiyesi ürünün temel gizlilik/sadelik kararını değiştirdiği için otomatik yol haritası değildir.

## 28. Geliştirici için kesin kararlar

- Büyük veya özel AI modeli MVP’de yoktur.
- Önce Apple Sound Analysis yerleşik sınıflandırıcısı kullanılır.
- Huzursuzluk ayrı hazır etiket varsayımıyla değil, kısa tekrarlayan olay örüntüsüyle türetilir.
- Ses kaydedilmez, diske yazılmaz veya gönderilmez.
- Uzak bildirim için Cloudflare Worker + D1 + APNs kullanılır.
- QR eşleştirme ana yöntem, 6 haneli kod rate-limitli fallback’tir.
- Parent cihaz uzaktan mikrofon başlatamaz.
- Kendi uygulama sesi sırasında çalışma desteklenir; üçüncü taraf müzik garantisi yoktur.
- Ağlama nedeni, canlı ses, video ve sağlık skoru MVP dışıdır.
- iOS minimum sürümü 17’dir.
- Family Unlock $14.99 tek seferliktir.
- Yayın, algılama/yanlış alarm kabul kriterleri karşılanmadan yapılmaz.

## 29. Kaynaklar

- [Apple Sound Analysis](https://developer.apple.com/documentation/soundanalysis/)
- [SNClassifySoundRequest ve knownClassifications](https://developer.apple.com/documentation/soundanalysis/snclassifysoundrequest)
- [Yerleşik sınıflandırıcıyla canlı ses örneği](https://developer.apple.com/documentation/SoundAnalysis/classifying-live-audio-input-with-a-built-in-sound-classifier)
- [Apple AVAudioSession playAndRecord](https://developer.apple.com/documentation/avfaudio/avaudiosession/category-swift.struct/playandrecord)
- [Apple App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/)
- [FTC COPPA FAQ](https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions)
- [Baby Shusher App Store kaydı ve yorumları](https://apps.apple.com/us/app/baby-shusher-sleep-miracle-app/id419606496?platform=iphone&see-all=reviews)
- [Haftalık abonelikli rakip örneği](https://apps.apple.com/us/app/baby-shusher-sleep-sounds/id6751642525)
- [Yıllık abonelikli rakip örneği](https://apps.apple.com/us/app/baby-sleep-shh-sound-shusher/id1467343221)
- [Bebek ağlama sınıflandırması sistematik incelemesi](https://pmc.ncbi.nlm.nih.gov/articles/PMC12804663/)
- [Ağlama nedenini ayırma sınırlılıkları üzerine çalışma](https://pmc.ncbi.nlm.nih.gov/articles/PMC11332224/)

