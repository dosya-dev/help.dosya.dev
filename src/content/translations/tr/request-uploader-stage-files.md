---
{
  "articleId": "hc-request-uploader-stage-files",
  "locale": "tr",
  "revision": 3,
  "title": "Dosya isteğine birden fazla dosya ekleyin",
  "summary": "Seçici, klasör, sürükleme, yapıştırma, galeri veya kamerayla eklemeden önce dosyaları kontrol edin. Ardından otomatik üç dosyalık yükleme kuyruğunu izleyin.",
  "category": "sharing",
  "articleSlug": "request-uploader-stage-files",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde güncel kaynak davranışı yerelde incelendi. Üretim dağıtımı doğrulanmadı. Kaynaklar: src/pages/upload-request/[token].astro, apps/api/src/lib/upload-request/relative-path.ts, apps/api/src/lib/upload-request/uploader-folder.ts, apps/api/src/pages/api/upload-request/[token]/multipart/init.ts. Dar kapsamlı otomatik yükleme düzeltmesi, 2026-10-22 tarihinde src/pages/upload-request/[token].astro (addFiles, start, render, iptal ve alındı yolları), apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/abort.ts ve ilgili herkese açık istek testleriyle kaynak kodundan kontrol edildi. Kabul edilen eklemeler otomatik başlar. Etkin satırlar yüzde/bayt gösterir. İptal etkin satırları kaldırır, Cancel all bekleyenleri kaldırır. Eski hazırlık/hazır görselleri ve akış şemaları gözle incelendi. Güncel olmayan başvurular kaldırıldı. Tutulan görseller yalnızca incelenip eşleşen durumu anlatır. Tam makalenin lastReviewed tarihi değişmedi. Üretime istek veya yükleme yapılmadı.",
  "related": [
    "hc-request-upload",
    "hc-request-troubleshoot"
  ],
  "keywords": [
    "isteğe yüklemek için dosya ekleme",
    "dosya isteğine yükleme akışı",
    "dosya.dev yardımı",
    "dosya paylaşımı"
  ],
  "sourceRevision": 6,
  "sourceHash": "55b50f1fe41f98bcbcee6115223a8a2840517ecfebf5b5dfdba037a196e31d29"
}
---
Kabul edilen dosyalar eklenir eklenmez yüklenmeye başlar. Ayrı Upload düğmesi veya kontrol için garantili bekleme yoktur. Seçiciyi onaylamadan, klasörü bırakmadan veya dosya yapıştırmadan önce kaynakları, istek hedefini ve kuralları kontrol edin.

## Adımlar

1. Etkin isteği açıp hedefi, göndereni, mesajı ve koşulları okuyun. **Your name (optional)** ve **Your email (optional)** alanlarını yalnızca yükleyici klasörünün adında kullanılmasını istiyorsanız doldurun.
2. Eklemeden önce cihazınızdaki kaynak dosyaları ve klasör ağacını kontrol edin. Masaüstünde **Browse files** veya **Choose a folder** seçin, bırakma alanına tıklayın, klasör ağacını sürükleyin ya da kopyalanan dosyaları yapıştırın. Dokunmatik cihazlarda sürükleme yerine **Photo library**, **Take a photo** ve **Browse files** bulunur. Her ekleme, kabul edilen dosyaları hemen göndermeye başlayabilir.
3. Her eklemeden sonra listeyi izleyin. Etkin satırlar yüzde ve aktarılan baytları gösterir. Klasör seçimi ve bırakma göreli dizinleri korur. Ad, boyut, değiştirilme zamanı ve yol yerel kuyruktaki satırla eşleşirse seçim atlanır. Bu, yinelenen seçimi kontrol eder; dosya baytlarını karşılaştırmaz.
4. İstenmeyen bekleyen veya reddedilen satırı × kontrolüyle kaldırın. Etkin satırda **Cancel _filename_** bulunur ve iptalden sonra satır kaldırılır. Gönderim otomatik başladığından iptal, dosya.dev’e hiç bayt ulaşmadığını veya sunucuda tamamlanan işlemin geri alındığını garanti etmez.
5. **cannot be sent** işaretli her satırı okuyun. Yeni dosya eklemeden belirtilen kaynak sorununu düzeltin. Yeni dosya da otomatik yüklenmeye başlar. Kabul edilen kuyruk satırları geçici kontenjandan sayılır. Reddedilen ve hatalı satırlar yerel kalan kontenjanı azaltmaz.
6. Otomatik kuyruk çalışırken sayfayı açık tutun. dosya.dev aynı anda en fazla üç dosya gönderir. 50 MiB üzerindeki dosyalar 10 MiB parçalara ayrılır. Bir dosyada en fazla üç parça eşzamanlı gider. Teslim edildiğini kabul etmeden önce başarı işaretlerini ve alındıyı bekleyin.

## Beklenen sonuç

Kabul edilen satırlar otomatik kuyruğa girip klasör yapısını korur. Ön kontrolde reddedilenler içerik göndermez. Bekleyen satırı kaldırmak başlamasını engeller. Etkin satırı iptal etmek ise sunucuda kopya olmadığını kanıtlamaz. Yeniden göndermeden veya gönderimi geri çekmeden alınan satırları ve alındıyı kontrol edin.

**Cancel all**, etkin tarayıcı isteklerini iptal edip bekleyen satırları kaldırır. İptal edilen dosyayı, yalnızca sunucunun almadığını kontrol ettikten sonra yeniden ekleyin. Çok parçalı iptal ve kontenjanı serbest bırakma olabildiğince denenir, garanti edilmez. Belirsiz tamamlama ve iptal sonuçları için yükleme kılavuzuna bakın.
**Yükleyici klasörleri açıksa dosya.dev sırasıyla adı, taşıyıcı `?r=` belirtecinden çözülen davetli alıcının e-postasını, yazılan e-postayı, bırakılan kök klasörü ve ziyaretçi kodunu kullanarak klasörü seçer.**

## İlgili kılavuzlar

- [İsteğe dosya yükleme](/sharing/request-upload)
- [İstek sorunlarını giderme](/sharing/troubleshoot-file-request)
