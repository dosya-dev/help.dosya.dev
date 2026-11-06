---
{
  "articleId": "hc-text-editor-open-file",
  "locale": "tr",
  "revision": 1,
  "title": "Metin dosyasını dosya.dev düzenleyicisinde açın",
  "summary": "2 MiB ve altındaki desteklenen metni açın. Tam sayfa düz metin/Markdown düzenleyicisini görüntüleyici katmanından ayırın; yükleme hatalarını tanıyın.",
  "category": "files",
  "articleSlug": "text-editor-open-file",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-detect.ts ve apps/api/src/pages/api/upload/init.ts ile incelendi. Üretim davranışı sorgulanmadı; bu revizyon yayımlanmayı bekliyor. 2026-10-23 tarihli dar kaynak kontrolü: apps/web/src/pages/text-editor.tsx, apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-edit.ts, apps/web/src/lib/text-drafts.ts ve yükleme başlatma yolu. Tam sayfa düz metin/Markdown düzenleyicisi ile görüntüleyici üzerindeki düzenleme katmanı; güncel içerik yükleme, kaydetme, taslak ve istemcide çakışma kontrolleri açısından ayrıldı. İlk tam inceleme tarihi korundu; üretim sorgulanmadı.",
  "related": [
    "hc-edit-text",
    "hc-version-history"
  ],
  "keywords": [
    "metin düzenleyicisinde dosya açma",
    "Tarayıcıda metin düzenleme",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "11424f9226d1cb779256aedbc6790a545b4384bcb69a631fe65441d0aacc311b"
}
---
Metin önizleme ve düzenleme aynı okunabilir tür algılayıcısını kullanır. **Düzenle** için iki koşul daha vardır: en fazla 2 MiB boyut ve dosyada tam kilit bulunmaması.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/text-editor-open-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-open-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-open-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/text-editor-open-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/text-editor-open-file-workflow-map-2026-10-14.webp" alt="Önizleme sürümünü seçme, düzenlemeye uygunluğu doğrulama, Düzenle’yi seçme ve CodeMirror’ın o baytları yüklediğini kontrol etmenin temaya uyumlu dört adımı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Harita, başlangıç içeriğini seçili salt okunur önizleme sürümünden alan görüntüleyici katmanını gösterir. Düz metin ve Markdown artık güncel içerikle ayrı tam sayfa düzenleyicide açılır. <a class="workflow-map-full" href="/screenshots/text-editor-open-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-open-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-open-file-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Tanınan metinler.** Yaygın düz metin, Markdown, JSON, YAML, CSV/TSV, XML, HTML/CSS, JavaScript/TypeScript, Python, SQL, kabuk, yapılandırma, altyazı ve kaynak kodu uzantıları kabul edilir. Metin MIME türleri ile `README`, `LICENSE`, `Dockerfile`, `Makefile` ve `.env` gibi uzantısız adlar da tanınır.

## Adımlar

1. **Dosyalar** bölümünde ada tıklayıp görüntüleyiciyi açın. `.txt`, `.md` ve `.markdown`, önizleme sürümünden bağımsız güncel içeriği getiren tam sayfa düzenleyiciyi kullanır. Diğer tanınan metinler katmanı kullanır. **En yeni** seçin veya başlangıç içeriği olması için bilerek eski sürümü seçin.
2. Desteklenmeyen dosya kartı yerine metin göründüğünü doğrulayın. Önizleme 2 MiB üzerini reddeder; dosyanın önizlemek için fazla büyük olduğunu belirtir.
3. Başlıkta **Düzenle** denetimini arayın. Dosya 2 MiB üzerindeyse veya kendi kilit modu `full_lock` ise bu denetim yoktur.
4. **Düzenle** seçin. Tam sayfa düzenleyici güncel dosya ayrıntılarını getirip güncel ham içeriği yeniden doğrular. Katman, eski içerik dâhil seçili önizleme sürümünün ham baytlarını getirir. İkisi de CodeMirror’ı satır kaydırmayla başlatır.
5. Dosya adını doğrulayın. Tam sayfada **Kaydet** vardır. Markdown ayrıca **Yan yana**, **Düzenle** ve **Önizleme** düzenlerini sunar. Dar ekranda **Düzenle** ve **Önizleme** bulunur. Katmanda **Sürümü kaydet** vardır; tanınan dillere sözdizimi desteği yüklenir.
6. Yükleme başarısızsa tam sayfada **Yeniden dene** içeren hata ekranı kalır. Katman kapanıp **Düzenleyici kullanılamıyor — Metin düzenleyicisi açılamadı.** bildirir. Yeniden denemeden erişimi ve bağlantıyı kontrol edin.

**Kodlama notu.** Önizleme, UTF-16 küçük ve büyük sonlu bayt sırası işaretlerini tanır. Düzenleyici yanıtı tarayıcı üzerinden metin olarak yükler. Kodlamaya duyarlı dosyayı düzenlemeden ayrı yerel kopya saklayın.

## Beklenen sonuç

Tam sayfa düzenleyici güncel düz metni veya Markdown içeriğini **Kaydet** ile açar. Katman, seçili önizleme sürümünü **Sürümü kaydet** ile açar. Yükleme hatası sürüm oluşturmaz; ilgili düzenleyicinin hata arayüzünde bildirilir.

## İlgili kılavuzlar

- [dosya.dev metin düzenleme akışını kullanın](/files/edit-text)
- [Dosyanın sürüm zaman çizelgesini inceleyin](/files/version-history)
