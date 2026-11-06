---
{
  "articleId": "hc-rclone-check-transfer",
  "locale": "tr",
  "revision": 1,
  "title": "rclone aktarımını sağlama toplamlarıyla doğrulayın",
  "summary": "Tamamlanan rclone WebDAV aktarımını indirilen baytlarla karşılaştırın, eksik veya farklı yolları kaydedin. Hatasız çıkışı kontrollerden biri sayın.",
  "category": "integrations",
  "articleSlug": "rclone-check-transfer",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/help/src/content/articles/rclone-download.md, apps/api/src/lib/webdav/methods/get.ts, apps/api/src/lib/webdav/xml.ts ve apps/api/src/lib/webdav/methods/get.content-headers.unit.test.ts kaynakları yerel olarak incelendi. Komutlar üretim depolama alanında çalıştırılmadı.",
  "related": [
    "hc-rclone-copy",
    "hc-rclone-download"
  ],
  "keywords": [
    "rclone aktarım kontrolü",
    "İleri rclone iş akışları",
    "dosya.dev yardım",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "b72881067502cf714f3c1a07cbb2bf1ef5bc1b06b1b9930ee8b2a61a5e4e6f69"
}
---
Başarılı kopyalama özeti bayt karşılaştırması değildir. Yayımlanan dosya.dev WebDAV akışında ayrı bir yerel hedef ve `rclone check --download` kullanın. Böylece genel `other` arka ucu, uyumlu bulut sağlama toplamı varsaymak yerine içeriği okur.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rclone-check-transfer-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-check-transfer-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-check-transfer-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rclone-check-transfer-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rclone-check-transfer-help-workflow-2026-10-14.webp" alt="İki yolu kaydetme, indirilen baytları karşılaştırma, uyuşmazlık durumunu alma ve indirilen bir dosyayı doğrulama adımları." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>İki yolu kaydetme, indirilen baytları karşılaştırma, uyuşmazlık durumunu alma ve bir indirilen dosyayı doğrulama adımları. <a class="workflow-map-full" href="/screenshots/rclone-check-transfer-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-check-transfer-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-check-transfer-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

1. Tamamlanan aktarımın tam kaynak ve hedef yollarını kaydedin. Normal bağlantının `All/` öneki gerektirip gerektirmediğini veya bir klasöre sabitlenen bağlantının klasörü doğrudan gösterip göstermediğini de kaydedin.
2. Kontrolden önce iki ağacı alt klasörleriyle listeleyip çıktıları saklayın: `rclone lsf ./sample-source --recursive` ve `rclone lsf dosya-webdav:All/rclone-checks --recursive`.
3. Salt okunur karşılaştırmayı çalıştırın: `rclone check ./sample-source dosya-webdav:All/rclone-checks --download`.
4. `--one-way` yalnızca hedefe özgü dosyalar bekleniyorsa ve hata sayılmamalıysa ekleyin. Hedefte eksik kaynak dosyalarını gizlemek için kullanmayın.
5. Eksik, farklı ve okunamayan her yolu inceleyin. Ardından işlemin o anki durumunu `echo $?` veya PowerShell komutu `$LASTEXITCODE` ile alın.
6. Yerel kaynağını kaldırmadan önce indirilen bir dosyayı doğrulayın. `--download` kontrolü buluttaki baytları yeniden okur ve kotayı kullanır.

dosya.dev WebDAV tarihleri, ETag değerlerini ve kayıtlı bir SHA-256 özelliğini sunabilir. Ancak genel `other` arka ucu tam ve uyumlu sağlama toplamı karşılaştırmasını garanti etmez. Açıkça yapılan indirme karşılaştırması iki ağacı da değiştirmez.


<figure class="help-screenshot"><a href="/screenshots/developer-rclone-overview-2026-10-13.webp"><img src="/screenshots/developer-rclone-overview-2026-10-13.webp" alt="“rclone aktarımını sağlama toplamlarıyla doğrulayın” referansı: dosya.dev rclone genel bakış sayfası." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>“rclone aktarımını sağlama toplamlarıyla doğrulayın” için referans: dosya.dev rclone genel bakış sayfası. <a href="/screenshots/developer-rclone-overview-2026-10-13.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Kontrol ancak gereken her kaynak yolunun hedefteki baytları eşleştiğinde hatasız tamamlanır. Beklenen, yalnızca hedefteki öğeler ancak `--one-way` bilerek seçildiyse yok sayılır. Tüm uyuşmazlıklar düzeltilmek üzere kayıtta kalır.

HTTP `401`, `403`, `404`, `423` ve `429` hataları doğrulama hatasıdır, içerik eşleşmesi değildir. Yeniden kontrol etmeden erişim bilgisi, izin, yol, kilit veya Retry-After koşulunu çözün.

## İlgili rehberler

- [rclone ile kopyalayın](/integrations/rclone)
- [rclone ile indirin](/integrations/rclone-download)
