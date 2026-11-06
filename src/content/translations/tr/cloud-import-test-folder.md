---
{
  "articleId": "hc-cloud-import-test-folder",
  "locale": "tr",
  "revision": 1,
  "title": "Deneme için tek sağlayıcı klasörü aktarın",
  "summary": "Büyük taşımadan önce alt ağaç keşfini, dönüşümü, izinleri ve hedef kurallarını sınayan düşük riskli klasör içe aktarması yapın.",
  "category": "integrations",
  "articleSlug": "cloud-import-test-folder",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/api/src/lib/cloud-import/discover.ts, apps/api/src/lib/cloud-import/discover-d1.ts ve apps/api/src/lib/cloud-import/transfer.ts üzerinden yerel koddan incelendi. “Deneme için tek sağlayıcı klasörü aktarın” canlı davranışı denenmedi; bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-browse-provider"
  ],
  "keywords": [
    "buluttan test klasörü aktarma",
    "buluttan içe aktarma sağlayıcı denetimleri",
    "dosya.dev yardımı",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "b8de872ee1b772b52d24a329979fcae1d6549c8442a2b8b26e6dc202bf949a9b"
}
---
Yararlı deneme klasöründe birkaç küçük olağan dosya, bir alt klasör ve gerekiyorsa sağlayıcıya özgü belge bulunur. Mevcut içe aktarmalar etkin çalışma alanı köküne yöneldiği için deneme köküne benzersiz ad verin.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-test-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-test-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-test-folder-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-test-folder-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-test-folder-help-workflow-2026-10-14.webp" alt="Klasör deneme haritası: sayısı bilinen küçük, gizli olmayan klasörü seçin. Hedef alanı ve yükleme iznini doğrulayın. Klasörü seçip 1 seçildi ve çalışma alanı kökünü kontrol edin. Büyütmeden önce dosya.dev kopyasını tarayıp örnek dosyaları açın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Harita, sayısı bilinen küçük ve gizli olmayan sağlayıcı klasörünü seçmeyle başlar; büyütmeden önce dosya.dev kopyasını tarayıp örnek dosyaları açmayla biter. <a class="workflow-map-full" href="/screenshots/cloud-import-test-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-test-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-test-folder-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Benzersiz adlı, alt öğe sayısı bilinen ve gizli içerik taşımayan sağlayıcı klasörü oluşturun veya seçin. Elle inceleyebileceğiniz kadar küçük tutun.
2. dosya.dev içinde istenen çalışma alanına geçin; rolünüzde içe aktarma işlerinin gerektirdiği `upload_files` iznini doğrulayın.
3. Eşleşen sağlayıcı hesabında test klasörünü inceleyin; tüm dönüşüm etiketlerini veya **İçe aktarılamaz** satırlarını not edin.
4. Üst klasöre dönüp test klasörünün kendisini seçin; **1 seçildi · İçe aktarma hedefi: çalışma alanı kökü** bilgisini doğrulayıp **İçe aktar** seçin.
5. Keşif **İçe aktarma hazırlanıyor.** durumundan aktarıma geçene kadar izleyin; son bildirimin tamamlanan, atlanan ve tamamlanamayan toplamlarını saklayın.
6. dosya.dev içindeki yeni kökü açıp alt dalı izleyin; büyütmeden önce her örnek dosyayı indirip veya önizleyip kontrol edin.

Alt ağaç keşfi, aynı adlı klasörleri oluşturarak veya yeniden kullanarak uzak yapıyı korur. Desteklenmeyen sağlayıcı nesneleri atlanır; dışa aktarılan özgün belgeler gösterilen Office veya PDF uzantısını alır. Çalışma alanının uzantı, dosya boyutu ve kullanılabilir depolama ilkeleri keşfedilen her dosyada geçerlidir.

## Beklenen sonuç

Benzersiz adlı test kökü etkin çalışma alanı kökünde görünür, alt yapısı korunur ve desteklenen her örnek açılır. Büyük içe aktarma başlamadan her atlama veya hata açıklanır.

## İlgili kılavuzlar

- [Bulut hesabı bağlayın](/integrations/connect-cloud-account)
- [Sağlayıcı dosyalarına göz atın](/integrations/cloud-import-browse-provider)
