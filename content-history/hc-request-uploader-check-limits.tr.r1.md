---
{
  "articleId": "hc-request-uploader-check-limits",
  "locale": "tr",
  "revision": 1,
  "title": "Yüklemeden önce dosya isteği sınırlarını kontrol etme",
  "summary": "Aktarımdan önce kabul edilen uzantıları, dosya boyutu sınırını ve kalan kontenjanı kontrol edin. Kota veya eşzamanlı yükleyici retlerini doğru yorumlayın.",
  "category": "sharing",
  "articleSlug": "request-uploader-check-limits",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde güncel kaynak davranışı yerelde incelendi. Üretim dağıtımı doğrulanmadı. Kaynaklar: src/pages/upload-request/[token].astro, apps/api/src/pages/api/upload-request/[token]/upload.ts, apps/api/src/pages/api/upload-request/[token]/multipart/init.ts, apps/api/src/lib/upload-request/guard.ts. Dar kapsamlı otomatik yükleme düzeltmesi 2026-10-22 tarihinde src/pages/upload-request/[token].astro (addFiles, start, render, iptal ve alındı yolları), apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/abort.ts ve ilgili herkese açık istek testleriyle kaynak kodundan kontrol edildi. Kabul edilen eklemeler otomatik başlar. Etkin satırlar yüzde/bayt gösterir. İptal etkin satırları, Cancel all bekleyen satırları kaldırır. Eski hazırlık/hazır görselleri ve akış şemaları gözle incelendi. Güncel olmayan başvurular kaldırıldı. Tutulan görseller yalnızca incelenip eşleşen durumu anlatır. Tam makalenin lastReviewed tarihi değişmedi. Üretime istek veya yükleme yapılmadı.",
  "related": [
    "hc-request-upload",
    "hc-request-troubleshoot"
  ],
  "keywords": [
    "isteğe yükleyenler için sınır kontrolü",
    "dosya isteğine yükleme akışı",
    "dosya.dev yardımı",
    "dosya paylaşımı"
  ],
  "sourceRevision": 6,
  "sourceHash": "bbe21bde82501115a33dda18fde9a7726886a2e7cdd29508dd41c858f435777a"
}
---
İstek sayfası yalnızca sahibinin ayarladığı sınırları listeler. Dosya seçmeden önce **Accepts**, **Per file** ve **Slots** bilgilerini kontrol edin. Kurallara uyan seçim yine de çalışma alanı depolama sınırına takılabilir.

## Adımlar

1. Tam istek URL’sini açın. **This request has expired**, **This request was closed** veya **No request at this link** görünüyorsa bir şey seçmeden gönderenden güncel bağlantı isteyin.
2. Koşulları okuyun. **Accepts** kabul edilen dosya uzantılarını, **Per file** her dosyanın azami boyutunu, **Slots** istek sınırından kalan kontenjanı gösterir.
3. Uzantıları baştaki noktayla, büyük/küçük harfi ayırmadan karşılaştırın. Tür kısıtlaması varsa uzantısız dosya reddedilir. Sıfır baytlık dosya her zaman reddedilir.
4. Her dosyanın gerçek boyutunu **Per file** ile karşılaştırın. Birkaç küçük dosyanın toplamını bu sınıra göre değerlendirmeyin. 50 MiB üzerindeki dosyalar 10 MiB parçalarla sürdürülebilir biçimde yüklenir, ancak aynı tek dosya sınırına tabidir.
5. Seçimi gösterilen kalan kontenjanda tutun. Kabul edilen öğeler eklenince yerel geçici hesaptan hemen sayılır ve yükleme otomatik başlar. Başka yükleyici, aktarımınız kontenjan ayırmadan önce sunucudaki son kontenjanı alabilir.
6. Yalnızca göndereceğiniz dosyaları ekleyip her satırı izleyin. Ayrı Upload düğmesi yoktur. Reddedilen satır nedenini açıklar. Sunucu depolama kotası, yeni kilitlenen hedef veya **This request has reached its file limit.** mesajı, geçerli dosyayı da durdurabilir.

## Beklenen sonuç

Yalnızca uzantı, boyut ve kontenjan kurallarına uyan dosyalar yükleme kuyruğuna girer. Sonraki sunucu retleri ilgili hatalı satırlarda görünür.

**Sayfa, sahibinin çalışma alanında kalan depolama alanını göstermez. Yükleyicinin önceden kontrol edebileceği kota sayısı yoktur.**
**İstek, yerel kontrolünüzle sunucunun aktarımı alması arasında kapanabilir. Sunucu tüm koşulları yeniden denetler.**

## İlgili kılavuzlar

- [İsteğe dosya yükleme](/sharing/request-upload)
- [İstek sorunlarını giderme](/sharing/troubleshoot-file-request)
