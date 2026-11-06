---
{
  "articleId": "hc-lightroom-gallery-expiry",
  "locale": "tr",
  "revision": 1,
  "title": "Lightroom galeri bağlantısının süresini belirleyin",
  "summary": "Lightroom galeri bağlantısı için sıfır ile 365 gün arasında süre belirleyin. Çalışma alanı sınırlarını hesaba katıp kaydettikten sonra geçerli sunucu tarihini doğrulayın.",
  "category": "integrations",
  "articleSlug": "lightroom-gallery-expiry",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/api/src/lib/share/expiry.ts ve apps/api/src/lib/share/settings.ts ile karşılaştırıldı. Üretim davranışı sorgulanmadı. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-password-link"
  ],
  "keywords": [
    "Lightroom galeri geçerlilik süresi",
    "Lightroom galeri ayarları",
    "dosya.dev yardımı",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "70a5102f6c214d8c2fbe38e18575ab3d83ed67bc80d2610d05e1268618e9a70c"
}
---
**Link expires after**, 0–365 arası tam sayı kabul eder. Sıfır, süresiz bağlantı ister. Ancak çalışma alanı veya planın üst sınırı, yerine daha erken sunucu tarihi koyabilir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-gallery-expiry-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-expiry-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-expiry-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-gallery-expiry-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-gallery-expiry-help-workflow-2026-10-14.webp" alt="Lightroom bağlantı süresinde dört adım: Edit Gallery açıp değişiklikten önce URL’yi kaydedin. Seçilen süreyi kaydedin; yalnızca değiştiyse güncellenir. İlkenin kısalttığı tarihi gerçek son tarih olarak kaydedin. dosya.dev’de geçerli süreyi doğrulayın; yeniden bağlanan URL’yi değiştirin." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Harita, “Koleksiyonda Edit Gallery açıp değişiklikten önce paylaşım URL’sini kaydedin” ile başlar. “dosya.dev’de geçerli süreyi doğrulayın; yeniden bağlanan URL’yi değiştirin” ile biter. <a class="workflow-map-full" href="/screenshots/lightroom-gallery-expiry-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-expiry-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-expiry-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. İstenen dosya.dev koleksiyonunda **Edit Gallery** penceresini açın. Süresini değiştirmeden önce geçerli bağlantıyı not edin.
2. Gün sayısı olarak 1–365 arası tam sayı veya **süresiz** istemek için 0 girin. Lightroom, koleksiyon değerini bu aralıkta tutar.
3. Ayarları kaydedin. Mevcut galeride eklenti, yeni göreli gün değerini yalnızca son uygulanan ayardan farklıysa gönderir.
4. Uyarıları okuyun. `dosya set the link to expire on YYYY-MM-DD instead of never (your plan's limit).`, sunucunun sıfır gün isteğini geçersiz kıldığını belirtir.
5. Sonlu istek kısaltıldıysa `sooner than the N days asked for (your plan's limit)` mesajında bildirilen `YYYY-MM-DD` tarihini geçerli son tarih olarak kaydedin.
6. Bağlantıyı dosya.dev’de açarak veya inceleyerek geçerli tarihi doğrulayın. Süre dolunca eski URL çalışmaz. Sonraki yayımlama yeni bağlantı oluşturup bildirebilir.

**Zamanlama.** Sunucu, göreli süreyi güncellemenin kabul edildiği andan hesaplar. Uygulanmış aynı sayıyı kaydetmek, ilgisiz her koleksiyon düzenlemesinde süreyi yeniden uzatmaz.

**Yeniden bağlama adresi değiştirir.** Paylaşım yoksa, geçersiz kılınmışsa veya süresi dolmuşsa yayımlama yenisini oluşturup `The gallery's old link was revoked or had expired, so it has a new link: <url>` der. Alıcı mesajlarını buna göre güncelleyin.

## Beklenen sonuç

Galeri, ilkenin izin verdiği geçerli süreyi bildirir. Güncel bağlantı o son tarihe kadar çalışır. Sunucu tarihi kısalttıysa Lightroom uyarısından kaydedilir.

## İlgili rehberler

- [Lightroom galerisi yayımlama](/integrations/lightroom-publish-gallery)
- [Paylaşımı parolayla koruma](/sharing/password-link)
