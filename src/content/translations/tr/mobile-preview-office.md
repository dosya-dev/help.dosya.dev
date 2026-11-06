---
{
  "articleId": "hc-mobile-preview-office",
  "locale": "tr",
  "revision": 2,
  "title": "Mobilde Office belgesi önizleyin",
  "summary": "Mobilde Office dosyasını sunucunun PDF dönüşümüyle önizleyin, 50 MiB kaynak sınırını öğrenin; hazırlık ve erişim hatalarını giderin.",
  "category": "files",
  "articleSlug": "mobile-preview-office",
  "status": "published",
  "lastReviewed": "2026-10-23",
  "verification": "2026-10-14 tarihinde apps/mobile/src/viewer/stages/OfficeStage.tsx, apps/mobile/src/viewer/officePreview.ts, apps/mobile/src/viewer/useFilePreview.ts, apps/api/src/pages/api/files/[id]/preview-pdf.ts yerel kaynakları incelendi. Üretim davranışı test edilmedi; revizyon yayımlanmayı bekliyor. 2026-10-23 tarihli dar kaynak kontrolü: apps/mobile/src/files/fileUrl.ts ve apps/mobile/src/viewer/useFilePreview.ts, preview-pdf isteğinde eski sürüm parametresi göndermez. Mobil Sürümler ekranı önizleme seçimi değil geri yükleme sunar. apps/api/src/pages/api/files/[id]/preview-pdf.ts ve apps/api/src/lib/onlyoffice/convert.ts kaynaklarında kaynak/PDF sınırının 50 * 1024 * 1024 bayt olduğu doğrulandı. Eski 50 MB birimini tekrarlayan genel akış görseli incelenip kaldırıldı; adımlar korundu. İlk tam inceleme tarihi korundu; üretimde dönüşüm yapılmadı.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "mobil Office önizleme",
    "mobil belge önizlemeleri",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 7,
  "sourceHash": "c4433b46cb759bd6e9a96b6c617534e33f7bbe2246273024a8ec649a2f6c5994"
}
---
Mobil uygulama desteklenen Office dosyasının güncel sürümünü sunucuda PDF’ye dönüştürerek gösterir. Görüntüleyici salt okunurdur; düzenleme web düzenleyicisinde kalır. Tam kilitli, salt görüntüleme, gizli veya erişilemez dosya dönüştürülmez.

Hizmet DOCX, XLSX, PPTX ve eski DOC/XLS/PPT ailelerini destekler. Kaynak en fazla 50 MiB (52.428.800 bayt) olmalıdır; dönüştürülen PDF de aynı 50 MiB sınırına tabidir. Güncel dönüşüm önbelleğe alınabilir. Mobil Office önizlemesi güncel sürümü ister. Mobil Sürüm geçmişini açmak eski önizlemeyi seçmez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-preview-office-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-office-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-office-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-preview-office-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-preview-office-help-workflow-2026-10-14.webp" alt="Office belgesini açma, dönüşümü bekleme ve boyut veya hazırlık hatalarını giderme: dört adım." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Güncel Office dosyasını açın ve PDF'ye dönüştürülmesini bekleyin. Hazırlık tamamlanmazsa indirme veya yeniden deneme yönergesini izleyin. <a class="workflow-map-full" href="/screenshots/mobile-preview-office-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-office-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-office-help-workflow-2026-10-14-dark.webp">Tam boyutlu ekran görüntüsünü açın</a>.</figcaption></figure>

## Adımlar

1. Doğru çalışma alanında **Dosyalar** bölümünü açıp belgeyi tam adıyla seçin.
2. Kilit işareti varsa izinli indirme yolunu kullanın. Mobil parola koşulu geçilse bile PDF dönüşümü tam kilitli veya salt görüntüleme kaynak baytını kabul etmez.
3. **Önizleme hazırlanıyor…** sırasında bekleyin. Mobil üç saniyede bir kontrol eder; 20 hazırlık denemesine izin verir.
4. PDF açılınca sayfalardan kaynak başlık veya değeri doğrulayın.
5. **Bu dosya önizlenemeyecek kadar büyük. Dosyayı indirin.** varsa indirin; kaynak veya dönüştürülen PDF 50 MiB sınırını aşmıştır.
6. **Bu dosya türü önizlenemiyor.** veya **Bu dosyanın önizlemesi hazırlanamadı.** için erişim ve biçimi doğrulayın. Aslı indirin veya hizmet düzelince yeniden deneyin.

503, dönüşümün sürdüğünü belirtir; belge bozuk demek değildir. Yaklaşık bir dakika ve buna eklenen istek süreleri boyunca yapılan 20 kontrolden sonra istemci sorgulamayı durdurup işlemin uzun sürdüğünü söyler. Desteklenmeyen biçimde kendi indirme yönlendirmesi; eksik, gizli, kilitli ve diğer hatalarda genel hazırlık iletisi görünür.

## Beklenen sonuç

Desteklenen belgenin güncel sürümü okunabilir PDF olarak açılır. Üretilemezse boyut, tür, süre veya hazırlığa özgü durum gösterilir; asıl dosya indirmeye açık kalır.

## İlgili kılavuzlar

- [Mobilde dosyalara göz atın](/files/mobile-browse-files)
- [Mobilde indirin](/files/mobile-download-file)
