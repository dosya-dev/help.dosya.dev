---
{
  "articleId": "hc-mobile-file-open-in-app",
  "locale": "tr",
  "revision": 1,
  "title": "dosya.dev dosyasını başka mobil uygulamada açın",
  "summary": "İndirilebilir dosya.dev dosyasını Paylaş ile başka mobil uygulamaya verin. Yerel önbellek adımını, kilit/ağ koşullarını ve uygulama desteği sınırlarını öğrenin.",
  "category": "files",
  "articleSlug": "mobile-file-open-in-app",
  "status": "published",
  "lastReviewed": "2026-10-23",
  "verification": "2026-10-14 tarihinde apps/mobile/app/(tabs)/(files)/file/[id].tsx, apps/mobile/src/files/download.ts, apps/mobile/src/files/byteStore.ts, apps/mobile/src/files/lock.ts, apps/mobile/src/viewer/ViewerMoreSheet.tsx üzerinden yerel kaynak incelemesi yapıldı. Üretim davranışı denenmedi. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "mobil dosyayı uygulamada aç",
    "mobil dosya işlemi ayrıntıları",
    "dosya.dev yardımı",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "f62bbb16aba40b9f4599ecb710b218e346463746370bacda22806e8d3933eb75"
}
---
dosya.dev, bulut dosyasını başka uygulamada açmak için sistem paylaşım panelini kullanır. Görüntüleyicide tam yol **Diğer işlemler** → **Paylaş…** şeklindedir. Ayrı **Open in** düğmesi yoktur.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-file-open-in-app-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-open-in-app-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-open-in-app-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-file-open-in-app-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-file-open-in-app-help-workflow-2026-10-14.webp" alt="Görüntüleyici, Diğer işlemler/Paylaş, önbelleğe indirme, sistem seçicisi ve seçili uygulamada doğrulamayla başka uygulamada açma akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dosyayı doğrulayıp **Diğer işlemler** ve **Paylaş…** seçeneklerini seçin. Yerel kopyayı bekleyin. Sistemde uyumlu uygulama seçip aktarımı doğrulayın. <a class="workflow-map-full" href="/screenshots/mobile-file-open-in-app-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-open-in-app-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-open-in-app-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Önce dosya baytları dosya.dev önbelleğine indirilir. Kısıtsız güncel sürüm zaten önbellekteyse tekrar indirmek yerine kullanılır.

## Adımlar

1. Dosyayı açıp adı, türü, boyutu, önizlemeyi ve çalışma alanını doğrulayın.
2. Tam kilitliyse baytları aktarmadan önce parolasını girin.
3. **Diğer işlemler**, ardından **Paylaş…** seçeneğini seçin. İndirme izinli değilse bu işlem yoktur.
4. Dosya alınırken dosya.dev’i erişilebilir tutun. Büyük bir öğenin indirilmesi, sistem seçicisi açılmadan önce zaman alabilir.
5. iOS/Android panelinde türü destekleyen güvenilir uygulama seçin.
6. Alıcı uygulamada düzenlemeden, göndermeden veya kaynak kopyayı silmeden adı/içeriği doğrulayın.

### Erişim davranışı

`view_only` dosyası önizlenebilir; ancak indirilebilir kopya oluşturacağı için **Paylaş…** kullanılamaz. `full_lock`, başarılı kilit açma belirteci oluşana kadar bayt gerektiren işlemleri gizler. Sunucu indirmeyi reddeder veya ağ hata verirse dönen hata veya **Bu dosya paylaşılamadı.** görünür.

Alıcı uygulama yerel bir kopya alır; çalışma alanına sürekli erişim kazanmaz. Oradaki değişiklikler, uygulama sonradan yerine yenisini dışa aktarmaz veya yüklemezse bulut dosyasını güncellemez.

### Önbellek ve gizlilik

Kısıtsız dosyalar sınırlı bayt önbelleğinde tekrar kullanım için kalabilir. Salt görüntüleme/kilitli baytlar geçici alandadır; oturumlar arasında temizlenir. Yeniden elde edilebilir içeriği **Ayarlar** → **Depolama alanı** ile bulut dosyasını silmeden temizleyebilirsiniz.

Görünen hedefleri sistem seçicisi belirler. İstenen uygulama yoksa kurulu ve uzantı/MIME türüyle uyumlu olduğunu doğrulayın. dosya.dev uyumsuz hedefi kaydolmaya zorlayamaz.

## Beklenen sonuç

Seçilen uyumlu uygulama, amaçlanan dosyanın tamamını sistem paylaşımıyla alır. Asıl dosya dosya.dev’de kalır. Verilen kopya bağımsızdır. Kısıtlı dosyalar **Paylaş…** göstermez.

## İlgili rehberler

- [Mobilde dosyalara göz atma](/files/mobile-browse-files)
- [Mobilde dosya indirme](/files/mobile-download-file)
