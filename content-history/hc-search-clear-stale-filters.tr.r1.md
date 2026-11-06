---
{
  "articleId": "hc-search-clear-stale-filters",
  "locale": "tr",
  "revision": 1,
  "title": "Eski arama filtrelerini temizleyin",
  "summary": "Web aramasının gerçek kısıtlarını kaldırın: sonuç sekmesini sıfırlayın, ext belirtecini ve sorguyu temizleyin. Genel Arama ile Dosyalar filtrelerini ayırın.",
  "category": "files",
  "articleSlug": "search-clear-stale-filters",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/search.tsx, apps/web/src/components/layout/global-search.tsx, apps/api/src/lib/listing/file-search-core.ts, apps/web/src/pages/files.tsx üzerinden yerel kaynak kod incelendi. Üretim davranışı denenmedi; bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-search-files",
    "hc-search-file-type"
  ],
  "keywords": [
    "eski arama filtrelerini temizleme",
    "gelişmiş dosya arama ayrıntıları",
    "dosya.dev yardımı",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "a0f603586eb9e825de0bae4c140bde1db0fd485cfb0dc6b6988f3fa36e852d83"
}
---
dosya.dev içinde iki ayrı arama vardır. Üst çubuk araması ve `/search`, etkin çalışma alanını sorgular. **Dosyalar** araç çubuğu araması ise klasör, kenar çubuğu filtresi veya grup görünümü içinde de olabilir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/search-clear-stale-filters-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-clear-stale-filters-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-clear-stale-filters-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/search-clear-stale-filters-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/search-clear-stale-filters-help-workflow-2026-10-14.webp" alt="Aramayı sıfırlama akışı: sonuçlarda Tümü seçin, sorguyu temizleyip değiştirin, Dosyalar kenar çubuğu görünümünü sıfırlayın; doğru çalışma alanında yeniden arayın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Aramayı sıfırlama akışı: sonuçlarda Tümü seçin, sorguyu temizleyip değiştirin, Dosyalar kenar çubuğu görünümünü sıfırlayın; doğru çalışma alanında yeniden arayın. <a class="workflow-map-full" href="/screenshots/search-clear-stale-filters-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-clear-stale-filters-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-clear-stale-filters-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

Sonuç sayfasında yalnızca **Tümü**, **Dosyalar**, **Klasörler**, **Paylaşılanlar** ve **Dosya istekleri** sekmeleri vardır. Dosya türü sorguda `ext:pdf` biçiminde belirtilebilir. O sayfada tarih veya klasör filtresi etiketleri yoktur. Dosyalar içinde gezinti yolu, kenar çubuğu seçimi, grup ve arama kutusu ayrı kısıtlardır.

## Adımlar

1. Kategori sekmesi geçerli sonuç türünü gizlemesin diye sonuç sayfasında **Tümü** seçin.
2. Uzantı kısıtını istemiyorsanız baştaki veya sondaki `ext:_type_` belirtecini kaldırın.
3. Sorgu alanını tümüyle temizleyin; yeni adı tırnak işareti veya eski ek metni olmadan girin.
4. Bunun yerine **Dosyalar** kullanıyorsanız **Dosyalarda ara…** kutusunu temizleyin. Gezinti yolunu, grubu ve etkin kenar çubuğu satırını inceleyin.
5. Dosyalar kenar çubuğunda **Tümü** seçin. Başka içerik veya durum görünümü etkin kaldıysa **Tüm dosyaları göster** kullanın.
6. Temizlenen aramayı doğru çalışma alanında çalıştırın; öğe açmadan önce sonuç sayılarını doğrulayın.

`ext:` belirteci büyük/küçük harf ayırmaz, isteğe bağlı nokta kabul eder ve 1–16 harf veya rakam içermelidir. Yalnızca baştaki ve sondaki belirteçler filtre olarak ayrıştırılır. Sonuç sekmesini değiştirmek yerelde gösterileni değiştirir; çalışma alanına daha geniş sorgu göndermez.

## Beklenen sonuç

Sonraki arama yalnızca yeni sorguyu ve etkin çalışma alanını yansıtır. Kalan klasör veya tür kısıtı, sonuç sayfasının hayali filtresi olarak gizlice taşınmaz; Dosyalar gezinti yolunda veya kenar çubuğunda görünür.

## İlgili kılavuzlar

- [Dosya arayın](/files/search-files)
- [Aramayı dosya türüne göre filtreleyin](/files/search-file-type)
