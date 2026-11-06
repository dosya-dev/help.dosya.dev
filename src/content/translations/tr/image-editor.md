---
{
  "articleId": "hc-image-editor",
  "locale": "tr",
  "revision": 1,
  "title": "Web uygulamasında görsel düzenleyin",
  "summary": "dosya.dev önizlemesinden tarayıcı görsel düzenleyicisini açın. Kırpın veya açıklama ekleyin, yeni sürüm kaydedin ve yükleme/kaydetme hatalarını giderin.",
  "category": "files",
  "articleSlug": "edit-image",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-15 tarihinde apps/web/src/components/file-viewer.tsx, apps/web/src/lib/helpers.ts, yükleme oturumu akışı ve src/pages/image-editor.astro üzerinden kaynaklar incelendi. Düzenleyici üretim dosyalarında kullanılmadı.",
  "related": [
    "hc-media-preview",
    "hc-version-history",
    "hc-preview-image-load-failure",
    "hc-web-command-search"
  ],
  "keywords": [
    "çevrimiçi görsel düzenleyici",
    "bulut depolamada görsel düzenleme",
    "çevrimiçi görsel kırpma",
    "görsele açıklama ekleme",
    "görsel sürüm geçmişi",
    "tarayıcı fotoğraf düzenleyici"
  ],
  "sourceRevision": 1,
  "sourceHash": "ab35c273347481f8556fda491eea5892b60adcd3a112fcfc5f27abdbf9fd87fb"
}
---
dosya.dev desteklenen görseli indirip yeniden yüklemeden web önizlemesinde düzenleyebilir. Düzenleyicide kırpma, döndürme, boyutlandırma, açıklama, çizim, filtre, ayarlama, çıkartma ve çerçeve bulunur. Kayıt başarılı olursa sonuç **aynı dosyanın yeni sürümü** olarak yüklenir.

Web önizlemesi PNG, JPG/JPEG, GIF, WebP, AVIF, BMP, SVG, ICO, HEIC ve HEIF adlarında **Düzenle** sunar. Gerçek çözümleme tarayıcıya ve dosya baytlarına bağlıdır. TIFF ve DNG bu düzenleyici yolunda açılmaz.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/image-editor-workflow-map-2026-10-15.webp" data-light-href="/screenshots/image-editor-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/image-editor-workflow-map-2026-10-15-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/image-editor-workflow-map-2026-10-15-dark.webp" type="image/webp" /><img src="/screenshots/image-editor-workflow-map-2026-10-15.webp" alt="Dosya önizlemesini açmaktan denetleyicide yeni kaydedilmiş sürümü kontrol etmeye uzanan web görsel düzenleme şeması." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Adı doğrulayıp sınırlı görsel değişikliği yapın. Paylaşmadan veya eski revizyonu silmeden yeni sürümü doğrulayın. <a class="workflow-map-full" href="/screenshots/image-editor-workflow-map-2026-10-15.webp" data-light-href="/screenshots/image-editor-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/image-editor-workflow-map-2026-10-15-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar: görsel düzenleyip kaydedin

1. **Dosyalar** bölümünü açıp amaçlanan çalışma alanı ve klasörü seçin. Görsele basıp önizlemesini açın.
2. Üst çubukta **Düzenle** seçmeden tam adı ve güncel sürümü doğrulayın.
3. Düzenleyici katmanının dosyayı yüklemesini bekleyin. İlgili kırpma, döndürme, açıklama, filtre, ayarlama, çıkartma veya çerçeve kontrolünü kullanın.
4. Tüm görseli uygun yakınlaştırmada önizleyip işlemeden önce yanlışlıkla yapılan değişiklikleri geri alın.
5. Düzenleyicinin kaydetme veya işleme eylemini bir kez kullanıp **Kaydedildi — Görsel yeni sürüm olarak kaydedildi.** bildirimini bekleyin.
6. Denetleyicide **Sürümler** sekmesini açıp en yeni kaydı seçin. Düzenlenmiş dosyayı dağıtmadan önce önceki sürümle karşılaştırın.

## Kaydetme ve saklama davranışı

Kaydetme mevcut dosya kimliği için yükleme oturumu oluşturup çizilen görsel baytlarını başka sürüm olarak gönderir. Ad aynı dosya kaydına bağlı kalır. Son önizleme değişirken bağlantılar ve çalışma alanındaki konum aynı dosyayı işaret eder.

Kaydetme önceki baytları hemen silmez. Önceki kaydı incelemek veya geri yüklemek için **Sürümler** kullanın. Saklama hesabın sürüm ilkesine bağlıdır. Varsayılan en yeni on sürümdür. Ücretsiz planda sürüm geçmişi yedi gün tutulur. Güncel ücretli plan ilkesinde süre sınırı yoktur. Yeni çizilen baytlara depolama alanı ve yükleme sınırları uygulanır.

İşlemeden X ile kapatmak kaydedilmemiş düzenleyici durumunu atar. Yaptığınız değişiklik önemliyse kapatmadan kaydedin veya amaçlanan ayarları yeniden uygulayabileceğiniz yere kopyalayın.

## Tam hata iletilerini giderin

**Düzenleyici kullanılamıyor — Görsel düzenleyicisi kullanılamıyor.** Sayfayı bir kez yenileyip dosyayı yeniden açın. Ayrıntı yükleme hatası veya HTTP durumu belirtiyorsa destek için saklayın. Uzantının desteklenen listede olduğunu ve güncel hesabın asıl dosyayı okuyabildiğini doğrulayın.

**Dosya yüklenemedi. — Yükleme başlatılamadı** Çıktının kaydı hiç başlamadı. Yeniden denemeden yükleme izni, boş depolama alanı, çalışma alanı ilkesi ve dosya kilidini kontrol edin.

**Kaydedilemedi — Kaydedilemedi.** Mümkünse düzenleyiciyi açık tutun. Bağlantıyı ve boş depolama alanını doğrulayın. Yalnızca yeni sürüm oluşmadığını kontrol ettikten sonra yeniden deneyin. Tamamlanmış kaydı tekrarlamak başka sürüm oluşturabilir.

**Yeni önizleme değişmemiş görünüyor.** **Sürümler** sekmesini açıp sürüm numarasını karşılaştırın. Yeni kayıt varsa ama önbellekteki pikseller görünüyorsa önizlemeyi yenileyin.

## Beklenen sonuç

Düzenlenen pikseller son önizlemede görünür. Sürümler daha yeni numaralı kayıt içerir. Saklama izin verdiği sürece eski görsel karşılaştırma veya geri yükleme için kullanılabilir kalır.

## Sık sorulan sorular

### Düzenlemek ayrı dosya oluşturur mu?

Hayır. İşlenen görsel mevcut dosyanın yeni sürümü olur. Bağımsız adlandırılmış iki dosya gerekiyorsa önce kopyalama akışını kullanın.

### Asıl görseli geri yükleyebilir miyim?

Evet, o sürüm hesabın saklama ilkesi içindeyken. Geri yüklemeden önce Sürümler’de ilgili revizyonu inceleyin.

## İlgili kılavuzlar

- [Görsel, ses ve video önizleme kontrollerini kullanın](/files/media-preview-controls)
- [Sürüm geçmişini kullanıp önceki sürümü geri yükleyin](/files/version-history)
- [Yüklenmeyen görsel önizlemesini düzeltin](/files/preview-image-load-failure)
- [Command-K veya Ctrl-K ile genel aramayı açın](/files/search-with-command-k)


