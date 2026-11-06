---
{
  "articleId": "hc-mobile-preview-code-markdown",
  "locale": "tr",
  "revision": 1,
  "title": "Mobilde kaynak kodu veya Markdown önizleyin",
  "summary": "Mobilde kod veya Markdown’ı 200 KiB sınırında önizleyin; satır kaydırma, kopyalama ve paylaşmayı kullanıp Markdown desteğini öğrenin.",
  "category": "files",
  "articleSlug": "mobile-preview-code-markdown",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/mobile/src/viewer/useFilePreview.ts, apps/mobile/src/viewer/viewerModel.ts, apps/mobile/src/viewer/stages/TextStage.tsx, apps/mobile/src/viewer/codeHighlight.ts, apps/mobile/src/viewer/stages/MarkdownStage.tsx, apps/mobile/src/viewer/markdown.ts yerel kaynakları incelendi. Üretim davranışı test edilmedi; bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "mobil kod ve Markdown önizleme",
    "mobil belge önizlemeleri",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "7e77c60349ea6d1e54d37bef4cf15b51394ca4bcadc4b2c7dd463e5271130ff3"
}
---
Metin türü dosyalar yalnız bildirilen boyut en fazla 200 × 1024 baytsa uygulama içinde önizlenir. Büyük dosyada sınır durumu ve indirme izni varsa **Telefona kaydet** gösterilir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-preview-code-markdown-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-code-markdown-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-code-markdown-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-preview-code-markdown-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-preview-code-markdown-help-workflow-2026-10-14.webp" alt="Dosya sınıflandırması, 200 KiB sınırı, sözdizimi veya Markdown görünümü, satır ve yatay kaydırma ile kaydetme seçeneğini gösteren akış." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Desteklenen kod veya Markdown dosyasını açın, görünümü ve satır sayısını doğrulayın. Satır kaydırma veya kaydırmayı kullanın, gösterim sınırlarını inceleyip gerekirse kaydedin. <a class="workflow-map-full" href="/screenshots/mobile-preview-code-markdown-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-code-markdown-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-code-markdown-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Kaynak dosyalar eş aralıklı yazı tipi, satır numarası ve hafif sözdizimi renklendirmesiyle görünür. Markdown, ham kaynak yerine biçimli belge olarak gösterilir.

## Adımlar

1. Dosyayı açıp uzantı, boyut, kilit işareti ve satır sayısını doğrulayın.
2. Kodda dile göre renkli satırları inceleyin; **Satır kaydırmayı aç** seçeneğini veya yatay kaydırmayı kullanın.
3. Kod araç çubuğundaki **Kopyala** veya **Paylaş** işlemini yalnız tüm gövde yüklendiyse kullanın.
4. Markdown’da başlık, vurgu, liste, alıntı, bağlantı, çizgi, satır içi kod ve çitle çevrili kodu kaynak amacıyla karşılaştırın.
5. Desteklenmeyen yapıları tam CommonMark biçimlendirmesi varsaymak yerine düz paragraf metni sayın.
6. 200 KiB üstündeyse veya önizleme çalışmazsa izin verildiğinde kaydedip özel düzenleyicide açın.

### Kod sınıflandırması

Yaygın işaretleme, JavaScript/TypeScript, CSS, Java/Kotlin/Swift/C ailesi, Go/Rust, JSON, SQL, YAML/TOML/INI, kabuk, Python/Ruby/Lua ve birçok düz metin uzantısı tanınır. Renklendirme satır bazlıdır; ayrıştırıcı durumunu tutmaz. Çok satırlı dizge veya yorumlar hatalı renklenebilir. Derleyici değil okuma yardımcısıdır.

### Markdown desteği

1–3. düzey görsel başlıklar, paragraf, kalın/italik, satır içi kod, güvenli dış bağlantı, çitle çevrili kod, blok alıntı, sıralı/sırasız liste ve yatay çizgi desteklenir. Daha yüksek başlıklar 3. düzey biçiminde gösterilir. Tablo, görsel ve iç içe yapılar zengin blok olarak ayrıştırılmaz; okunabilir metne dönüşür.

Yalnız güvenli dış URL’ler sistem tarayıcısında açılır. Salt görüntüleme dosyası okunabilir ama kaydedilemez; kısıtlı baytlar kalıcı disk önbelleğine alınmaz.

## Beklenen sonuç

Desteklenen, en fazla 200 KiB boyutundaki dosya uygulama temasıyla renkli kod veya biçimli Markdown olarak açılır. Uzun veya desteklenmeyen içeriğe kaydırma, düz metin gösterimi veya izinli dışa kaydetmeyle erişilebilir.

## İlgili kılavuzlar

- [Mobilde dosyalara göz atın](/files/mobile-browse-files)
- [Mobilde indirin](/files/mobile-download-file)
