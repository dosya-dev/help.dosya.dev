---
{
  "articleId": "hc-desktop-search-shortcut",
  "locale": "tr",
  "revision": 1,
  "title": "Masaüstü aramasını klavyeden kullanın",
  "summary": "Command-K veya Control-K ile çalışma alanı aramasını açın. 250 ms canlı sorguyu kullanın, sonuç türlerini süzün, doğru öğeye güvenle gidin.",
  "category": "desktop",
  "articleSlug": "desktop-search-shortcut",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/desktop/src/renderer/components/layout/AppShell.tsx, apps/desktop/src/renderer/pages/SearchPage.tsx, apps/desktop/src/main/menu-template.ts ve apps/desktop/tests/e2e/search-shortcut.spec.ts içinde yerel olarak incelendi. Üretim arama verileri sorgulanmadı.",
  "related": [
    "hc-desktop-system-tray",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "masaüstü arama kısayolu",
    "masaüstü gezinme ve bildirimler",
    "dosya.dev yardımı",
    "masaüstü bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "3e10f8db5d41f6b151f0f4c7e925d171367a7c4fd27c3eb8a5b83d4e9e24e7ff"
}
---
Oturum açılmış masaüstü arayüzü, dosya.dev araması için macOS’ta `⌘K`, diğer sistemlerde `Ctrl+K` ayırır. Sonuçlar etkin çalışma alanından gelir. Dosyalar, klasörler, paylaşımlar ve dosya istekleri ayrıdır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-search-shortcut-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-search-shortcut-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-search-shortcut-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-search-shortcut-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-search-shortcut-help-workflow-2026-10-14.webp" alt="Dört panel: Command-K veya Control-K, odaklı dosya arama alanı, 250 milisaniyelik gecikme ve sonuç doğrulanınca klasöre gitme." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Çalışma alanı aramasını açıp ayırt edici sorgu girin. Dosya satırından klasörüne gitmeden önce sonuç türünü doğrulayın. <a class="workflow-map-full" href="/screenshots/desktop-search-shortcut-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-search-shortcut-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-search-shortcut-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Başlamadan önce**

- dosya.dev ana penceresine odaklanıp kenar çubuğundaki çalışma alanını doğrulayın.
- Genel kısayol oturum açılmış arayüzde kullanılabilir. Oturum kapalı ekranda çalışmaz.

## Adımlar

1. macOS’ta `⌘K`, Windows/Linux’ta `Ctrl+K` tuşlarına basın. Uygulama menüsündeki **dosya.dev'de ara** aynı işlemdir.
2. `/search` açıldığını ve **Dosya, klasör ve paylaşım arayın…** alanının odak aldığını doğrulayın. Kenar çubuğunda da **Ara…** yanında platform kısayolu görünür.
3. Ayırt edici tam veya kısmi ad yazın. Girdi URL’yi günceller, 250 ms duraklamadan sonra çalışma alanı sorgusunu çalıştırır. Enter da hemen gönderir.
4. Sonuç sayısını kontrol edip **Tümü**, **Dosyalar**, **Klasörler**, **Paylaşılanlar** veya **İstekler** ile daraltın. Her rozet o gruptaki eşleşme sayısıdır.
5. Satırı yalnızca türü ve tanımlayıcı üstveriyi doğruladıktan sonra seçin. Dosya sonucu, görüntüleyiciyi doğrudan açmayı garanti etmez, bulunduğu klasöre götürür.
6. Sonuç yoksa `X` ile alanı temizleyin. Etkin çalışma alanını doğrulayıp daha az kısıtlayıcı kelime deneyin. Boş sorgu arama isteği göndermez.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Genel Command-K veya Control-K arama kısayolunun açılabildiği dosya.dev masaüstü genel bakışı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Klavye odağı dosya.dev penceresindeyken kısayol oturum açılmış genel bakıştan ve alt sayfalardan çalışır. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Arama, çalışma alanındaki dosya, klasör, paylaşım bağlantısı ve dosya isteklerinden eşleşmeleri döndürür. Seçilen sonuç incelemek için ilgili masaüstü konumuna götürür.

`Cmd/Ctrl+K` çalışmıyorsa oturum açılmış dosya.dev penceresine odaklanıp **dosya.dev'de ara** kullanın. Sistemin kısayolları veya öndeki başka uygulama tuşları dosya.dev uygulamasından önce alabilir.

## İlgili rehberler

- [Masaüstü sistem tepsisini kullanın](/desktop/desktop-system-tray)
- [Masaüstü güncellemelerini denetleyin](/desktop/desktop-check-updates)
