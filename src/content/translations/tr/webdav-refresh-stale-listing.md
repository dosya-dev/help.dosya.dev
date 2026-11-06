---
{
  "articleId": "hc-webdav-refresh-stale-listing",
  "locale": "tr",
  "revision": 1,
  "title": "Eski WebDAV klasör listesini yenileyin",
  "summary": "WebDAV’da başka istemci değiştirdikten sonra klasörü yenileyin. 60 saniyelik sunucu önbelleği süresini ve kesilmiş büyük listeleri hesaba katın.",
  "category": "integrations",
  "articleSlug": "webdav-refresh-stale-listing",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/api/src/lib/webdav/listing-cache.ts, apps/api/src/lib/webdav/methods/propfind.ts, apps/api/src/lib/webdav/utils.ts, apps/api/src/lib/webdav/path-resolver.ts, apps/api/src/lib/webdav/views.ts ve apps/api/src/pages/webdav/[...path].ts yerel kaynakları incelendi. Üretim klasör önbelleği ölçülmedi.",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-lock-permission-errors"
  ],
  "keywords": [
    "eski WebDAV listesini yenileme",
    "WebDAV bağlantı güvenilirliği ayrıntıları",
    "dosya.dev yardım",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "e0520d7744c32cfc3219f4eaa2b981c6d2aa9d1ba5757f1c4f808f3fe3a73fe4"
}
---
Desteklenen veri değişiklikleri WebDAV klasör önbelleklerini geçersiz kılar. Geçersiz kılma atlanırsa sunucunun 60 saniyelik süresi doğrudan alt öğelerin eski kalmasını sınırlar. Masaüstü kendi önbelleğini daha uzun tutabilir. Yeniden bağlamadan tam klasörü yenileyip Dosyalar ile karşılaştırın.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-refresh-stale-listing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-refresh-stale-listing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-refresh-stale-listing-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-refresh-stale-listing-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-refresh-stale-listing-help-workflow-2026-10-14.webp" alt="Dosyalar’da öğeyi doğrulama, All altında aynı klasörü açma, 60 saniye bekleme ve PROPFIND kesmesini inceleme haritası." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dosyalar’da öğeyi doğrulayın, All altında aynı klasörü açın, 60 saniye bekleyip PROPFIND kesmesini kontrol edin. <a class="workflow-map-full" href="/screenshots/webdav-refresh-stale-listing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-refresh-stale-listing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-refresh-stale-listing-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Önbellek isabetinde eski alt kayıt süre bitene kadar kalabilir. Eksik öğe her zaman izin sorunu değildir. Görme izni olmayana gizli içerik gösterilmez; düz akıllı görünümler **All** altındaki gerçek konumdan bağımsız değişebilir.

## Adımlar

1. **Dosyalar** bölümünde güncel çalışma alanı, gerçek klasör ve tam adı doğrulayın. Oluşturuldu mu, yeniden adlandırıldı mı, taşındı mı, değiştirildi mi, çöpe mi gitti veya geri mi yüklendiğini belirleyin. Bu testte tarayıcı görünümünü esas alın.
2. WebDAV istemcisinde **All** veya sınırlı kökte aynı klasöre gidin. Gerçek ağacı **Documents**, **Images**, **Shared** veya başka düz görünümle karşılaştırmayın.
3. İstemcide o klasörü yenileyin, çıkıp yeniden açın. Başarılı WebDAV yazması genelde kaynak/hedef listelerini hemen geçersiz kılar.
4. Eski liste sürerse en az 60 saniye bekleyip yenileyin. Okurken doldurulan sunucu önbelleği, en fazla 1.000 doğrudan alt öğeli klasörlerde bu sabit süreyi kullanır. Daha büyükler güncel sunulur.
5. Yalnız ikinci yenilemeden sonra, etkin yazma yokken bağlantıyı kesip yeniden bağlayın. Aynı yolun ad/boyutunu tarayıcıyla karşılaştırın.
6. Hâlâ eksikse bilinen yola doğrudan erişimi deneyip PROPFIND yanıtını kaydedin. Depth:1 en fazla 25.000 görünür öğe listeler ve `X-Dosya-Truncated: returned/total` bildirir. Yenilemek sınır ötesini göstermez.

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="Etiketli URL ve bu kılavuzda yenilenen göz atma aşamasını gösteren WebDAV sayfası." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Etiketli URL ve bu kılavuzda yenilenen göz atma aşamasını gösteren WebDAV sayfası. <a href="/screenshots/developer-webdav-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Resource not found**, olmayan veya gizli yol olabilir. Klasörle sınırlı anahtar yalnız alt ağacını gösterir; kökü çöpe taşımak erişimi reddettirir. Üyenin rolü ve görevi gerektirmiyorsa görünür kılmak için geniş anahtara geçmek uygun değildir.

Dosya açık değilken yenileme ve yeniden bağlama okuma işlemidir. Ad değişimini geri almaz, silineni kurtarmaz veya eksik yüklemeyi oluşturmaz.

## Beklenen sonuç

Yenileme, 60 saniyelik süre veya temiz yeniden bağlama sonrası klasör doğrulanan Dosyalar konumuyla eşleşir. Eşleşmezse kanıt gizli/sınırlı yol, yanlış çalışma alanı, eksik kaynak veya 25.000 öğelik kesmeyi gösterir; belirsiz önbellek tahmini kalmaz.

## İlgili kılavuzlar

- [WebDAV ile bağlanın](/integrations/webdav)
- [WebDAV kilit ve izin hatalarını giderin](/integrations/webdav-lock-permission-errors)
