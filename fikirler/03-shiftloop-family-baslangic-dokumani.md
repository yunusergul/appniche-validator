# ShiftLoop Family — Ürün ve Teknik Başlangıç Dokümanı

**Belge sürümü:** 1.0  
**Tarih:** 19 Ağustos 2026  
**Platform:** iPhone  
**Çalışma adı:** ShiftLoop Family  
**Hedef MVP süresi:** 3–4 hafta + TestFlight tamponu  
**Teknik zorluk:** Kolay–Orta

> Bu ürün, konuşulan aile içi ütü/bulaşık/oda toplama görev uygulaması değildir. O fikir rekabet nedeniyle kapsamdan çıkarılmıştır. ShiftLoop Family yalnızca değişken vardiya döngüsünü hesaplama ve aileyle paylaşma problemine odaklanır.

## 1. Ürünün tek cümlelik tanımı

ShiftLoop Family, petrol sahası, offshore, fabrika, güvenlik, sağlık veya acil hizmet çalışanının vardiya döngüsünü bir kez tanımlayarak aylar/yıllar boyunca **hangi gün çalışacağını, gece vardiyasında olacağını veya evde olacağını otomatik hesaplayan** ve bu takvimi ailesine canlı ya da dosya olarak paylaşan iPhone uygulamasıdır.

## 2. Çözülen tek temel problem

Uzun veya değişken rotasyonla çalışan kişi ve ailesi şu soruya tekrar tekrar cevap arar:

> “Bu tarihte çalışıyor muyum, gece vardiyasında mıyım, yoksa evde miyim?”

Genel takvim uygulamalarında her vardiyayı tek tek girmek zahmetlidir. Dar niş rakipler sabit 7/7 veya 14/14 düzenlerinde işe yarasa da swing shift, gündüz/gece geçişi, istisna ve aile görünümü tarafında yetersiz kalabilir.

Ürünün vaadi:

> “Döngünü bir kez gir; çalışma ve evde olma günlerin otomatik oluşsun, eşin de güncel takvimi görsün.”

## 3. Hedef kullanıcı

### Birincil

- Oilfield/hitch çalışanları
- Offshore ve denizcilik çalışanları
- Maden ve uzak saha çalışanları
- Fabrika ve güvenlik personeli
- İtfaiyeci, paramedik ve vardiyalı sağlık çalışanları
- Düzenli gece/gündüz rotasyonu olan çalışanlar

### İkincil

- Çalışanın eşi/partneri
- Aile planını çalışanın vardiyasına göre yapan yakınları

### İlk pazarlama odağı

ABD App Store’da ürün önce “oilfield / hitch / rotating shift family calendar” diliyle konumlandırılır. Genel “work calendar” kelimesinde geniş rakiplerle yarışmak yerine uzun rotasyon ve aile görünümü vurgulanır.

## 4. Neden aile görev uygulaması yerine bu fikir seçildi?

### Vardiya ürününün avantajları

- Hedef kullanıcı daha dar ama arama niyeti daha nettir.
- Tek kişi bile aile davet etmeden değer alır.
- Bir kez kurulan rotasyon aylarca tekrar kullanılır.
- Genel aile görev ürünlerine göre rekabet daha düşüktür.
- Sunucu olmadan çalışabilir; CloudKit dışında harici backend yoktur.
- 3–4 haftada doğrulanabilir MVP çıkarılabilir.

### Aile görev ürününün elenme nedeni

Sweepy ve Nipto gibi güçlü ve çok değerlendirmeli rakipler bulunmaktadır. Ev işi uygulamasında görev atama, çocuk/yetişkin rolleri, onay, gamification, bildirim güvenilirliği ve çok kullanıcı senkronizasyonu daha büyük kapsam ve daha yüksek farklılaşma maliyeti oluşturur.

## 5. Pazar kanıtı

### Doğrulanmış

- Oilfield Calendar dar bir kullanıcı grubunda yaklaşık 1.200 App Store değerlendirmesine ve yüksek puana ulaşmıştır.
- Kullanıcılar sabit 7/7 ve benzeri düzenlerde ürünü faydalı bulurken düzensiz/swing shift ihtiyacını dile getirmektedir.
- Düşük puanlı başka bir hitch takvimi için aylık elle giriş, otomatik doldurmama, kişisel etkinlik ekleyememe ve ödeme duvarı gibi şikâyetler vardır.
- Supershift genel vardiya takvimi olarak güçlüdür; ancak ürün geniş kullanıcı kitlesine ve özellik setine hitap eder.
- CloudKit `CKShare`, bir kayıt hiyerarşisini başka aktif iCloud hesaplarıyla read-only veya write izinli paylaşmayı destekler.

