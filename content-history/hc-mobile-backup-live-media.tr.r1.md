---
{
  "articleId": "hc-mobile-backup-live-media",
  "locale": "tr",
  "revision": 1,
  "title": "Live Photo ve hareketli fotoğrafları yedekleyin",
  "summary": "Live Photo ve hareketli fotoğrafları yedekleyin. Çiftin bulunamamasıyla eş dosyanın yükleme hatasını ayırın. Çalışma başına 25 eski öğe denetimi sınırını öğrenin.",
  "category": "files",
  "articleSlug": "mobile-backup-live-media",
  "status": "published",
  "lastReviewed": "2026-10-23",
  "verification": "2026-10-14 tarihinde apps/mobile/src/backup/livePhoto.ts, apps/mobile/src/backup/motionPhoto.ts, apps/mobile/src/backup/orchestrator.ts, apps/mobile/src/backup/ledger.ts ve apps/mobile/src/backup/transport/backgroundTransport.ts üzerinden yerel kaynak incelemesi yapıldı. Üretim davranışı denenmedi. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-mobile-backup-setup",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "mobil yedekleme hareketli medya",
    "mobil yedekleme denetimleri",
    "dosya.dev yardımı",
    "dosya aktarımı"
  ],
  "sourceRevision": 6,
  "sourceHash": "39c70667f3816e475c61d31507e9e83800b1d6a52fa72a1aebdcb943fdf60789"
}
---
dosya.dev desteklenen eşlenmiş medyayı mobil yedeklemede otomatik bulur. Live Photo veya hareketli fotoğraf için ayrı bir ayar yoktur. Normal Fotoğraflar yedeklemesini açık tutun. Hiç bulunmamış çiftle, bulunup yüklemesi başarısız olmuş eşi ayırın.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-live-media-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-live-media-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-live-media-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-live-media-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-live-media-workflow-map-2026-10-14.webp" alt="Hareketli medya yedekleme: çift için ayrı bir ayar yoktur; Fotoğrafları açık tutun. Hareket eşini otomatik buldurun. Sabit görseli ve eşini doğrulayıp kurtarmayı eş satırın durumuna göre seçin." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fotoğrafları açık tutun; çift için ayrı bir ayar yoktur. dosya.dev hareket eşini otomatik bulur. Sabit görseli ve eşini doğrulayıp kurtarmayı eş satırın durumuna göre seçin. <a class="workflow-map-full" href="/screenshots/mobile-backup-live-media-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-live-media-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-live-media-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Eşleme nasıl çalışır?**

iOS’ta yerel medya yardımcısı, eş videoyu almak için Fotoğraflar öğe kimliğini kullanır. Android’de dosya.dev, desteklenen XMP konum veya kapsayıcı öğe üstverisi için hareketli fotoğrafın ilk 256 KiB bölümünü okur, ardından hareketli video bölümünü kopyalar. Eşleşen video bulunmazsa, biçim desteklenmiyorsa veya çıkarma başarısız olursa sabit görsel işlem görmeye devam eder ve eşleşme denetlenmiş olarak işaretlenir; yeniden denenecek bir `#video` kayıt satırı oluşturulmaz. Geçici arka plan hazırlama kapasitesi sınırına ulaşılması veya cihazda yeterli alan bulunmaması ise sonuçsuz durumlar sayılır. Bu durumda sabit görsel sonraki denetimde yeniden incelenebilir.

## Adımlar

1. **Yedekleme ayarları** içinde Fotoğrafları açıp cihaz klasörlerini ve hedefi seçin. Sisteme asıl medyaya erişim izni verin. Yükleme ve hedef klasör izinleri açık kalsın.
2. Desteklenen tek Live Photo veya hareketli fotoğrafla yedekleme başlatın. Ayrı eşlenmiş medya seçeneği görünmemelidir.
3. Buluttaki **Dosyalar** bölümünde sabit görseli arayın. Bulma ve hazırlama başarılıysa aynı klasörde eş hareket dosyası da olur. Temel adları aynıdır. iOS’ta uygulama içi aktarım `.MOV` uzantılı ad oluşturur. Yerel iOS arka plan hazırlığı dışa aktarılan eş adını korur. Android `.MP4` oluşturur.
4. Eş varsa ikisini de açın. Bulunup hazırlanan hareket parçası, sabit öğe kimliği ve `#video` ekiyle kendi kayıt satırını alır. Yalnızca o satır bağımsız tekilleştirilebilir, yükleme hatası verebilir ve yeniden denenebilir.
5. Eski sabit görseller eşleri denetlenmeden yüklendiyse yeniden yedekleyin. Her çalışma, önceden yüklenmiş eşlenmemiş en fazla 25 sabit görseli denetler. Diğer adaylar sonraki çalışmaları bekler.


**Sayılar ve kurtarma**

Ekrandaki yedeklenmiş arşiv kapsamı kaynak medya öğesini sayar; eşi ikinci arşiv öğesi saymaz. Hazırlık başarılı olunca eş, kendi `#video` kayıt satırını alır. Ancak sonraki hatalar hep aynı durumla sonuçlanmaz:

- Yerel arka plan işi veya kayıt hatası genelde satırı `pending` durumuna döndürüp deneme sayısını artırır. Beş denemeden azsa arka plan planlayıcısı yeniden deneyebilir. Beklerken **Başarısız öğeler** içinde görünmez.
- Uygulama içi yükleme hatası satırı `error` olarak kaydeder ve deneme sayısını bir artırır. Beşten azsa sonraki uygulama içi tarama yeniden deneyebilir. Satır **Başarısız öğeler** içinde de görünebilir.
- Doğrudan yükleme başlatma reddi hemen `error` olarak kaydeder. Nedeni düzeltip toplu **Tümünü yeniden dene: N** seçeneğini kullanın. Satır başına yeniden deneme yoktur.

Mevcut `#video` satırı sabit görselinden bağımsız planlanır. Yerel yeniden hazırlama sırasında okunamazsa beklemede kalır ve deneme sayısı artar. Hazırlama kapasitesi veya cihaz alanı sınırına ulaşılması denetimi sonuçsuz bırakır; bu deneme sayılmaz.

Satır oluşmadan bulma veya çıkarma eş döndürmezse sabit görsel, çifti denetlenmiş olarak işaretlenir. Sıfırlanacak başarısız öğe oluşmaz. Hedefte yalnızca sabit görsel olur. Beklenen iki dosya da doğru açılmadan cihazdaki asıl dosyayı silmeyin. Sabit görsel ve hareket eşi ayrı bulut dosyalarıdır. Birini silmek veya taşımak diğerini otomatik değiştirmez.

## Beklenen sonuç

Bulunup başarıyla yüklenen çift, okunabilir sabit görsel ve MOV/MP4 eş üretir. Eş satırı oluşmadan reddedilen çiftte yalnızca sabit görsel kalır; yeniden deneme satırı yoktur. `#video` satırı varsa yerel arka plan hatası satırı `pending` durumunda, yeniden denenebilir bırakabilir. Uygulama içi hata veya doğrudan başlatma reddi satırı `error` durumunda bırakabilir.

## İlgili rehberler

- [Mobil yedeklemeyi kurma](/files/mobile-photo-backup)
- [Yedekleme ayarlarını değiştirme](/files/mobile-backup-settings)
