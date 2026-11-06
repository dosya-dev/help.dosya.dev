---
{
  "articleId": "hc-preview-unsupported-download",
  "locale": "tr",
  "revision": 1,
  "title": "dosya.dev’in önizleyemediği dosya türünü ele alın",
  "summary": "Desteklenmeyen önizlemede Metin olarak aç ve İndir seçeneklerini doğru kullanın. İkili veriyi doğru yorumlayın, buluttaki özgünü değiştirmeyin.",
  "category": "files",
  "articleSlug": "preview-unsupported-download",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/components/file-viewer.tsx, apps/web/src/lib/helpers.ts, apps/web/src/lib/file-url.ts, apps/api/src/pages/api/files/[id]/download.ts kaynakları yerel olarak incelendi. Üretim davranışı denenmedi. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-preview-files",
    "hc-archive-preview"
  ],
  "keywords": [
    "desteklenmeyen önizlemeyi indirme",
    "belge ve veri önizlemeleri",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "9951ffc6d16988d48aa3d9a9e0316ab5235ce216be1b92ae552040fc85131c10"
}
---
Özel görüntüleyici dosyayı desteklemiyorsa dosya.dev uzantısını gösterip **Bu dosya türü için önizleme yok. Düz metin olarak açabilirsiniz. İkili veriler okunamayan karakterler olarak görünür.** iletisini gösterir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/preview-unsupported-download-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-unsupported-download-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-unsupported-download-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/preview-unsupported-download-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/preview-unsupported-download-help-workflow-2026-10-14.webp" alt="Desteklenmeyen dosya akışı: bilgileri doğrulayın, bozuk görünen ikili metni doğru yorumlayın, bilinmeyen indirmeyi doğrulayıp değişmemiş kopyayı uyumlu uygulamada açın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Desteklenmeyen dosya akışı: bilgileri doğrulayın, bozuk görünen ikili metni doğru yorumlayın, bilinmeyen indirmeyi doğrulayıp değişmemiş kopyayı uyumlu uygulamada açın. <a class="workflow-map-full" href="/screenshots/preview-unsupported-download-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-unsupported-download-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-unsupported-download-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

**Metin olarak aç** isteğe bağlı tanılama yoludur, dosyayı dönüştürmez. Metin görüntüleyicisi 2 MB üstünü reddeder ve normalde veri ikili görünürse uyarır. Bu seçeneği kullandığınızda ikili çıktının okunamayabileceğini kabul edersiniz. **İndir**, kilit modu ve izinler elverdiğinde kayıtlı veriyi değiştirmez.

## Adımlar

1. Görüntüleyici bilgilerinde dosya adını, uzantıyı, MIME türünü ve sürümü kontrol edin.
2. Yalnızca okunabilir metin olasıysa veya bilerek ham tanılama görünümü gerekiyorsa **Metin olarak aç** seçin.
3. Metin görünümündeki bozuk görünen ikili karakterleri kaynak bozulması saymayın.
4. Özgün uygulaması için değişmemiş dosyayı almak üzere **İndir** seçin.
5. Bilinmeyen çalıştırılabilir dosya veya arşivi açmadan kurumunuzun gerektirdiği tarama veya doğrulamayı yapın.
6. Kopyayı uyumlu uygulamada açıp içeriği doğrulayın. Biçim doğrulanana kadar bulut kaynağını değiştirmeyin.

Tam kilitli dosyanın verisi için önce kilit açılmalıdır. Salt görüntüleme dosyası yalnızca izinli sayfa içi yollarla önizlenebilir, ek olarak indirmeye izin vermeyebilir. İki işlem de yoksa uzantıyı değiştirmek yerine kilit durumunu ve erişiminizi doğrulayın.

## Beklenen sonuç

Desteklenmeyen dosya bilerek metin olarak incelenir veya uyumlu uygulama için verisi hiç değiştirilmeden indirilir. Önizleme özgünü yeniden yazmaz veya ikili verinin okunabilir olacağını vaat etmez.

## İlgili rehberler

- [Dosya önizleyin](/files/preview-files)
- [Arşivi inceleyin](/files/archive-preview)