### Ürün hipotezi

Uzun rotasyonla çalışan kişi, döngüyü kolay kuran, istisnaları doğru yöneten, yıllık görünüm ve eşe read-only canlı paylaşım sunan uygulama için tek seferlik yaklaşık 4 dolar öder.

### Tahmini skorlar

- Talep: **8/10**
- Rekabet yoğunluğu: **4/10**
- Gelir potansiyeli: **6/10**
- Öne çıkma şansı: **8/10**
- Bağımsız geliştiriciye uygunluk: **9/10**

## 6. Ürün ilkeleri

1. **Takvim tek girişten üretilir.** Kullanıcı ay ay vardiya yazmaz.
2. **Döngü motoru saf ve deterministiktir.** Aynı girdi her cihazda aynı günü üretir.
3. **İstisna döngüyü bozmaz.** Tek gün değişikliği gelecekteki tüm rotasyonu kaydırmaz.
4. **Aile üyesi ücretsiz görebilir.** Viewer için ödeme duvarı paylaşım değerini öldürmez.
5. **Yerel ve çevrimdışı çalışır.** iCloud kapalı olsa bile kişisel takvim hesaplanır.
6. **Genel takvim olmaya çalışmaz.** Toplantı, yapılacak iş, sohbet veya aile görevi yoktur.
7. **Günlük bilgi bir bakışta anlaşılır.** Work Day / Work Night / Off / Travel renk ve simgeyle ayrılır.

## 7. MVP kapsamı

### Dahil

- Hazır rotasyon şablonları
- Sıfırdan özel döngü oluşturma
- Başlangıç/referans tarihi
- Döngü segmentleri ve gün sayıları
- Work Day, Work Night, Off, Travel durumları
- İsteğe bağlı vardiya başlangıç/bitiş saati
- Gece yarısını geçen vardiyalar
- Aylık görünüm
- Yıllık kompakt görünüm
- “Bugün / sıradaki değişim / sonraki evde gün” özeti
- Tek gün veya tarih aralığı istisnası
- İstisnaya kısa not
- Tatil günlerini cihaz takviminden read-only overlay olarak gösterme
- PDF dışa aktarma
- ICS dışa aktarma
- CloudKit ile read-only aile paylaşımı
- Paylaşılan takvim için viewer modu
- Çevrimdışı cache
- StoreKit 2 ile tek seferlik Pro
- İngilizce arayüz; tüm metinler String Catalog ile yerelleştirmeye hazır

### MVP dışında

- Ev işi/görev paylaşımı
- Mesajlaşma
- Harçlık, puan veya ödül
- İşveren vardiya yönetimi
- Çalışan ekibi ve yönetici paneli
- Puantaj ve ücret hesaplama
- Fazla mesai/maaş/vergi hesabı
- Konum takibi
- Android/web
- Birden fazla çalışanın vardiyasını tek aile takviminde birleştirme
- Aile üyesinin takvimi düzenlemesi
- Google Calendar veya Outlook ile iki yönlü senkronizasyon
- Otomatik işveren sistemi entegrasyonu
- Bildirimli vardiya değişim isteği

## 8. Vardiya durumları

MVP’de yalnızca dört temel durum vardır:

| Durum | Anlam | Varsayılan görsel |
|---|---|---|
| Work Day | Gündüz/normal çalışma | Güneş simgesi, mavi |
| Work Night | Gece vardiyası | Ay simgesi, mor |
| Off | Çalışmıyor/evde | Ev simgesi, yeşil |
| Travel | İşe gidiş-dönüş/geçiş günü | Uçak/araç simgesi, turuncu |

Kullanıcı renkleri değiştirebilir; durum adları MVP’de değiştirilemez. Takvimin her yerde aynı anlama gelmesi için keyfi sınıf ekleme sonraya bırakılır.

Renk tek ayırt edici değildir; simge ve kısa metin birlikte gösterilir.

## 9. Hazır rotasyon şablonları

İlk sürüm en az şunları sunar:

