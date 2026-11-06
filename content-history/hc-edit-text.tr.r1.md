---
{
  "articleId": "hc-edit-text",
  "locale": "tr",
  "revision": 1,
  "title": "Metin dosyasını tarayıcıda düzenleyin",
  "summary": "dosya.dev tarayıcısında 2 MiB’ye kadar desteklenen metni düzenleyin. Tam içeriği yeni sürüm olarak kaydedin; çevrimiçi kayıt hatalarından güvenle kurtulun.",
  "category": "files",
  "articleSlug": "edit-text",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-detect.ts, apps/api/src/pages/api/upload/init.ts ve apps/api/src/lib/upload/init-gates.ts ile yerelde doğrulandı. Üretim davranışı yeniden test edilmedi. 2026-10-23 tarihli dar kaynak kontrolü: apps/web/src/pages/text-editor.tsx, apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-edit.ts, apps/web/src/lib/text-drafts.ts ve yükleme başlatma yolu. Tam sayfa düz metin/Markdown düzenleyicisi ile görüntüleyici katmanı; güncel içerik yükleme, kaydetme, taslaklar ve istemcide çakışma kontrolleri açısından ayrıldı. İlk tam inceleme tarihi korundu; üretim sorgulanmadı.",
  "related": [
    "hc-preview-files",
    "hc-version-history"
  ],
  "keywords": [
    "metin dosyası düzenleme",
    "tarayıcı düzenleyicisi",
    "metin kaydetme",
    "bulut depolama",
    "dosya yönetimi"
  ],
  "sourceRevision": 7,
  "sourceHash": "46978778fbb89a7c778dc0e00dc3ad7dd89a49e154075d1a12115e8224f86cd9"
}
---
Tarayıcı görüntüleyicisi, tanınan ve en fazla 2 MiB olan metin dosyalarını düzenleyebilir. Kaydetmek, içeriğin tamamını aynı dosya.dev dosyasının yeni sürümü olarak yükler. Her tuş vuruşunu otomatik kaydetmez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/edit-text-workflow-map-2026-10-14.webp" data-light-href="/screenshots/edit-text-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/edit-text-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/edit-text-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/edit-text-workflow-map-2026-10-14.webp" alt="Desteklenen dosyayı açmaktan kaydedip yeni sürümü doğrulamaya uzanan tarayıcıda metin düzenleme akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Tam ekran düzenleyicide kontrollü değişiklik yapın. Belgenin tamamını kaydedin; işi bitirmeden oluşan sürümü doğrulayın. <a class="workflow-map-full" href="/screenshots/edit-text-workflow-map-2026-10-14.webp" data-light-href="/screenshots/edit-text-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/edit-text-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Desteklenen dosyalar ve izinler

Yaygın düz metin, kaynak kodu, yapılandırma, işaretleme, veri, altyazı, kabuk ve diff uzantıları tanınır. `README`, `LICENSE`, `Dockerfile`, `Makefile` gibi uzantısız adlar ve yaygın noktayla başlayan dosyalar da uygundur. Tanınan metin MIME türleri de bu dosyaları belirlemenin başka bir yoludur. Düzenleyicide TypeScript ve JavaScript, Python, JSON, Markdown, CSS, HTML, SQL, YAML, Rust ve Go sözdizimi modları vardır. Diğerlerinde düz metin kullanılır.

Metin algılanırsa, kayıtlı boyut en fazla 2 MiB ise ve dosya tam kilitli değilse **Düzenle** sunulur. Kayıt yine yükleme koşullarını geçmelidir: çalışma alanı üyeliği, **Dosya yükle** izni, klasör kısıtı, etkin hedef, kilit ilkesi, dosya boyutu ve uzantı ilkesi, depolama kotası ve aktarım eşzamanlılığı. Bu yüzden salt görüntüleme veya başka kısıtı olan dosya düzenleyicide açılıp kayıtta reddedilebilir.

## Adımlar

