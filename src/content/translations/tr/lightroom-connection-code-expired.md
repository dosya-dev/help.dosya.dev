---
{
  "articleId": "hc-lightroom-connection-code-expired",
  "locale": "tr",
  "revision": 1,
  "title": "Süresi dolan Lightroom bağlantı kodunu yenileyin",
  "summary": "Süresi dolan Lightroom onay isteği yerine yeni on dakikalık kod alın. Bir kez onaylayıp yeni çalışma alanı bağlantısını doğrulayın.",
  "category": "integrations",
  "articleSlug": "lightroom-connection-code-expired",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/lightroom/dosya.lrdevplugin/DosyaAccount.lua, apps/lightroom/dosya.lrdevplugin/DosyaUI.lua, apps/api/src/lib/lightroom/connect.ts, apps/api/src/pages/api/lightroom/connect/poll.ts ve apps/web/src/pages/connect/lightroom.tsx ile karşılaştırıldı. Üretim davranışı sorgulanmadı. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-lightroom-connect-catalog",
    "hc-lightroom-publish-gallery"
  ],
  "keywords": [
    "Lightroom bağlantı kodunun süresi doldu",
    "Lightroom bağlantı ve yayımlama sorun giderme",
    "dosya.dev yardımı",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "2a1d888e83da4c5690a8d44eab3a99736dd346805f908f6cbd30ff8dc4d3e128"
}
---
Her Lightroom bağlantı isteği 600 saniye sonra sona erer. Süresi dolan, reddedilen veya tüketilen istek sonlanmıştır. Eklenti uzatamaz. Tarayıcı yeniden başlamanızı ister.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-connection-code-expired-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-connection-code-expired-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-connection-code-expired-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-connection-code-expired-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-connection-code-expired-help-workflow-2026-10-14.webp" alt="Süresi dolan Lightroom kodu için dört adım: Eski isteği kapatın; kodu artık kullanılamaz. Yeni tarayıcı kodunu eşleştirip eski sekmeyi yok sayın. Connected to dosya bekleyin; tüketilmiş isteği kullanmayın. Onaydan sonra Check connection ile yeni alan erişim bilgisini doğrulayın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Harita, “Süresi dolan isteği kapatın; eski kodun sonlandığını unutmayın” ile başlar. “Onaydan sonra Check connection ile yeni çalışma alanı erişim bilgisini doğrulayın” ile biter. <a class="workflow-map-full" href="/screenshots/lightroom-connection-code-expired-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-connection-code-expired-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-connection-code-expired-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Lightroom `The connection request expired. Start again.` bildirdikten sonra başarısız ilerleme penceresini kapatın. Eski tarayıcı sekmesinde **Bu isteğin süresi doldu.** yazabilir.
2. **File > Plug-in Manager > dosya.dev** bölümüne dönüp **Connect...** seçeneğini seçin. Farklı istek belirteci ve sekiz karakterli kod oluşur.
3. Yeni tarayıcı sekmesini bekleyin. Kodun yeni Lightroom penceresiyle eşleştiğini doğrulayın. Eski sekme açık olsa da onaylamayın.
4. İstenen **Galerilerin yayımlanacağı çalışma alanı** değerini seçip yeni 10 dakikalık süre bitmeden **İzin ver** seçeneğini seçin.
5. **Connected to dosya** görünene kadar Lightroom’un kontrol etmesini bekleyin. `This connection request was already used. Start again.`, başka kontrolün isteği zaten tükettiğini belirtir.
6. **Check connection** işlemini çalıştırıp hesabı ve çalışma alanını doğrulayın. API anahtarı sınırı yüzünden onaylanmıyorsa **Ayarlar > API anahtarları** bölümünde kullanılmayan anahtarı geçersiz kılıp yeni istek oluşturun.

**Diğer sonlanma mesajları.** **Reddet** sonrası `The connection was declined in the browser.` gelir. `Canceled.`, Lightroom ilerleme penceresinin iptal edildiğini belirtir. Bu sonuçların hiçbiri kullanılabilir anahtar kaydetmez.

**Geçici hatalar.** Kontrol sırasında ağ veya sunucu hatası isteği hemen sonlandırmaz. Kontroller son süreye kadar sürer. **Connect...** seçeneğine tekrar tekrar tıklamak daha fazla canlı istek oluşturur. Yanlış kodu onaylamayı kolaylaştırır.

## Beklenen sonuç

Yalnızca yeni istek onaylanıp tüketilir. Lightroom verilen anahtarı kaydeder. **Check connection**, süre dolma hatası olmadan seçili çalışma alanını bildirir.

## İlgili rehberler

- [Lightroom’u bağlama](/integrations/lightroom-connect-catalog)
- [Lightroom galerisi yayımlama](/integrations/lightroom-publish-gallery)
