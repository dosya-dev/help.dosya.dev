---
{
  "articleId": "hc-text-editor-find-in-file",
  "locale": "tr",
  "revision": 1,
  "title": "dosya.dev metin dosyasında metin bulun",
  "summary": "CodeMirror düzenleyicisinde sözcük arayın. Dosyalar kısayollarını çalıştırmadan eşleşmeler arasında ilerleyin; kaydedene kadar belge değişmez.",
  "category": "files",
  "articleSlug": "text-editor-find-in-file",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-detect.ts ve apps/api/src/pages/api/upload/init.ts ile incelendi. Üretim davranışı sorgulanmadı; bu revizyon yayımlanmayı bekliyor. 2026-10-23 tarihli dar kaynak kontrolü: apps/web/src/pages/text-editor.tsx, apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-edit.ts, apps/web/src/lib/text-drafts.ts ve yükleme başlatma yolu. Tam sayfa düz metin/Markdown düzenleyicisi ile görüntüleyici üzerindeki düzenleme katmanı; güncel içerik yükleme, kaydetme, taslak ve istemcide çakışma kontrolleri açısından ayrıldı. İlk tam inceleme tarihi korundu; üretim sorgulanmadı.",
  "related": [
    "hc-edit-text",
    "hc-version-history"
  ],
  "keywords": [
    "metin düzenleyicisinde dosya içi arama",
    "Tarayıcıda metin düzenleme",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "0bfed7c62dac15ec193de988adb6ed1b9e68ebc7043e122c565b03a845dc44c9"
}
---
dosya.dev’in tarayıcı düzenleyicileri CodeMirror aramasını kullanır. **Dosyalar** bölümünden `.txt`, `.md` ve `.markdown` tam sayfa düzenleyicide, diğer tanınan okunabilir metinler görüntüleyici üzerindeki katmanda açılır. Arama yalnızca seçimi ve görünür alanı değiştirir; sürüm oluşturmaz.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/text-editor-find-in-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-find-in-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-find-in-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/text-editor-find-in-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/text-editor-find-in-file-workflow-map-2026-10-14.webp" alt="Desteklenen metin dosyasını açma, düzenleyici aramasını başlatma, eşleşmelerde ilerleme ve kaydetmeden aramayı kapatmanın temaya uyumlu dört adımı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>İş akışı, düzenleyici içi aramayı Dosyalar sayfasının arama kutusundan ayırır. <a class="workflow-map-full" href="/screenshots/text-editor-find-in-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-find-in-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-find-in-file-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Aramadan önce.** **Düzenle** düğmesi yalnızca metin olarak tanınan ad veya MIME türünde, en fazla 2 MiB boyutunda ve `full_lock` modunda olmayan dosyada görünür.

## Adımlar

1. Metin dosyasını **Dosyalar** bölümünde açıp görüntüleyici başlığında **Düzenle** seçin. Dosya adı çubuğu ve düzenlenebilir belge görünene kadar bekleyin. Tam sayfa düzenleyici güncel içeriği, katman ise önizlemede seçili sürümü yükler.
2. Windows/Linux’ta Ctrl+F, macOS’ta Command+F tuşlarına basın. Tam sayfa düzenleyici Markdown **Önizleme** modunda bile kendi arama çubuğunu açıp kaynak bölmesini gösterir. Katmanda önce belgeye tıklayıp CodeMirror’a odak verin.
3. CodeMirror arama paneline ayırt edici sözcük veya ifade yazın. Tam noktalama veya harf büyüklüğü seçeneklerini yalnızca panelde varsa ve gerekiyorsa kullanın.
4. Panel denetimleri veya gösterilen kısayollarla sonraki/önceki eşleşmeye geçin. Tarayıcı sayfa aramasının sayacına değil belgedeki etkin seçime bakın.
5. Eşleşme yoksa aramayı kısaltın; boşlukları, noktalama işaretlerini ve yüklenen içeriği kontrol edin. **Sürümler** bölümünden eski satırı seçmek yalnızca katmana eski baytları verir. Tam sayfa düzenleyici güncel içeriği getirir.
6. Bitince arama panelini kapatın. Yalnızca incelediyseniz düzenleyiciyi kapatın. Bilerek yaptığınız değişiklikleri tam sayfada **Kaydet**, katmanda **Sürümü kaydet** ile kaydedin.

**İki aramayı karıştırmayın.** **Dosyalarda ara…**, Dosyalar listesindeki dosya ve klasör adlarını arar. Düzenleyici odaktayken Ctrl/Command+F yüklenen belgede arar. Odak CodeMirror dışındaysa tarayıcının sayfa araması açılabilir.

## Beklenen sonuç

Düzenleyici aranan metnin geçtiği yerler arasında ilerler; dosya değişmez. Arama yeni sürüm oluşturmaz. Kaydetmek için tam sayfada **Kaydet**, katmanda **Sürümü kaydet** kullanılır.

## İlgili kılavuzlar

- [Desteklenen metni tarayıcıda düzenleyin](/files/edit-text)
- [İçeriği değiştirmeden sürümleri inceleyin](/files/version-history)