1. 7 Work / 7 Off
2. 14 Work / 14 Off
3. 21 Work / 21 Off
4. 28 Work / 14 Off
5. 2 Day / 2 Night / 4 Off
6. 4 Day / 4 Off / 4 Night / 4 Off
7. 2-2-3 / Panama benzeri şablon
8. Custom Rotation

Şablonlar yalnızca başlangıç noktasıdır. Kullanıcı segment sırasını ve gün sayısını değiştirebilir.

Örnek özel döngü:

```text
14 gün Work Day
1 gün Travel
13 gün Off
1 gün Travel
14 gün Work Night
14 gün Off
→ tekrar
```

## 10. İlk kurulum akışı

1. “Build your rotation” ekranı açılır.
2. Kullanıcı hazır şablon veya Custom seçer.
3. “Bu döngünün ilk günü hangi tarih?” sorusu cevaplanır.
4. Segmentler kontrol edilir:
   - Durum
   - Gün sayısı
   - İsteğe bağlı başlangıç/bitiş saati
5. Home time zone seçilir; cihaz zaman dilimi varsayılandır.
6. Renk önizlemesiyle sonraki 60 gün gösterilir.
7. Kullanıcı “Looks right” ile kaydeder.
8. Takvim açılır.

Kullanıcı Pro satın almadan önce 60 günlük gerçek önizlemeyi görebilir. Böylece ödeme öncesi ürünün döngüyü doğru hesapladığını doğrular.

## 11. Ana ekran ve navigasyon

Alt menü:

1. **Calendar**
2. **Year**
3. **Share**
4. **Settings**

### 11.1 Calendar

Üst özet:

```text
Today · Work Night
6:00 PM – 6:00 AM
Next Off block starts Friday · 3 days
```

Ay görünümü:

- Her gün durum rengi/simgesi
- İstisna işareti
- Sistem tatili küçük overlay
- Bugün çerçevesi
- Bir güne dokununca ayrıntı sheet’i

Gün ayrıntısı:

- Hesaplanan durum
- Saatler
- Döngü segmenti
- İstisna varsa önceki hesaplanan değer
- Not
- “Add/Edit Exception”

### 11.2 Year

- 12 aylık kompakt grid
- Her gün küçük renkli nokta/hücre
- Work / Night / Off / Travel legend
- Bir aya dokununca Calendar sekmesinde o aya git
- Yıl değiştirici

Yıllık görünümün amacı tatil, düğün ve aile planlarında “evde mi?” sorusunu hızlı cevaplamaktır; detaylı etkinlik listesi değildir.

### 11.3 Share

- “Share Live with Family”
- Mevcut katılımcılar
- Katılımcı kaldırma
- “Export PDF”
- “Export Calendar (.ics)”
- Canlı paylaşımın iCloud ve uygulama gerektirdiği açıklaması
- ICS/PDF’nin statik olduğu ve sonraki değişiklikleri otomatik almadığı uyarısı

### 11.4 Viewer modu

Paylaşımı kabul eden aile üyesi:

- Bugün özeti
- Ay görünümü
- Yıllık görünüm
- Son senkronizasyon zamanı
- Read-only etiket

Viewer rotasyonu veya istisnayı düzenleyemez. Düzenleme düğmeleri gösterilmez.

## 12. Döngü veri modeli

### `Schedule`

```text
- id: UUID
- ownerCloudKitUserRecordID: String?
- title: String
- homeTimeZoneIdentifier: String
- anchorLocalDate: LocalDate
- createdAt: Instant
- updatedAt: Instant
- version: Int
- isArchived: Bool
```

### `RotationSegment`

```text
- id: UUID
- scheduleID: UUID
- order: Int
- status: workDay | workNight | off | travel
- durationDays: Int (1...180)
- startLocalTime: LocalTime?
- endLocalTime: LocalTime?
- endsNextDay: Bool
- colorToken: String
```

### `ScheduleOverride`

```text
- id: UUID
- scheduleID: UUID
- startLocalDate: LocalDate
- endLocalDate: LocalDate
- replacementStatus: workDay | workNight | off | travel
- startLocalTime: LocalTime?
- endLocalTime: LocalTime?
- endsNextDay: Bool
- note: String? (max 120 characters)
- createdAt: Instant
- updatedAt: Instant
```

### Önemli mimari kararı

