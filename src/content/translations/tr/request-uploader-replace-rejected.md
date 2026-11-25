---
{
  "articleId": "hc-request-uploader-replace-rejected",
  "locale": "tr",
  "revision": 3,
  "title": "Dosya isteğine yükleme sırasında reddedilen öğeyi değiştirin",
  "summary": "Ön kontrolde reddedilen öğeyi kaldırıp otomatik yüklenen uygun dosya ekleyin. Alınan dosyaları tekrar göndermeden aktarım hatalarını yeniden deneyin.",
  "category": "sharing",
  "articleSlug": "request-uploader-replace-rejected",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde güncel kaynak davranışı yerelde incelendi. Üretim dağıtımı doğrulanmadı. Kaynaklar: src/pages/upload-request/[token].astro, apps/api/src/pages/api/upload-request/[token]/multipart/init.ts, apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/part/[partNumber].ts, apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/abort.ts. Dar kapsamlı otomatik yükleme düzeltmesi 2026-10-22 tarihinde src/pages/upload-request/[token].astro (addFiles, start, render, iptal ve alındı yolları), apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/abort.ts ve ilgili herkese açık istek testleriyle kaynak kodundan kontrol edildi. Kabul edilen eklemeler otomatik başlar. Etkin satırlar yüzde/bayt gösterir. İptal etkin satırları, Cancel all bekleyenleri kaldırır. Eski hazırlık/hazır görselleri ve akış şemaları gözle incelendi. Güncel olmayan başvurular kaldırıldı. Tutulan görseller yalnızca incelenip eşleşen durumu anlatır. Tam makalenin lastReviewed tarihi değişmedi. Üretime istek veya yükleme yapılmadı.",
  "related": [
    "hc-request-upload",
    "hc-request-troubleshoot"
  ],
  "keywords": [
    "isteğe yükleyen için reddedilen dosyayı değiştirme",
    "dosya isteğine yükleme akışı",
    "dosya.dev yardımı",
    "dosya paylaşımı"
  ],
  "sourceRevision": 6,
  "sourceHash": "aead5931afa83ad169765d9aebe62b67878a021b8311a04d1f49e5852cf72876"
}
---
Reddedilen satır hiç yüklenmemiştir. Tam nedenini okuyup kaldırın ve düzeltilmiş dosya ekleyin. **Retry** yalnızca ön kontrolden geçen ama aktarımda hata veren dosya içindir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/request-uploader-replace-rejected-help-workflow-2026-10-14.webp" data-light-href="/screenshots/request-uploader-replace-rejected-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/request-uploader-replace-rejected-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/request-uploader-replace-rejected-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/request-uploader-replace-rejected-help-workflow-2026-10-14.webp" alt="Ret nedenini okuma, gönderilmemiş satırı kaldırma, düzeltilmiş dosya ekleme ve yalnızca aktarım hatasını yeniden deneme akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Çözümü listedeki durumla eşleştirin. Yerelde reddedilen dosyayı değiştirin veya aktarımı başlamış hatalı satırı yeniden deneyin. <a class="workflow-map-full" href="/screenshots/request-uploader-replace-rejected-help-workflow-2026-10-14.webp" data-light-href="/screenshots/request-uploader-replace-rejected-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/request-uploader-replace-rejected-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

1. Öğenin altındaki kırmızı metni okuyun. Ön kontrol mesajları **This file is empty**, **There is no slot left on this request**, eksik veya kabul edilmeyen uzantı metni ve dosya boyutunun sınırla tam karşılaştırmasını içerir.
2. Satır yüklemeden önce reddedildiyse kaldırma simgesini kullanın. Reddedilen öğeler kontenjan tüketmez ve bayt göndermez. Birini kaldırmak dosya.dev’den veri silmez.
3. Belirtilen nedeni düzelten dosyayı hazırlayın. Kabul edilen uzantıyı kullanın, boş olmayan içerik dışa aktarın, tek dosyanın boyutunu küçültün veya dolu isteğin sınırını artırmasını gönderenden isteyin.
4. Dosya/klasör seçicisi, sürükleme, yapıştırma veya mobil galeri/kamerayla eklemeden önce yenisini kontrol edin. Kabul edilen dosya otomatik yüklenir. Ayrı Upload düğmesi yoktur. **cannot be sent** yazmadığını kontrol edip ilerlemeyi izleyin.
5. Yeni dosyanın başarı işaretini ve alındısını bekleyin. Önceki tamamlanan dosyalar tarih ayırıcısının üzerinde kalır ve etkin kuyruğa dönmez.
6. Aktarım başladıktan sonra hatalı olan satırda, sonuç belirsizse **Retry** seçmeden alındıyı ve geri dönen önceki gönderimleri kontrol edin. Aynı açık sayfada büyük dosya yeniden denemesi oturumu kullanır ama her 10 MiB parçayı 1’den yeniden ister. Sunucu kayıtlı parça numaralarını nesne depolamaya tekrar yüklemeden onaylar. **Discard _filename_** oturumu iptal edip kontenjanı serbest bırakmayı dener. Yerel kaldırma veya iptal yanıtı kontenjanın hemen geri verilmesini garanti etmez. Tamamlanan oturum ve erişim süresi dolması durumları için yükleme kılavuzuna bakın.

## Beklenen sonuç

Geçersiz yerel öğe tarayıcıdan hiç çıkmaz. Düzeltilen dosya bir kez yüklenir. Önceki başarılı dosyalar alınanlar listesinde kalır.

403, kalan satırları duraklatıp **Your access timed out** açar. Sürdürmek için istek parolasını tekrar girin.
Küçük dosyada bağlantı hatası **The connection dropped. Nothing was saved.** gösterebilir. Bu istemci mesajı, yanıt kaybolmadan sunucunun hiçbir şey kaydetmediğini kanıtlamaz. Belirsiz yeniden deneme öncesinde önceki gönderimlere bakıp gönderenden hedefi doğrulamasını isteyin.

## İlgili kılavuzlar

- [İsteğe dosya yükleme](/sharing/request-upload)
- [İstek sorunlarını giderme](/sharing/troubleshoot-file-request)
