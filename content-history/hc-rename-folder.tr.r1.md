---
{
  "articleId": "hc-rename-folder",
  "locale": "tr",
  "revision": 1,
  "title": "İçeriği kaybetmeden klasörü yeniden adlandırın",
  "summary": "dosya.dev klasörünü içeriği taşımadan veya yeniden yüklemeden adlandırın. Tam ad sınırlarını kullanın, aynı düzeyde ad veya izin çakışmasını çözün.",
  "category": "files",
  "articleSlug": "rename-folder",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/pages/files.tsx, apps/mobile/src/files/mutations.ts, apps/desktop/src/renderer/pages/FileBrowserPage.tsx, apps/api/src/pages/api/folders/[id]/rename.ts, packages/shared/src/validation/policy.ts ve yeniden adlandırma çakışma testleri yerel olarak incelendi. Belge güncellemesinde üretim davranışı test edilmedi.",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "klasör yeniden adlandırma",
    "klasör yönetimi",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "47f2ec9de66b02a2d2d2779163851f64e174d1844004d321e8529a5292b7c4da"
}
---
Yeniden adlandırma mevcut üst klasör altında tek etiketi değiştirir. Klasör kimliği, alt öğeleri, kayıtlı dosya baytları ve alan kullanımı aynı kalır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rename-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rename-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rename-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rename-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rename-folder-workflow-map-2026-10-14.webp" alt="Üst ve alt ağaç sabit kalırken klasör etiketini değiştiren dosya.dev Yeniden adlandır penceresi." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Yeniden adlandırmada aynı klasör satırına yeni etiket yazılır. Üst klasörün yol tabanlı listeleri yenilenir. <a class="workflow-map-full" href="/screenshots/rename-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rename-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rename-folder-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

- Güncel rolünüz `rename_folders` iznini içermelidir. İzin yoksa web, mobil ve masaüstü **Yeniden adlandır** gizler.
- Klasör adı, baştaki ve sondaki boşluklar çıkarılınca 1–100 karakterlik tek yol parçasıdır. `/`, `\`, denetim karakterleri, `.` ve `..` geçersizdir.
- Mevcut üst klasörde önerilen adlı mevcut kardeş klasörü kontrol edin. Sunucu birleştirmek yerine çakışmayı reddeder.
- Kilitli WordPress yedeğindeki veya korunan yedek ilişkisi içeren klasör, yedek kilidi izin verene kadar yeniden adlandırılamaz.

## Adımlar

1. Klasörün bağlam veya eylem menüsünde **Yeniden adlandır** seçin.
2. **Yeniden adlandır** penceresinde adı değiştirin. İç içe yol girmeyin. Üst klasörü değiştirmek için **Taşıma hedefi seç…** kullanın.
3. **Yeniden adlandır** düğmesine veya Enter tuşuna basın.
4. **Yeniden adlandırıldı** veya **Yeniden adlandırıldı: klasör.** bekleyin.
5. Mevcut üst klasörü yenileyip yeni adlı klasörü açın.
6. Alt ağacın erişilebilirliğini doğrulamak için gezinme yolunu ve bir alt dosyayı inceleyin.

<figure class="help-screenshot"><a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="Yeni adlı klasörü aynı üst konumda gösteren dosya.dev klasör ağacı." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Yeni adlı öğe aynı ağaç düzeyinde kalır. Senkronizasyon ve protokol istemcileri için yalnızca yol parçası değişir. <a href="/screenshots/move-file-picker-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Aynı klasör kimliği aynı üst klasörde yeni adla görünür. Alt klasör ve dosyalar yeniden yazılmaz. Kimlik tabanlı paylaşım aynı klasöre işaret eder. Eski yolu kullanan WebDAV, S3, masaüstü senkronizasyonu veya yerel yer imleri yeni yola göre güncellenmelidir.

## Sorun giderme

- **“Ad gerekli”** En az bir boşluk dışı karakter girin.
- **“Ad çok uzun. En çok 100 karakter olabilir.”** Adı kısaltın. Uzunluk, baştaki ve sondaki boşluklar çıkarıldıktan sonra ölçülür.
- **“Ad geçersiz karakterler içeriyor. Bunları kaldırın.”** Ayırıcıları, denetim karakterlerini veya adın bütünü olan `.` veya `..` değerini kaldırın.
- **“A folder with this name already exists in this folder.”** Benzersiz kardeş ad seçin. Reddedilen istek asıl adı ve içeriği değiştirmez.
- **“You don’t have permission to rename folders.”** Alan yöneticisinden `rename_folders` isteyin.
- **Eski ad başka cihazda kalıyor.** Dizini yenileyin veya istemcinin sonraki senkronizasyon anlık görüntüsünü bekleyin. Eski liste görünürken ikinci klasör oluşturmayın.

## İlgili rehberler

- [Dosyaları düzenleyin](/files/organize-files)
- [Dosyaları taşıyıp yeniden adlandırın](/files/move-and-rename)