1. Web tarayıcısında **Dosyalar** bölümünden dosyayı açın. **Düzenle** seçmeden başlıktaki adı doğrulayın.
2. `.txt`, `.md` ve `.markdown` için Dosyalar, eski sürüm önizlense bile güncel içerikle tam sayfa CodeMirror düzenleyicisi açar. Diğer tanınan metinler seçili önizleme sürümüyle görüntüleyici katmanında açılır. İkisi de uzun satırları görünümde kaydırır. Tam sayfa uygulama temasını, katman koyu kod temasını kullanır.
3. Gereken değişikliği yapın. Kaydedilmemiş tuş vuruşunu geri almak için düzenleyicinin normal geri alma komutunu kullanın.
4. Tam sayfada **Kaydet**, katmanda **Sürümü kaydet** seçin. Tam metin gönderilirken düğme **Kaydediliyor…** olur. Tam sayfada Ctrl+S veya Command+S de kaydeder. Ön kontrol başka sürüm bildirirse devam etmeden çakışmayı inceleyin.
5. Tam sayfa başarıda **Yeni sürüm olarak kaydedildi** bildirir, kayıt durumunu günceller ve açık kalır. Katman **Kaydedildi — Dosya yeni sürüm olarak kaydedildi.** bildirip kapanır; görüntüleyiciyi yeniler.
6. Dosyayı açıp düzenlenen bölümü doğrulayın. Önceki içerikle karşılaştırmak gerekiyorsa **Sürümler** bölümünü kullanın.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Tarayıcı akışında başlığın Düzenle denetimi ve inceleyicide sürüm kontrolünün yerini gösteren dosya görüntüleyicisi." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Bu görsel görüntüleyici katmanını gösterir. Düz metin ve Markdown artık ayrı tam sayfa düzenleyicide açılır. Kaydı doğrulamak için **Sürüm geçmişi** denetimini kullanın veya **Dosyalar** bölümüne dönün. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Kaydetme ve kurtarma davranışı

Kapatmak, bellekteki içeriği yüklemez. Tam sayfa kaydedilmemiş değişiklikle ayrılırken **Düzenlemeye devam et** veya **Değişiklikleri at** sunar; sekme yenilenir/kapanırsa tarayıcıdan kendi uyarısını ister. Tarayıcı depolaması varsa yerel taslak saklar; sonra uyumlu açılışta **Geri yükle** veya **At** sunabilir. Bu buluta otomatik kayıt veya garantili kurtarma değildir. Katmanda özel kaydedilmemiş değişiklik onayı veya yerel taslak kurtarma yoktur. Kapatmadan önemli metni başka yere kopyalayın.

Tam sayfa yüklemeden önce başka kayıtlı sürüm olup olmadığını kontrol eder; **İptal**, **Üzerine yaz** veya **Kopya olarak kaydet** sunabilir. **Üzerine yaz**, taslağı yeni güncel sürüm olarak ekler. **Kopya olarak kaydet**, aynı klasörde ayrı dosya oluşturup açar. Katmanda bu kontrol yoktur. İki kayıt isteğinde de atomik beklenen sürüm kontrolü bulunmaz. Uyarı görünmese de eşzamanlı düzenlemeleri koordine edin.

Tam sayfa yükleme hatasında **Yeniden dene** ile ekranda kalır. Katman yükleme hatasında kapanıp **Düzenleyici kullanılamıyor — Metin düzenleyicisi açılamadı.** bildirir. Açmadan erişimi ve bağlantıyı kontrol edin. Kayıt hataları tam sayfada **Bu dosya kaydedilemedi.**, katmanda **Kaydedilemedi** olarak; **Yükleme başlatılamadı** veya **Kaydedilemedi.** gibi ayrıntılarla görünür. İçeriği saklayın; izin, ilke, kota, kilit veya ağ sorununu giderin. Belirsiz yanıtta kaydedilmediğini varsaymadan güncel içeriği inceleyin. Terk edilen yükleme oturumları eski oturum temizliğiyle kaldırılır. Kayıt arayüzü, tuttukları aktarım kontenjanlarının hemen serbest kalacağını garanti etmez.

Depolama nesnesi yerinde değiştirilmez; aynı dosyaya yeni sürüm kaydedilir. Önceki sürümler çalışma alanının saklama ve sürüm sınırlarına göre kalır; mevcutken geri yüklenebilir. Sonraki geri yükleme ayrı veri değişikliğidir. Kaydetmeden kapatmak sürüm oluşturmaz.

## Beklenen sonuç

Düzenlenen içerik aynı dosya kimliğiyle açılır; geçmiş yeni kaydedilen sürümü gösterir. Yazma yapılmadan kayıt reddedilmişse önceki sürüm güncel kalır. Taslağı bağımsız saklayın; yanıt belirsizse güncel içeriği doğrulayın.

## İlgili kılavuzlar

- [Dosyaları önizleyin](/files/preview-files)
- [Sürüm geçmişini kullanın](/files/version-history)
