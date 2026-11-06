---
{
  "articleId": "hc-rclone-retry-timeout",
  "locale": "tr",
  "revision": 1,
  "title": "rclone yeniden deneme ve zaman aşımı sorunlarını giderin",
  "summary": "rclone WebDAV kimlik doğrulama, kilit, sıklık ve zaman aşımı hatalarını ayırın. Sınırlı yeniden deneme kullanın, kısmi işlemi tekrarlamadan doğrulayın.",
  "category": "integrations",
  "articleSlug": "rclone-retry-timeout",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/api/src/pages/webdav/[...path].ts, apps/api/src/lib/webdav/auth.ts, apps/api/src/lib/webdav/methods/put.ts, apps/api/src/lib/webdav/methods/backup-lock.unit.test.ts ve apps/help/src/content/articles/rclone-copy.md kaynakları yerel olarak incelendi. Yalnızca yerel hata sözleşmeleri incelendi. Üretimde yeniden deneme veya aktarım yapılmadı.",
  "related": [
    "hc-rclone-copy",
    "hc-rclone-download"
  ],
  "keywords": [
    "rclone yeniden deneme zaman aşımı",
    "İleri rclone iş akışları",
    "dosya.dev yardım",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "ed14436df1533ad63b451387b46b1451e0defc74a8012c16b6a4a1ee3cd611b6"
}
---
Önce kalıcı WebDAV engellerini geçici hatalardan ayırın. Kimlik doğrulama, kapsam, izin, yol ve kilitler düzeltilmelidir. `429` ve bazı hizmet hatalarında gecikmeli, sınırlı yeniden deneme uygun olabilir.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rclone-retry-timeout-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-retry-timeout-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-retry-timeout-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rclone-retry-timeout-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rclone-retry-timeout-help-workflow-2026-10-14.webp" alt="Ayrıntılı hatayı kaydetme, kalıcı engelleri düzeltme, Retry-After süresine uyma ve tekrarlamadan hedefi kontrol etme adımları." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ayrıntılı hatayı kaydetme, kalıcı engelleri düzeltme, Retry-After süresine uyma ve tekrarlamadan hedefi kontrol etme adımları. <a class="workflow-map-full" href="/screenshots/rclone-retry-timeout-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-retry-timeout-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-retry-timeout-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

1. Hata veren komutu `-vv --log-file /protected/path/rclone.log` ile bir kez yeniden çalıştırın. Erişim bilgilerini açığa çıkarmadan ilk HTTP durumunu ve mesajını kaydedin.
2. `401 Unauthorized`, `403`, `404 Resource not found` veya `423 Locked` için yeniden denemeyi bırakın. Önce anahtar/e-posta, protokol veya rol izni, yol ya da dosya.dev kilidini düzeltin.
3. `429` için `Retry-After` süresine uyup başka zamanlayıcı örneğinin çalışmadığından emin olun. Sınırı paralel istekler tetiklediyse `--transfers` ve `--checkers` azaltın.
4. Aktarım zaman aşımı veya geçici sunucu hatalarında `--retries 3 --low-level-retries 3 --timeout 1m` gibi sınırlı yeniden deneme ve zaman aşımı değerleri seçin. Günlük kaydını ve son çıkış durumunu saklayın.
5. Yazmayı tekrarlamadan hedefi listeleyin. İstemci yanıtı kaybetse de WebDAV değiştirmesi yeni dosya sürümünü oluşturmuş olabilir.
6. Hatalı en küçük alt kümeyi yeniden deneyin. Ad, boyut ve temsili baytları karşılaştırın. Sonraki tek başarılı öğeye bakıp işi tamamlandı saymayın.

WebDAV değişikliği veri deposu meşgulken yeniden deneme bütçesini tüketirse dosya.dev `Retry-After: 5` ile `503` döndürür. `429`, istek, aktarım veya dışa aktarım politikası olabilir. İstemci zaman aşımını artırmak süresi dolmuş anahtarı, kilitli öğeyi veya dolmuş günlük kotayı düzeltemez.


<figure class="help-screenshot"><a href="/screenshots/developer-rclone-overview-2026-10-13.webp"><img src="/screenshots/developer-rclone-overview-2026-10-13.webp" alt="“rclone yeniden deneme ve zaman aşımı” referansı: dosya.dev rclone genel bakış sayfası." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>“rclone yeniden deneme ve zaman aşımı sorunlarını giderin” referansı: dosya.dev rclone genel bakış sayfası. <a href="/screenshots/developer-rclone-overview-2026-10-13.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Düzeltilen iş sonlu yeniden deneme bütçesi kullanır, sunucu zamanlamasına uyar, sık paralel döngüden kaçınır ve doğrulanmış hedef içeriğiyle biter. Kalıcı engelde, ilgili koşul değişene kadar işlem durur.

Sıfır dışı çıkışta önceki dosyalar veya sürümler kaydedilmiş kalabilir. Çok dosyalı işlem tek bir bütün olarak tamamlanmaz. Özellikle PUT zaman aşımından sonra günlük kayıtlarını saklayıp yeniden denemeden hedefi inceleyin.

## İlgili rehberler

- [rclone ile kopyalayın](/integrations/rclone)
- [rclone ile indirin](/integrations/rclone-download)
