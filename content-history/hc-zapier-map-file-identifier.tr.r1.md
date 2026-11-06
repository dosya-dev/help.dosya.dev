---
{
  "articleId": "hc-zapier-map-file-identifier",
  "locale": "tr",
  "revision": 1,
  "title": "Zapier içinde dosya.dev dosya kimliğini eşleyin",
  "summary": "Zapier içinde sabit File ID değerini eşleyin. Kökü bilinmeyen klasörden ayırın ve işlemlerin sürümler boyunca doğru dosyayı hedeflemesini sağlayın.",
  "category": "integrations",
  "articleSlug": "zapier-map-file-identifier",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/zapier/src/lib/file-row.js, apps/zapier/src/triggers/new-file.js, apps/zapier/src/searches/find-file.js ve apps/zapier/src/lib/files.js üzerinde yerel kaynak incelemesi yapıldı. “Zapier içinde dosya.dev dosya kimliğini eşleme” üretimde denenmedi. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-zapier-connect",
    "hc-zapier-troubleshoot"
  ],
  "keywords": [
    "zapier dosya kimliği eşleme",
    "Zapier iş akışı güvenilirlik ayrıntıları",
    "dosya.dev yardım",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "6a307458d91413f172844e7b51a473d35354969fbec6bb9e4d9fd51b786a40a6"
}
---
dosya.dev dosya adları yinelenebilir ve değişebilir. Zapier, sabit kimliği hem `id` hem de `file_id` olarak verir. İkisi aynı dosya kaydını belirtir. `name` ise görüntüleme verisidir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/zapier-map-file-identifier-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-map-file-identifier-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-map-file-identifier-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/zapier-map-file-identifier-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/zapier-map-file-identifier-help-workflow-2026-10-14.webp" alt="Benzersiz dosyayı deneme, File ID veya file_id eşleme, null folder_id değerini kök sayma ve hedef kimliği kaynakla karşılaştırma." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dört panel: benzersiz dosyayı deneme, File ID veya file_id eşleme, null folder_id değerini kök sayma ve sonraki kimliği kaynakla karşılaştırma. <a class="workflow-map-full" href="/screenshots/zapier-map-file-identifier-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-map-file-identifier-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-map-file-identifier-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Kaynak dosya.dev tetikleyicisinde veya **Find a File** adımında benzersiz adlı, hassas bilgi içermeyen bir dosyayla test yapıp dönen alanları inceleyin.
2. **File ID** (`file_id`) değerini dosya isteyen sonraki dosya.dev işlemlerine eşleyin. Üst düzey `id` aynı değerdir. Zapier tetikleyici teslimatlarını tekilleştirebilsin diye bulunur.
3. **File name** değerini kimlik olarak eşlemeyin. İki klasörde aynı ad bulunabilir. Sonradan yeniden adlandırmak sabit dosya kimliğini değiştirmez.
4. `folder_id` değerini yalnızca yönlendirme için kullanın. `null` klasör kimliği açıkça çalışma alanının kökü demektir. Entegrasyonun klasörü inceleyemediği anlamına gelmez.
5. Sürüm önemliyse **New File** web kancasından veya tetikleyici örneğinden `version` değerini kullanın. **Find a File** sürüm garantisi vermez. İki arama yolu tutarlı sürüm alanı döndürmez.
6. Sonraki adımda bir test yapıp dönen dosya kimliğini kaynak çıktıyla karşılaştırın. Kayıtlı örnek kullanıyorsanız test kaydının hâlâ var olduğunu ve seçili alana ait olduğunu doğrulamak için yayımlamadan önce örneği yenileyin.

Tetikleyicinin `file` alanı gerektiğinde çözülen bir işaretçidir. Zapier baytları yalnızca sonraki bir adım alanı gerçekten kullanınca indirir. Yalnızca ad veya kimlik eşlemek dosyayı aktarmaz, indirme veri çıkışı tüketmez.

<figure class="help-screenshot"><a href="/screenshots/zapier-integration-overview-2026-10-13.webp"><img src="/screenshots/zapier-integration-overview-2026-10-13.webp" alt="Zapier içinde dosya.dev dosya kimliğini eşleme: dosya.dev Zapier entegrasyonu genel bakış sayfası." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Zapier içinde dosya.dev dosya kimliğini eşleme: dosya.dev Zapier entegrasyonu genel bakış sayfası. <a href="/screenshots/zapier-integration-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

İşlem tam, sabit dosya.dev dosya kimliğini alır. Adlar yinelense veya dosya yeni sürümler alsa bile doğru kaydı hedefler. Klasör yönlendirmesinde `null` kök sayılır. Arama yanıtında sürüm yoksa iş akışları sürüm uydurmaz.

## İlgili kılavuzlar

- [dosya.dev ile Zapier bağlantısı](/integrations/zapier)
- [Zapier sorunlarını giderme](/troubleshooting/zapier)
