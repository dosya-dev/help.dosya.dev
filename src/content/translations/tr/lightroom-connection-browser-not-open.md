---
{
  "articleId": "hc-lightroom-connection-browser-not-open",
  "locale": "tr",
  "revision": 1,
  "title": "Açılmayan Lightroom bağlantı sayfasını düzeltin",
  "summary": "Lightroom onay tarayıcısını açamıyorsa resmî kod URL’sini kendiniz oluşturun. Onayı tamamlayıp bağlantı penceresini açık tutun.",
  "category": "integrations",
  "articleSlug": "lightroom-connection-browser-not-open",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/lightroom/dosya.lrdevplugin/DosyaUI.lua, apps/lightroom/dosya.lrdevplugin/DosyaAccount.lua, apps/lightroom/dosya.lrdevplugin/DosyaHttp.lua, apps/api/src/lib/lightroom/connect.ts ve apps/web/src/pages/connect/lightroom.tsx ile karşılaştırıldı. Üretim davranışı sorgulanmadı. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-lightroom-connect-catalog",
    "hc-lightroom-publish-gallery"
  ],
  "keywords": [
    "Lightroom bağlantı tarayıcısı açılmıyor",
    "Lightroom bağlantı ve yayımlama sorun giderme",
    "dosya.dev yardımı",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "96c1700a94fcbed6450973fe3cd5ccc67410a57633f5a3f6363029773ba5e5ca"
}
---
Lightroom, işletim sisteminden onay URL’sini açmasını ister. Ancak açma başarısız olunca eklenti URL’yi göstermez veya kopyalama düğmesi sunmaz. Bağlantı penceresinde doğrulama kodu görünür. Canlı isteği iptal etmeden resmî adresi kendiniz oluşturabilirsiniz.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-connection-browser-not-open-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-connection-browser-not-open-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-connection-browser-not-open-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-connection-browser-not-open-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-connection-browser-not-open-help-workflow-2026-10-14.webp" alt="Açılmayan Lightroom bağlantısı için dört adım: Bağlantı penceresini açık tutup XXXX-XXXX kodunu elle alın. Resmî adreste oturum açıp kod sorgusunu koruyun. Bağlantı penceresine dönüp Connected to dosya bekleyin. On dakikada süresi dolan isteği yenileyin; eski kodu kullanmayın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Harita, “Bağlantı kutusunu açık tutup XXXX-XXXX kodunu elle alın” ile başlar. “On dakikada süresi dolan isteği yenileyin; eski kodu yeniden kullanmayın” ile biter. <a class="workflow-map-full" href="/screenshots/lightroom-connection-browser-not-open-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-connection-browser-not-open-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-connection-browser-not-open-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. **Connect to dosya** penceresini açık tutup `XXXX-XXXX` kodunu elle kopyalayın. İptal, sunucu isteği beklemeye devam etse bile yerel kontrolü bitirir.
2. Güncel tarayıcıyı kendiniz açıp `https://app.dosya.dev/connect/lightroom?code=XXXX-XXXX` girin. Yer tutucuyu Lightroom’daki tam kodla değiştirin.
3. Hesap sahibi olarak normal oturum açın. Sayfa isteğin eksik olduğunu söylüyorsa `code=` sorgu değerini kontrol edin. Tireyi koruyun veya aynı sekiz karakteri girin.
4. Tarayıcıdaki büyük kodu Lightroom ile karşılaştırın. Gereken alanı seçin. Yalnızca cihaz adı kendi Lightroom Classic bilgisayarınızsa **İzin ver** seçeneğini seçin.
5. İlerleme penceresini kapatmadan Lightroom’a dönün. Her 3 saniyede bir kontrol eder. Tek seferlik anahtarı alınca **Connected to dosya** mesajını göstermelidir.
6. İstek 10 dakikaya ulaşırsa yeni **Connect...** akışı başlatın. Süresi dolan URL yeniden açılamaz. Kodu yeniden kullanılmamalıdır.

**Tarayıcı neden kapalı kalabilir?** Eklenti, doğrudan Lightroom’un `LrHttp.openUrlInBrowser` işlevine devreder. Eklenti içi tarayıcı veya Lightroom’a dönüş çağrısı yoktur. Varsayılan tarayıcı ve işletim sistemi URL işleyicisi sorunları onay hizmetinin dışındadır.

**URL’yi paylaşmayın.** Sayfa, bağlantı gönderilen kişinin **Reddet** seçmesini söyler. İki ekrandaki kodu eşleştirmek, bilerek yaptığınız yerel işlemi tarayıcı onayına bağlar.

## Beklenen sonuç

Elle girilen onay sayfası, hâlâ geçerli kodu kabul eder. Lightroom süre dolmadan onayı alır. Hesap bölümünde seçili çalışma alanı görünür.

## İlgili rehberler

- [Lightroom’u bağlama](/integrations/lightroom-connect-catalog)
- [Lightroom galerisi yayımlama](/integrations/lightroom-publish-gallery)
