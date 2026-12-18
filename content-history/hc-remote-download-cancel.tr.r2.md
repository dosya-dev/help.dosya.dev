---
{
  "articleId": "hc-remote-download-cancel",
  "locale": "tr",
  "revision": 2,
  "title": "Etkin uzaktan indirmeyi iptal edin",
  "summary": "Queued durumundaki veya aktarılan uzaktan indirmeyi iptal edin. Tamamlanma yarışını anlayın, bitmiş dosyayı silmeden son durum satırını kaldırın.",
  "category": "integrations",
  "articleSlug": "remote-download-cancel",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "“Etkin uzaktan indirmeyi iptal edin” için yayımlanan uygulama 2026-10-14 tarihinde yerel olarak incelendi: `apps/web/src/pages/integrations/remote-download.tsx`, `apps/api/src/pages/api/remote-downloads/[id].ts`, `apps/api/src/lib/remote-download/durable-object.ts`. Üretim yüzeyi hâlâ `apps/web/src/router.tsx` ve ilgili API işleyicileri üzerinden yönlenir. Yayımlanmamış davranış anlatılmaz. 2026-12-18 tarihinde apps/api/src/lib/remote-download/daily-cap.ts içindeki plana bağlı uzaktan indirme sınırları için güncellendi.",
  "related": [
    "hc-remote-download",
    "hc-storage-usage"
  ],
  "keywords": [
    "uzaktan indirme iptali",
    "Uzaktan indirme işlemleri",
    "dosya.dev yardım",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 6,
  "sourceHash": "a6f2ad1329ac6b395892df84e79f0103405fc73b8281c1cd244a2abbc643691b"
}
---
Yayımlanan Uzaktan indirme tablosunda X denetiminin iki anlamı vardır: etkin satır **İndirmeyi iptal et**, tamamlanan, hatalı veya iptal edilen satır **Listeden kaldır** kullanır. Onay penceresi yoktur.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remote-download-cancel-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-cancel-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-cancel-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remote-download-cancel-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remote-download-cancel-help-workflow-2026-10-14.webp" alt="İptal akışı: etkin satırı ad/zamanla eşleştirip alanı doğrulayın. İndirmeyi iptal et ipucuyla X seçin, bir kez tıklayın. İptal edildi ise hedefte kısmi dosya kaydı olmadığını doğrulayın. Tamamlandı ise dosyayı ayrı tutun/silin, kaldırma yalnızca geçmişi gizler." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Harita etkin uzaktan indirmeyi iptal etmeyi izler: “Etkin satırı ad/zamanla eşleştirip alanı doğrulayın.” Ardından “İndirmeyi iptal et ipucuyla X seçin, bir kez tıklayın.” ve “İptal edildi ise hedefte kısmi dosya kaydı olmadığını doğrulayın.” Son adım “Tamamlandı ise dosyayı ayrı tutun/silin, kaldırma yalnızca geçmişi gizler.” <a class="workflow-map-full" href="/screenshots/remote-download-cancel-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-cancel-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-cancel-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

İşi başlatan aynı dosya.dev hesabını kullanın. Başka bir çalışma alanı üyesi alanı görebilse de **Only the person who started this download can remove it** alır.

Queued durumunda bekleyen, indirilen ve sonlandırma aşamasındaki işler etkindir. İptal, belirli kayıt sınırında mümkün olduğunca uygulanır. Tamamlanma önce gelirse satır **Tamamlandı** kalır ve kayıtlı dosya korunur.

## Adımlar

1. İş gönderilirken gösterilen alanda **Entegrasyonlar → Uzaktan indirme** açın. Dosya adı ve başlangıç zamanını eşleştirin.
2. Rozetin **Queued**, **Downloading** veya **Finalizing**, X ipucunun **İndirmeyi iptal et** olduğunu doğrulayın.
3. X bir kez seçin. Sayfa başka onay istemeden iptal isteğini hemen gönderir.
4. Etkin iş varken üç saniyede bir gelen sonraki yenilemeyi bekleyin. İptalin önce tamamlandığını varsaymak yerine oluşan rozeti okuyun.
5. Rozet **İptal edildi** olursa seçili klasörde bu işin sonuç dosyasının kaydedilmediğini doğrulayın. Kısmi uzaktan indirme depolaması temizlenir.
6. Satır **Tamamlandı** ise tamamlanan dosyayı ayrıca tutun veya silin. Son satırın X denetimini ancak **Listeden kaldır** ile işi gizlemek istediğinizde seçin.

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="“Etkin uzaktan indirmeyi iptal edin” referansı: dosya.dev Uzaktan indirme genel bakış sayfası." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>“Etkin uzaktan indirmeyi iptal edin” referansı: dosya.dev Uzaktan indirme genel bakış sayfası. <a href="/screenshots/remote-downloads-overview-2026-10-13.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Önce gelen iptal aktarımı durdurur, kısmi depolamayı kaldırır ve **İptal edildi** satırı bırakır. Tamamlanma önce gerçekleşirse dosya korunur, satır **Tamamlandı** olarak kalır. Son satırı kaldırmak yalnızca geçmişi gizler. Bitmiş dosyayı silmez ve kullandığı başlatmayı kayan 24 saatlik sayımlara geri vermez.

X **İndirme kaldırılamadı** bildirirse alanı yeniden yükleyin. İşi başlatan hesapta oturum açtığınızı kontrol edin. Sonlandırma yarışı çözülürken tekrar tıklamayın.

## İlgili rehberler

- [Uzak URL adresinden indirin](/integrations/remote-download)
- [Depolama alanı sınırlarını anlayın](/uploading/storage-usage)