Gelecekteki binlerce vardiya occurrence olarak veritabanına yazılmaz. Yalnızca kural, segmentler ve overrides saklanır. Takvim günleri ihtiyaç duyulan tarih aralığı için hesaplanır ve kısa süreli cache’lenir.

Bu yaklaşım:

- Veri miktarını küçültür
- Kural değişikliklerini kolaylaştırır
- CloudKit paylaşımını sadeleştirir
- Aynı girdinin her cihazda yeniden üretilebilmesini sağlar

## 13. Döngü hesaplama algoritması

Tanımlar:

- `cycleLength = segment.durationDays toplamı`
- `offset = targetLocalDate - anchorLocalDate` gün farkı
- `cycleIndex = floorMod(offset, cycleLength)`

`floorMod` negatif tarihlerde de pozitif sonuç vermelidir. Segmentler sırayla taranır ve `cycleIndex` hangi aralığa düşüyorsa günün hesaplanan durumu odur.

Ardından:

1. Hedef tarih için override aranır.
2. Override varsa hesaplanan durum değiştirilir.
3. Cihaz takvimi tatilleri yalnızca overlay olarak eklenir; vardiya durumunu değiştirmez.
4. Sonuç UI modeline dönüştürülür.

Örnek:

```text
Anchor: 2026-08-01
Segments: 14 Work Day + 14 Off
Cycle length: 28
Target: 2026-09-03
Offset: 33
floorMod(33, 28) = 5
Result: Work Day
```

## 14. Tarih, saat ve zaman dilimi kuralları

- Rotasyon gün temellidir ve `LocalDate` olarak saklanır; gece 00:00 UTC’ye çevrilerek saklanmaz.
- Schedule için tek bir `homeTimeZoneIdentifier` vardır.
- Kullanıcı seyahat edip cihaz saat dilimi değişse bile schedule günleri home timezone’a göre değişmez.
- Kullanıcı home timezone’u değiştirirse önizleme gösterilir ve açık onay istenir.
- Vardiya başlangıç/bitiş saatleri o günün home timezone’unda yorumlanır.
- `endsNextDay = true` ise bitiş ertesi yerel gündür.
- DST ileri/geri geçişinde duvar saati korunur; gerçek saat süresi 7/9/11/13 olabilir. Ürün ücret/mesai hesaplamadığı için süre ücreti çıkarmaz.
- All-day rotasyonlarda saat girişi zorunlu değildir.

## 15. İstisna davranışı

İstisna, yalnızca seçilen tarih veya aralığın görünen durumunu değiştirir; ana döngünün fazını kaydırmaz.

Örnek:

- Normalde 10 Eylül Work Night
- Kullanıcı izin nedeniyle 10 Eylül’ü Off yapar
- 11 Eylül, döngüde olması gereken sonraki Work Night olarak kalır

MVP’de “bu değişiklikten itibaren bütün rotasyonu kaydır” seçeneği yoktur. Gerçek rotasyon başlangıcı değiştiyse kullanıcı schedule anchor tarihini veya segmentleri düzenler ve önizleme üzerinden onaylar.

## 16. Canlı aile paylaşımı

### Teknik karar

Harici hesap/backend yerine Apple CloudKit ve `CKShare` kullanılır.

```text
Owner iPhone
Local schedule + CloudKit private custom zone
                  ↓ CKShare read-only URL
Family member accepts
                  ↓
CloudKit shared database + local cache
```

### CloudKit kayıt hiyerarşisi

```text
Schedule (root)
├── RotationSegment records
└── ScheduleOverride records
```

Root ve çocuklar özel custom record zone’da tutulur. `CKShare` bu hiyerarşiyi read-only participant izinleriyle paylaşır.

Gerekli yapılandırma:

- iCloud + CloudKit capability
- Push Notifications
- Background remote notifications
- `CKSharingSupported = true`
- Private ve shared database subscription

### Paylaşım kuralları

- Owner düzenler ve paylaşımı yönetir.
- Participant read-only olur.
- Participant’ın aktif iCloud hesabı ve uygulaması olmalıdır.
- Paylaşım linki Messages/Mail/Share Sheet ile gönderilir.
- Owner katılımcıyı kaldırdığında erişim kesilir.
- CloudKit yoksa local schedule çalışır; canlı paylaşım devre dışı olur.
- Uygulama iCloud hesabı yoksa bunu açıkça gösterir ve PDF/ICS alternatifi sunar.

