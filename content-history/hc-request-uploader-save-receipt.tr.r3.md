---
{
  "articleId": "hc-request-uploader-save-receipt",
  "locale": "tr",
  "revision": 3,
  "title": "Dosya isteği alındısını kaydedin",
  "summary": "Tarayıcı değiştirmeden veya ziyaretçi geçmişini kaybetmeden dosya adları, toplam bayt sayısı, yerel saat ve istek koduyla sayfadaki teslim damgasını kaydedin.",
  "category": "sharing",
  "articleSlug": "request-uploader-save-receipt",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde güncel kaynak davranışı yerelde incelendi. Üretim dağıtımı doğrulanmadı. Kaynaklar: src/pages/upload-request/[token].astro, apps/api/src/pages/api/upload-request/[token]/files.ts, apps/api/src/lib/upload-request/visitor.ts. Dar kapsamlı otomatik yükleme düzeltmesi 2026-10-22 tarihinde src/pages/upload-request/[token].astro (addFiles, start, render, iptal ve alındı yolları), apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/abort.ts ve ilgili herkese açık istek testleriyle kaynak kodundan kontrol edildi. Kabul edilen eklemeler otomatik başlar. Etkin satırlar yüzde/bayt gösterir. İptal etkin satırları kaldırır, Cancel all bekleyenleri kaldırır. Eski hazırlık/hazır görselleri ve akış şemaları gözle incelendi. Güncel olmayan başvurular kaldırıldı. Tutulan görseller yalnızca incelenip eşleşen durumu anlatır. Tam makalenin lastReviewed tarihi değişmedi. Üretime istek veya yükleme yapılmadı.",
  "related": [
    "hc-request-upload",
    "hc-request-troubleshoot"
  ],
  "keywords": [
    "isteğe yükleyen için alındı kaydetme",
    "dosya isteğine yükleme akışı",
    "dosya.dev yardımı",
    "dosya paylaşımı"
  ],
  "sourceRevision": 6,
  "sourceHash": "878430259e7c4f6c807cfe5136995d8c4a6beb2899803bb0013aa07bb0f1ac37"
}
---
dosya.dev en az bir dosya başarıyla ulaşınca sayfada alındı gösterir. Alındı dosyası indirmez. Bağımsız kanıt gerekiyorsa ayrılmadan önce görünen kaydı saklayın.

## Adımlar

1. Satırlarda etkin yüzde ve aktarılan bayt ilerlemesi varken sekmeyi açık tutun. Kabul edilen eklemeler otomatik başlar. Son Upload düğmesi yoktur. Amaçladığınız her dosyanın başarı işaretini ve alınma kaydını bekleyip damgayı inceleyin. Aktarımda ayrılmak henüz ulaşmayan içeriği kaybettirebilir. Tarayıcı sayfadan çıkarken uyarabilir.
2. Her dosyanın **Earlier today** veya başka tarih ayırıcısı altında **Received** ile göründüğünü doğrulayın. Hatalı, duraklatılmış veya reddedilmiş satır teslim kanıtı değildir.
3. Listenin altındaki alındı damgasını okuyun. Dosyaların kimde olduğunu, başarıyla alınan dosya sayısını ve toplam baytı, yerel alınma tarih/saatini ve **reference** olarak istek belirtecinin ilk 12 karakterini gösterir.
4. Alındıdaki dosya sayısını ve bayt toplamını alınan satırlarla karşılaştırın. Karışık sonuçta alınan ve hatalı sayıları birlikte duyurulabilir. Hataları çözdükten sonra kanıt kaydedin.
5. Damga ve dosya adlarını ekran görüntüsüyle veya tarayıcının dosyaya yazdır komutuyla saklayın. Destek talebine istek parolası, e-posta kodu veya tam özel URL koymayın.
6. Sonra dönerseniz aynı tarayıcıyı veya e-postadaki alıcı URL’sini kullanın. Alıcı kimliği cihazlar arasında çalışır. Anonim geçmiş ise en fazla 30 gün geçerli olan, isteğe özel ziyaretçi çerezine bağlıdır.

<figure class="help-screenshot"><a href="/screenshots/request-upload-receipt-2026-10-12.webp"><img src="/screenshots/request-upload-receipt-2026-10-12.webp" alt="Yeşil teslim damgası, alınan baytlar, yerel saat ve kısa istek başvuru koduyla herkese açık istek alındısı." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>İncelenen alındı görseli eşleşen teslim damgasını gösterir. Güncel otomatik başlama kontrollerini göstermez veya diğer tüm satırların başarılı olduğunu kanıtlamaz. Tam kayıt gerekiyorsa alınan dosya adlarını da saklayın. <a href="/screenshots/request-upload-receipt-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Kaydedilen kanıt; kabul edilen dosya adlarını, toplam baytı, alındı zamanını ve kısa istek kodunu içerir. Reddedilen veya hatalı öğelerin ulaştığını öne sürmez.

**Alındı, sayfa durumu ve sunucunun önceki yükleme listesidir. E-postayla gelen veya indirilen bir sertifika değildir.**
**Önceki yüklemeyi kaldırmak o dosyayı kalıcı olarak siler ve bir istek kontenjanını geri verir.**

## İlgili kılavuzlar

- [İsteğe dosya yükleme](/sharing/request-upload)
- [İstek sorunlarını giderme](/sharing/troubleshoot-file-request)
