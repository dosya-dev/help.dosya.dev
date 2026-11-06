---
{
  "articleId": "hc-text-editor-version-conflict",
  "locale": "tr",
  "revision": 1,
  "title": "Metin düzenleme çakışmasından kurtulun",
  "summary": "Başka sürüm kaydedilmiş olabileceğinde tarayıcı düzenlemesini koruyun: taslağı saklayın, güncel içeriği açın, bilerek birleştirip bir kez kaydedin.",
  "category": "files",
  "articleSlug": "text-editor-version-conflict",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-detect.ts ve apps/api/src/pages/api/upload/init.ts ile incelendi. Üretim davranışı sorgulanmadı; bu revizyon yayımlanmayı bekliyor. 2026-10-23 tarihli dar kaynak kontrolü: apps/web/src/pages/text-editor.tsx, apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-edit.ts, apps/web/src/lib/text-drafts.ts ve yükleme başlatma yolu. Tam sayfa düz metin/Markdown düzenleyicisi ile görüntüleyici üzerindeki düzenleme katmanı; güncel içerik yükleme, kaydetme, taslak ve istemcide çakışma kontrolleri açısından ayrıldı. İlk tam inceleme tarihi korundu; üretim sorgulanmadı.",
  "related": [
    "hc-edit-text",
    "hc-version-history"
  ],
  "keywords": [
    "metin düzenleyicisi sürüm çakışması",
    "Tarayıcıda metin düzenleme",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "1a4a529da8907cb9aaf34c268afbab12d7d8223377a10f54b1d598f60a5e8c39"
}
---
`.txt`, `.md` ve `.markdown` için tam sayfa düzenleyici kayıttan önce güncel dosya ayrıntılarını kontrol edip **Bu dosya, açtığınızdan beri değiştirildi.** uyarısını gösterebilir. Diğer metinlerin görüntüleyici katmanında bu kontrol yoktur. İkisi de son yazmayı atomik yapmak için `expected_version` göndermez. Tam sayfa kontrolüyle yükleme arasında yapılan değişiklik dışlanamaz.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/text-editor-version-conflict-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-version-conflict-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-version-conflict-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/text-editor-version-conflict-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/text-editor-version-conflict-workflow-map-2026-10-14.webp" alt="Kaydedilmemiş taslağı kopyalama, kaydetmeden kapatma, en yeniyi açma ve Sürümü kaydet’ten önce birleştirmenin temaya uyumlu dört adımı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Harita, taslağı elle saklamayı ve birleştirmeyi gösterir. Bu, görüntüleyici katmanında gereklidir; tam sayfanın kayıt öncesi çakışma kontrolü yanında da yararlıdır. <a class="workflow-map-full" href="/screenshots/text-editor-version-conflict-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-version-conflict-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-version-conflict-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Başka istemcinin aynı dosyayı kaydettiğini öğrenince düzenlemeyi durdurun. Tam sayfa değişiklik bildiriyorsa incelerken **İptal** seçin; otomatik olarak **Üzerine yaz** seçmeyin.
2. Tam taslağı yerel düzenleyiciye veya güvenli geçici dosyaya kopyalayın. Katman kaydedilmemiş içeriği yalnızca bellekte tutar. Tarayıcı depolaması varsa tam sayfa yerel taslak saklar; bu bulut kaydı veya garantili kurtarma değildir.
3. **Sürümler** ve güncel içeriği inceleyin. Tam sayfadaki **Kopya olarak kaydet**, taslağı aynı klasörde ayrı dosyada tutup o kopyayı açar. Ya da ayrılmadan yerelde saklayın. Kaydedilmemiş değişiklikle gezinirken **Düzenlemeye devam et** veya **Değişiklikleri at** sunulur. Atmak yerel taslağı da temizler.
4. **Düzenle** ile güncel içeriği yeniden açıp yalnızca amaçlanan değişiklikleri birleştirin. Tam sayfa her zaman güncel baytları getirir. Katman için Düzenle’yi yeniden açmadan önizlemede **En yeni** seçin.
5. Tam sayfada **Kaydet**, katmanda **Sürümü kaydet** seçin. Tam sayfanın **Üzerine yaz** işlemi, çakışma uyarısından sonra taslağı bilerek yeni güncel sürüm olarak kaydeder; belgeleri birleştirmez. Hatada taslağı saklayın. Belirsiz yanıttan sonra yeniden denemeden güncel içeriği kontrol edin.
6. **Sürümler** bölümünü açıp yeni **En yeni** satırını inceleyin. Kabul edilen değişikliklerle birleştirdiğiniz düzenlemeleri içerdiğini doğrulayın.

**Koordinasyon neden hâlâ gerekir?** Yükleme API’si `expected_version` destekler; eski durumdaki istemciyi `409 version_conflict` ile reddedebilir. İki tarayıcı düzenleyicisi de bunu göndermez. Tam sayfanın ayrı ön kontrolü yararlıdır; atomik garanti değildir. Katmanda benzer uyarı yoktur. Düzenlemeleri koordine edip son sonucu inceleyin.

**Yanlışlıkla kayıttan sonra kurtarma.** Eski sürüm saklama ve sürüm sınırları içinde kaldığı sürece önizleyip en yeni satırla karşılaştırın. Değişiklikleri ileriye birleştirin veya geçmişi silmek yerine yeni sürüm oluşturan **Geri yükle** seçeneğini kullanın.

## Beklenen sonuç

Son en yeni sürüm, bilerek kabul edilen değişiklikleri içerir veya taslak ayrı kopyada korunur. Güncel içeriği kontrol etmiş, istemcinin çakışma kontrolünü atomik yazma garantisi saymamış olursunuz.

## İlgili kılavuzlar

- [Mevcut tarayıcı denetimleriyle metin düzenleyin](/files/edit-text)
- [Yalnızca yeni sürüm eklenen dosya geçmişini kullanın](/files/version-history)