### Senkronizasyon

- Uygulama açılışında değişiklik token’larıyla fetch
- CloudKit subscription ile remote change bildirimi
- Değişiklik geldiğinde shared zone incremental fetch
- Son başarılı sync zamanı viewer ekranında görünür
- Çevrimdışıyken son başarılı cache gösterilir ve “Updated … ago” etiketi bulunur

Owner aynı anda iki cihazda kuralı değiştirirse CloudKit server record change çözümü gerekir. MVP’de son yazan körlemesine kazanmaz; sunucu ve istemci sürümü karşılaştırılır, kullanıcıya “Schedule changed on another device” bildirimiyle en son sunucu verisini veya kendi düzenlemesini seçme imkânı verilir.

## 17. Yerel saklama

- SwiftData yerel cache ve çevrimdışı kaynak olarak kullanılır.
- CloudKit kayıtlarıyla yerel modeller arasında açık mapping katmanı bulunur.
- CloudKit SwiftData’ya doğrudan ve görünmez biçimde bağlanmaz; shared database davranışı test edilebilir bir repository katmanında yönetilir.

Önerilen katmanlar:

```text
Presentation (SwiftUI)
Application (use cases)
Domain (ScheduleEngine, models)
Data
  ├── LocalScheduleRepository (SwiftData)
  ├── CloudScheduleRepository (CloudKit / CKSyncEngine)
  └── ExportService (ICS/PDF)
```

`ScheduleEngine` Foundation dışındaki UI/CloudKit bağımlılıklarını bilmez ve kapsamlı birim testine sahiptir.

## 18. PDF dışa aktarma

İki seçenek:

- Seçilen ay
- Seçilen yıl

PDF içeriği:

- Schedule adı
- Legend
- Ay/yıl grid’i
- Work Day / Work Night / Off / Travel
- İstisna işareti ve alt not listesi
- Oluşturulma zamanı

PDF’de özel aile notları varsa kullanıcı paylaşmadan önce önizleme görür. Varsayılan olarak not metni PDF’ye eklenir; export sheet’inde “Include notes” kapatılabilir.

## 19. ICS dışa aktarma

- Varsayılan aralık: bugünden 12 ay önce + 24 ay sonrası
- Kullanıcı 3 / 12 / 24 / 36 ay seçebilir
- Saat tanımlanmamışsa all-day event
- Saat tanımlıysa timed event
- UID deterministik: `scheduleID + localDate + status`
- Summary örnekleri: `Work Day`, `Work Night`, `Off`, `Travel`
- İstisna notu description alanına isteğe bağlı eklenir
- Home timezone, VTIMEZONE veya standart TZID ile yazılır

ICS, paylaşıldığı anda oluşturulan statik dosyadır. Rotasyon değişince alıcının eski ICS etkinlikleri otomatik güncellenmez. Canlı güncel görünüm için uygulama içi CloudKit paylaşımı kullanılır.

## 20. Sistem takvimi overlay’i

Kullanıcı EventKit izni verirse seçtiği bir veya daha fazla yerel takvimden yalnızca etkinlik başlığı ve tarih okunur. Bu etkinlikler ShiftLoop verisine kopyalanmaz ve CloudKit ile aileye paylaşılmaz.

Varsayılan:

- Overlay kapalı
- İzin yalnızca kullanıcı özelliği etkinleştirince istenir
- Uygulama sistem takvimine yazmaz

Bu özellik geliştirme takvimini riske atarsa MVP’den çıkarılabilecek ilk kapsamdır; döngü motoru ve aile paylaşımı önceliklidir.

## 21. Teknik yığın

- Swift 6
- SwiftUI
- Minimum iOS 17
- SwiftData: yerel cache
- CloudKit + CKShare + CKSyncEngine
- EventKit: read-only overlay
- PDFKit/UIGraphicsPDFRenderer
- Foundation Calendar/DateComponents
- StoreKit 2
- XCTest veya Swift Testing

Harici backend, Firebase, Supabase, Cloudflare veya kullanıcı hesabı yoktur.

## 22. Satın alma modeli

Uygulama ücretsiz indirilir; böylece aile viewer’ı ödeme yapmadan paylaşımı açabilir.

### Free Creator

