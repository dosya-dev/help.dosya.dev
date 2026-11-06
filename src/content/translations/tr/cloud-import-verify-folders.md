---
{
  "articleId": "hc-cloud-import-verify-folders",
  "locale": "tr",
  "revision": 1,
  "title": "İçe aktarılan klasör yapısını doğrulayın",
  "summary": "Birleşen adları, atlanan nesneleri, dönüşümleri ve son iş sayılarını hesaba katarak kaynak ile dosya.dev kontrol noktalarında yapıyı doğrulayın.",
  "category": "integrations",
  "articleSlug": "cloud-import-verify-folders",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/api/src/lib/cloud-import/discover.ts, apps/api/src/lib/cloud-import/discover-d1.ts, apps/api/src/lib/cloud-import/transfer.ts ve apps/web/src/lib/cloud-import-toasts.ts üzerinden yerel koddan incelendi. “İçe aktarılan klasör yapısını doğrulayın” canlı davranışı denenmedi; bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-progress"
  ],
  "keywords": [
    "buluttan aktarılan klasörleri doğrulama",
    "buluttan içe aktarma işlemleri",
    "dosya.dev yardımı",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "a44337d0388b0d5c83d9b5bc8e2cdfac91da0be9c535ab52232af919d1b406ce"
}
---
Klasör yapısını keşif sırasında değil, son bildirimden sonra doğrulayın; sağlayıcı ağacı taranırken toplamlar büyür. Tek üst düzey sayıya güvenmek yerine farklı derinliklerde kontrol noktaları kullanın.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-verify-folders-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-verify-folders-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-verify-folders-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-verify-folders-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-verify-folders-help-workflow-2026-10-14.webp" alt="Klasör doğrulama haritası: kaynak kök, orta ve en derin klasörde kontrol noktaları kaydedin. Son tamamlanan, atlanan ve tamamlanamayan sayılarını saklayın. Üç hedef noktasını kaynak adları ve dönüşümlerle karşılaştırın; her birinde dosya açıp içeriği doğrulayın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Harita, kaynakta kök, orta ve en derin klasör kontrol noktalarını kaydetmeyle başlar; her noktada dosya açıp aktarılan içeriği doğrulamayla biter. <a class="workflow-map-full" href="/screenshots/cloud-import-verify-folders-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-verify-folders-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-verify-folders-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Kaynaktaki seçili kökleri kaydedin; kökte, orta klasörde ve en derin anlamlı dalda alt öğe sayısı kontrol noktası belirleyin.
2. **İçe aktarma tamamlandı** veya başka son bildirimi bekleyip tamamlanan, atlanan ve tamamlanamayan sayıları saklayın.
3. Etkin dosya.dev çalışma alanı kökünü açın; seçili her uzak klasörü oluşturulan veya yeniden kullanılan üst düzey klasörle eşleştirin.
4. İçe aktarılan üç kontrol noktasını izleyin; adları, desteklenmeyen atlamaları ve özgün belge dışa aktarma uzantılarını karşılaştırın.
5. Her noktadan en az bir dosya açıp içeriği doğrulayın; yalnızca adın görünmesi aktarım bütünlüğünü kanıtlamaz.
6. Sağlayıcı bağlantısını kesmeden veya kaynağı silmeden önce eksik dosyaları aynı ad çakışmaları ve çalışma alanı ilkeleri açısından inceleyin.

Seçili klasör, alt öğeleri keşfedilmeden eşlenir; aynı üst klasördeki mevcut aynı adlı klasör yeniden kullanılır. Varsa sağlayıcı kaynak zamanları saklanır; Dropbox klasörleri bunları sağlamaz, doğrudan seçili köklerde de iletilen tarih yoktur. Son durum kartları web arayüzünde geçmiş olarak tutulmaz.

## Beklenen sonuç

İncelenen her kaynak yolu amaçlanan dosya.dev klasörüne ulaşır; desteklenen dosyalar açılır. Farklar dönüşüm, atlama, çakışma, iptal veya ilkeyle açıklanır. Uzlaştırma tamamlanana kadar sağlayıcı bağlı kalır.

## İlgili kılavuzlar

- [Bulut hesabı bağlayın](/integrations/connect-cloud-account)
- [İçe aktarmayı izleyin](/integrations/import-progress)
