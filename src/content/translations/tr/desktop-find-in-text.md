---
{
  "articleId": "hc-desktop-find-in-text",
  "locale": "tr",
  "revision": 1,
  "title": "Masaüstü dosya önizlemesinde metin bulun",
  "summary": "Masaüstü metin önizlemesinde büyük/küçük harf ayrımı yapmadan arayın. Eşleşmeler arasında dönün. 2 MiB önizleme ve 300 Ki-karakter sözdizimi renklendirme sınırlarını öğrenin.",
  "category": "desktop",
  "articleSlug": "desktop-find-in-text",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/desktop/src/renderer/components/files/FileViewer.tsx, apps/desktop/src/renderer/components/files/TextFindBar.tsx, apps/desktop/src/renderer/lib/use-in-file-find.ts ve apps/desktop/src/renderer/lib/find-matches.ts üzerinden yerel kaynak incelemesi yapıldı. Büyük/küçük harf ayrımı yapmadan örtüşmeyen eşleşmeler, uçlarda dönen gezinme, tam etiketler, 2 MiB önizleme sınırı, 300 × 1024 UTF-16 kod birimlik sözdizimi renklendirme eşiği ve 8.192 karakterlik ikili veri örneği doğrulandı. Masaüstü metin bulmaya özel test bulunamadı. Üretim davranışı yeniden denenmedi.",
  "related": [
    "hc-desktop-install",
    "hc-preview-files"
  ],
  "keywords": [
    "masaüstü metinde bulma",
    "masaüstü dosya görüntüleyicisi",
    "dosya.dev yardımı",
    "masaüstü bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "82e38fe9c16c0c509a2fb2ee9ac611b2292dc092f1155848175ee96368944e8a"
}
---
Bul, yalnızca masaüstü düz metin görüntüleyicisinde gösterilen içeriği arar. Büyük/küçük harf ayrımı yapmadan karşılaştırır, örtüşmeyen eşleşmeleri vurgular ve bulut dosyasını değiştirmez.

<figure class="help-screenshot"><a href="/screenshots/desktop-find-in-text-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-find-in-text-help-workflow-2026-10-14.webp" alt="Sorgu alanı, mevcut eşleşme sayacı, önceki ve sonraki denetimleriyle metin önizlemesinde bulma çubuğu." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Bul, gösterilen metindeki eşleşmeleri büyük/küçük harf ayrımı yapmadan vurgular. Önceki/sonraki gezinmesi uçtan diğer uca döner. <a href="/screenshots/desktop-find-in-text-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

En fazla **2 MiB** olan düz metin veya kod dosyası açın. TXT, JSON, XML, günlükler, YAML, TOML, INI, yaygın kaynak kodu uzantıları, HTML veya CSS olabilir. Sözdizimi renklendirmesi, gösterilen metin en fazla **300 × 1024 UTF-16 kod birimi** olduğunda uygulanır. Daha büyük önizlenebilir metin renklendirilmeden aranabilir. Markdown kendi gösterim/kaynak görüntüleyicisinde, CSV ise Office Preview ile açılır. Bu iki görünümde dosya içi bulma çubuğu yoktur.

## Adımlar

1. Önizleme açıkken **Düzen → Bul** seçeneğini seçin. Windows/Linux’ta **Ctrl+F**, macOS’ta **Command+F** kullanabilirsiniz.
2. **Dosyada bul** alanına yazın. Sayaç `current/total` biçimine döner. Eşleşme yoksa **Sonuç yok** gösterilir.
3. İlerlemek için **Enter** veya **Sonraki (Enter)**, geri gitmek için **Shift+Enter** veya **Önceki (Shift+Enter)** kullanın. Son veya ilk eşleşmeden sonra diğer uca dönülür.
4. Bul çubuğunu kapatıp vurguları temizlemek için **Esc** tuşuna basın.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="2 MiB önizleme sınırındaki desteklenen metin dosyasını açmak için dosya.dev masaüstü dosya listesi." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Bul ancak dosya başarıyla metin önizlemesi olarak açıldıktan sonra etkinleşir. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Eşleştirme gösterilen belgede yapılır. Sorgu dosya düzenlemesi olarak gönderilmez. Görüntüleyiciden çıkınca geçici aralıklar da kaldırılır.

## Beklenen sonuç

Girilen harflerle eşleşen her görünür kullanım vurgulanır. Etkin sonuç belge sırasıyla ilerler ve sonda başa döner.

## Sorun giderme

**Bul** kullanılamıyorsa dosya düz metin yerine Markdown, Office Preview veya başka özel görüntüleyicide olabilir. 2 MiB üzerindeki metin dosyalarında aranabilir içerik yerine indirme seçeneği sunulur.

**“Bu dosya metin olarak önizlenemiyor.”** ilk 8.192 karakterde ikili veri bulunduğunu belirtir. **“Dosya içeriği yüklenemedi.”** ham metin isteğinin başarısız olduğunu gösterir. Erişimi ve bağlantıyı doğrulayıp dosyayı yeniden açın.

## İlgili rehberler

- [Masaüstü uygulamasını kurun](/desktop/install-and-sign-in)
- [Dosyaları önizleyin](/files/preview-files)