- Bir schedule oluşturma
- 60 günlük önizleme
- Ay görünümü
- Şablonları deneme
- Alınan aile paylaşımını sınırsız read-only görüntüleme

### Pro Creator — önerilen lansman fiyatı: **$3.99 tek seferlik**

- Sınırsız tarih aralığı ve yıllık görünüm
- İstisnalar
- Canlı aile paylaşımı
- PDF/ICS export
- Sistem takvimi overlay’i

Haftalık/aylık/yıllık abonelik yoktur. Satın alma StoreKit 2 non-consumable üründür ve App Store Connect’te mümkünse Family Sharing açık yapılandırılır. Ancak invited viewer’ın paylaşımı görmesi için Pro satın alması gerekmez.

## 23. Gizlilik ve güvenlik

### Tutulan veri

- Yerel schedule/segment/override
- Kullanıcı etkinleştirirse CloudKit private/shared kayıtları
- StoreKit entitlement
- Uygulama ayarları

### Toplanmayan veri

- E-posta/telefon/özel hesap
- Konum
- İşveren bilgisi
- Maaş/mesai
- Kişi listesi
- Reklam kimliği

CloudKit verisi kullanıcının iCloud alanındadır. Gizlilik politikasında Apple CloudKit paylaşımı ve paylaşılan schedule’ın davet edilen katılımcılarca görüleceği açıkça belirtilir.

Özel notlar maksimum 120 karakterdir ve aile paylaşımına dahil olur. UI, kullanıcıyı hassas işveren/tesis/güvenlik bilgisi yazmaması konusunda uyarır.

## 24. Erişilebilirlik ve tasarım

- Dynamic Type
- VoiceOver için gün hücresi: “September 10, Work Night, 6 PM to 6 AM, exception”
- Renk körlüğü için simge + metin
- Yıllık görünümde yakınlaştırma veya ay bazlı erişilebilir alternatif
- En az 44x44 pt dokunma alanı
- Açık/koyu sistem teması

Tasarım işlevsel ve sakin olmalıdır; kurumsal workforce yazılımı gibi görünmemelidir.

## 25. Kabul kriterleri

### Döngü motoru

- 7/7, 14/14, 21/21, 28/14, 2-2-3 ve day/night şablonları 10 yıllık aralıkta doğru sonuç verir.
- Anchor tarihinden önceki günler doğru `floorMod` ile hesaplanır.
- Leap day ve yıl geçişi doğru çalışır.
- DST, all-day durumlarını bir gün kaydırmaz.
- Gece yarısını geçen vardiya doğru iki tarih/saatle export edilir.
- Override yalnızca hedef tarihi değiştirir, cycle phase’i kaydırmaz.

### Paylaşım

- Owner farklı iCloud hesabına read-only link gönderebilir.
- Participant linki kabul edip schedule’ı açabilir.
- Owner değişikliği normal ağda participant’a senkronize olur.
- Participant düzenleme yapamaz.
- Owner katılımcıyı kaldırınca yeni veriye erişim kesilir.
- iCloud’suz kullanıcı local schedule ve export kullanabilir.
- Offline viewer’da son sync zamanı görünür.

### Export

- PDF ay/yıl düzeni kesilmeden açılır ve paylaşılır.
- ICS Apple Calendar’a import edilir.
- UID’ler aynı export tekrarında kararlıdır.
- Timezone ve overnight shift fixture testleri geçer.

### Satın alma

- Ücretsiz 60 gün sınırı uygulanır.
- Pro satın alma/restore çalışır.
- Viewer alınan paylaşımı ödeme duvarı olmadan görür.

## 26. Otomatik test listesi

### ScheduleEngine

- Pozitif/negatif offset
- Bir segmentli döngü
- Çok segmentli day/night döngüsü
- Cycle boundary
- Leap year
- DST başlangıç/bitiş
- Anchor düzenleme
- Tek gün ve aralık override
- Çakışan override önleme

### CloudKit

- Record mapping
- Version/conflict handling
- Share acceptance state
- Participant read-only UI
- Offline cache

CloudKit entegrasyonu gerçek iki iCloud test hesabı ve iki fiziksel cihazla ayrıca manuel doğrulanmalıdır; simulator testi tek başına yeterli değildir.

## 27. 3–4 haftalık geliştirme planı

### Hafta 1 — Domain ve yerel ürün

