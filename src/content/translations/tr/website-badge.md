---
{
  "articleId": "hc-website-badge",
  "locale": "tr",
  "revision": 1,
  "title": "Web sitenize Backed up with dosya.dev rozetini ekleyin",
  "summary": "Entegrasyonlar’da açık, koyu veya otomatik bir rozet seçin, HTML kodunu kopyalayın ve WordPress, Squarespace, Wix, Webflow, Shopify ya da düz HTML sitenizin alt bilgisine yapıştırın.",
  "category": "integrations",
  "articleSlug": "website-badge",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "2026-12-18 tarihinde apps/web/src/pages/integrations/badge.tsx, apps/web/src/lib/integrations.ts (badgeSnippet, BADGE_FILES, BADGE_SIZE), apps/web/src/components/layout/dashboard-sidebar.tsx ve apps/web/src/i18n/messages/en.json kaynak dosyalarıyla yerelde karşılaştırılarak incelendi. Site oluşturucu adımları sayfa metninden alındı ve her site oluşturucunun içinde tekrarlanmadı.",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups",
    "hc-rclone-copy",
    "hc-s3-connect"
  ],
  "keywords": [
    "web sitesi rozeti",
    "backed up with dosya.dev rozeti",
    "alt bilgide yedekleme rozeti",
    "dosya.dev rozeti HTML",
    "WordPress alt bilgisine rozet ekleme",
    "yedekleme güven rozeti",
    "dosya.dev rozetini gömme"
  ],
  "sourceRevision": 1,
  "sourceHash": "10250519dc2e244d5b8596434c2f7f9c52fbcb94b6256935271ea2e3d50f18bd"
}
---
Web sitesi rozeti, sitenizin alt bilgisine koyabileceğiniz küçük bir “Backed up with dosya.dev” görselidir. Ziyaretçilere sitenin yedeklerinin dosya.dev’de saklandığını söyler. WordPress eklentisiyle, rclone ile, S3 ile veya başka bir araçla yedekleri gerçekten burada saklanan siteler içindir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/website-badge-help-workflow-2026-12-18.webp" data-light-href="/screenshots/website-badge-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/website-badge-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/website-badge-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/website-badge-help-workflow-2026-12-18.webp" alt="Dört panel: Entegrasyonlar’da Web sitesi rozeti’ni açma, bir stil seçme, kodu kopyalama ve rozetin site alt bilgisinde görünmesi." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Görsel dosya.dev’den yüklenir. Bu yüzden yapıştırılan rozet sizin bir şey değiştirmenize gerek kalmadan güncel kalır. <a class="workflow-map-full" href="/screenshots/website-badge-help-workflow-2026-12-18.webp" data-light-href="/screenshots/website-badge-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/website-badge-help-workflow-2026-12-18-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

Sitenizin yedekleri zaten dosya.dev’e gidiyor olmalıdır. Gitmiyorsa önce bunu kurun. WordPress için [WordPress sitesini bağlayın](/integrations/wordpress-connect) rehberine bakın.

Alt bilginize bir HTML kod parçası ekleyebilmeniz gerekir. Çoğu site oluşturucuda bunun için bir kod veya gömme bloğu bulunur.

## Bir stil seçin

Sayfa üç stil sunar. Önizleme, rozetin açık renk ve koyu bir sayfada nasıl göründüğünü gösterir.

- **Otomatik:** ziyaretçinin açık veya koyu mod ayarına uyar. Sitenizde iki mod da varsa bunu kullanın.
- **Açık:** açık renk alt bilgiler için.
- **Koyu:** koyu alt bilgiler için.

Rozet 213 × 32 pikseldir ve dosya.dev’e bağlantı verir. Rozetin rengini veya tasarımını değiştirmeyin.

## Adımlar

1. dosya.dev web uygulamasında kenar çubuğundan **Entegrasyonlar** bölümünü açıp **Web sitesi rozeti** kartını seçin.
2. **Stil seçin** altında **Otomatik**, **Açık** veya **Koyu** seçin ve iki önizlemeyi de kontrol edin.
3. **Kodu kopyalayın** altında HTML kod parçasının tamamını kopyalayın.
4. **Sitenize ekleyin** altında site oluşturucunuzun sekmesini seçin: WordPress, Squarespace, Wix, Webflow, Shopify veya **Düz HTML sitesi**.
5. Kodu alt bilginize yapıştırmak için o sekmedeki üç kısa yönergeyi izleyin, ardından kaydedin veya yayımlayın.
6. Canlı sitenizi açın, rozeti alt bilgide bulun ve dosya.dev’i açtığını doğrulamak için tıklayın.

## Site oluşturucu notları

- **WordPress:** blok tema, Alt Bilgi şablon parçasında bir Özel HTML bloğu kullanır. Klasik tema, bir alt bilgi alanında Özel HTML bileşeni kullanır.
- **Squarespace:** alt bilgiye bir Code bloğu ekleyin ve yapıştırdıktan sonra Display Source seçeneğini kapatın.
- **Wix:** yapıştırdıktan sonra gömme kutusunu alt bilgiye sürükleyin ve boyutunu 213 × 32 yapın.
- **Düz HTML sitesi:** kodu alt bilginin içine, kapanış footer etiketinin hemen önüne yapıştırın, ardından değişikliği yükleyin veya yayına alın.

Rozet görünmüyorsa açılış ve kapanış bağlantı etiketleri dahil kod parçasının tamamının yapıştırıldığını kontrol edin. Siteniz başka alan adlarından gelen görselleri engelliyorsa dosya.dev’den gelen görsellere izin verin.

## Beklenen sonuç

Rozet seçtiğiniz stille sitenizin alt bilgisinde durur ve tıklandığında tarayıcıda dosya.dev’i açar.

## İlgili rehberler

- [WordPress sitesini bağlayın](/integrations/wordpress-connect)
- [WordPress yedeklerini yönetin](/integrations/wordpress-backups)
- [WebDAV üzerinden rclone ile dosya kopyalayın](/integrations/rclone)
- [S3 uyumlu bir istemci bağlayın](/integrations/s3-connect)