- Schedule/segment/override modelleri
- Saf döngü motoru ve testler
- Şablonlar
- Kurulum sihirbazı
- Ay görünümü

### Hafta 2 — Görünümler ve export

- Bugün özeti
- Yıllık görünüm
- İstisna akışı
- PDF
- ICS
- StoreKit demo paywall

### Hafta 3 — CloudKit aile paylaşımı

- Custom zone ve record mapping
- CKShare oluşturma/kabul
- Read-only viewer
- Local cache ve incremental sync
- Conflict/hesap yok/offline durumları

### Hafta 4 — Sonlandırma

- StoreKit üretim akışı
- EventKit overlay, zaman kalırsa
- Erişilebilirlik
- Gerçek iki cihazlı TestFlight
- App Store açıklama/ekran görüntüsü
- Hata düzeltme ve yayın

CloudKit paylaşımı beklenenden uzun sürerse EventKit overlay çıkarılır; aile paylaşımı çıkarılmaz.

## 28. Doğrulama planı

İlk TestFlight grubu:

- 5 oilfield/offshore/hitch çalışanı
- 5 sağlık/güvenlik/fabrika çalışanı
- En az 5 eş/partner viewer

İki haftalık sorular:

- Döngüyü ilk seferde doğru kurabildi mi?
- Bir sonraki evde gününü kaç saniyede buldu?
- Kaç istisna ekledi?
- Eşi canlı paylaşımı kabul edebildi mi?
- $3.99 ödemeye hazır mı?

Devam sinyalleri:

- Katılımcıların %80’i destek almadan schedule kurabiliyor
- İlk doğru önizlemeye medyan süre üç dakikanın altında
- Viewer davetlerinin en az %60’ı kabul ediliyor
- 10 creator’ın en az dördü $3.99 ödemeye hazır
- Hesaplanan gün hatası bildiren kullanıcı oranı %2’nin altında; her hata fixture’a dönüştürülüyor

## 29. Yayın sonrası yol haritası

1. Ana ekran/Lock Screen widget
2. Apple Watch glance
3. Birden fazla schedule
4. Özel durum adları
5. “Bu tarihten itibaren yeni faz” rotasyon düzeltmesi
6. Genel tatil setleri
7. Salt okunur web linki için düşük maliyetli backend fizibilitesi

Ekip planlama, bordro ve görev yönetimi ürünün mikro uygulama sınırını aşar ve yol haritasına alınmaz.

## 30. Geliştirici için kesin kararlar

- Bu bir ev işi/görev uygulaması değildir.
- Ana kullanıcı uzun veya değişken rotasyonla çalışan kişidir.
- Rotasyon occurrence’ları saklanmaz; kuraldan hesaplanır.
- Ana döngü tek günlük istisna nedeniyle kaymaz.
- Harici backend veya özel kullanıcı hesabı yoktur.
- Canlı paylaşım CloudKit CKShare ve read-only participant ile yapılır.
- Viewer ücretsizdir.
- PDF/ICS statiktir; canlı senkron değildir.
- Home timezone schedule’a aittir ve seyahatle otomatik değişmez.
- Ücret/mesai/maaş hesabı yoktur.
- Minimum iOS 17’dir.
- Pro $3.99 tek seferliktir.
- CloudKit gecikirse EventKit overlay ertelenir, temel paylaşım ertelenmez.

## 31. Kaynaklar

- [Oilfield Calendar App Store kaydı](https://apps.apple.com/us/app/oilfield-calendar/id862869041)
- [Oilfield Calendar for Hitch App Store kaydı](https://apps.apple.com/us/app/oilfield-calendar-for-hitch/id6474070005)
- [Supershift Shift Work Calendar](https://apps.apple.com/us/app/supershift-shift-work-calendar/id1104165041)
- [Apple CKShare](https://developer.apple.com/documentation/cloudkit/ckshare)
- [Apple Shared Records](https://developer.apple.com/documentation/cloudkit/shared-records)
- [Apple CloudKit paylaşım örneği](https://developer.apple.com/documentation/cloudkit/sharing-cloudkit-data-with-other-icloud-users)
- [Apple CKSyncEngine](https://developer.apple.com/documentation/cloudkit/cksyncengine)
- [StoreKit 2](https://developer.apple.com/storekit/)
- [EventKit](https://developer.apple.com/documentation/eventkit)

