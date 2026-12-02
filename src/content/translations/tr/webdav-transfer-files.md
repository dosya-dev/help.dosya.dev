---
{
  "articleId": "hc-webdav-transfer-files",
  "locale": "tr",
  "revision": 2,
  "title": "WebDAV ile dosya yükleyin ve indirin",
  "summary": "dosya.dev’ye WebDAV ile dosya yükleyip indirin, boyutu veya sağlama toplamını doğrulayın. İzin kapsamları, çok parçalı yükleme, sürümler ve aktarım hataları hakkında bilgi alın.",
  "category": "integrations",
  "articleSlug": "webdav-transfer-files",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "2026-10-14 tarihinde apps/api/src/lib/webdav/methods/put.ts, apps/api/src/lib/webdav/methods/get.ts, apps/api/src/lib/webdav/utils.ts, apps/api/src/lib/usage/enforce.ts, apps/api/src/lib/versioned-write.ts ve apps/api/src/pages/webdav/[...path].ts yerel kaynakları incelendi. Üretimde dosya aktarımı yapılmadı.",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-cyberduck"
  ],
  "keywords": [
    "WebDAV ile dosya aktarma",
    "WebDAV bağlı sürücü işlemleri",
    "dosya.dev yardım",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 6,
  "sourceHash": "6171c039e859d361fba4c8e3a7357382847ada99bf9485096bc69758d0f66d41"
}
---
WebDAV’da PUT isteği dosyayı **All** altındaki gerçek klasör ağacına ya da sınırlı köke yükler; GET ise gerçek yollardan ve akıllı görünümlerin düz listelerinden indirir. **Salt okunur** anahtar indirebilir ama yükleyemez; **Yalnızca yükleme** anahtarı yükleyebilir ama indiremez. İki yönü de test edecek bir istemci için **Tam erişim** anahtarı ve uygun çalışma alanı izinleri gerekir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-transfer-files-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-transfer-files-help-workflow-2026-10-14.webp" alt="Yazılabilir gerçek klasör seçme, tek PUT tamamlama, adı, boyutu ve sağlama toplamını karşılaştırma ve bilinen baytları yeni yerel ada indirme için dört adımlı akış." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Yazılabilir gerçek klasör seçme, tek PUT tamamlama, adı, boyutu ve sağlama toplamını karşılaştırma ve bilinen baytları yeni yerel ada indirme için dört adımlı akış. <a class="workflow-map-full" href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Her WebDAV yüklemesi dosyanın tamamını tek istekte gönderir ve bir istek en çok yaklaşık 100 MB taşıyabilir. Bundan büyük bir dosya, çalışma alanınıza ulaşmadan 413 koduyla reddedilir. Daha büyük dosyalar için web uygulamasını, çok parçalı yüklemeyle [S3 uç noktasını](/integrations/s3-connect) veya [S3 üzerinden rclone](/integrations/rclone) kullanın. dosya.dev yüklemelerde `Content-Length` ister ve kaydetmeden önce gerçek bayt sayısını kontrol eder. Çalışma alanı uzantı/boyut ilkesi, depolama kotası, anahtar veya rol dosya boyutu sınırları ve eşzamanlılık sınırları isteği baytlar gönderilmeden önce veya aktarım sırasında reddedebilir.

## Adımlar

1. Etiketli çalışma alanı uç noktasına anahtar sahibinin e-postası ve API anahtarıyla bağlanıp **All** klasörünü veya sınırlı kökü açın. Yazılabilir bir hedef ve benzersiz adlı bir yerel örnek dosya seçin.
2. Anahtarın ve rolün yükleme yapabildiğini doğrulayın, kalan depolama alanını ve varsa en büyük dosya boyutunu kontrol edin. Örneği yükleyip istemcinin son PUT yanıtını almasını bekleyin.
3. Hedefi yenileyip dosya.dev’deki Dosyalar sayfasında adı ve boyutu karşılaştırın. İstemci SHA-256/MD5 özetiyle `OC-Checksum` veya `Content-MD5` gönderirse dosya.dev uyuşmazlığı **Checksum mismatch: the bytes received do not match the digest the client declared** iletisiyle reddeder.
4. Rolün indirebileceği bilinen bir bulut dosyası seçin, yeni bir yerel adla kaydedin ve tamamlanmasını bekleyin. dosya.dev aynı anda tek bayt aralığını destekler ve geçerli aralıklı indirmede 206 döndürür.
5. İndirilen dosyanın boyutunu kontrol edin ve yerel sağlama toplamını güvenilir kaynakla veya yüklenen örnekle karşılaştırın. Görünen değişiklik tarihi tek başına içeriğin aynı olduğunu kanıtlamaz.
6. Kalıcılığı doğrulamak için bir kez yeniden bağlanın veya listeyi yenileyin. Geçici dosyaları yalnızca iki yönlü kontrolden sonra kaldırın, çünkü izin verilen bir WebDAV silme işlemi bulut içeriğini çöp kutusuna taşır ve paylaşım bağlantılarını geçersiz kılar.

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="Göz atma kartında bağlı sürücü aktarımları için açma, düzenleme ve kaydetmeyi açıkça listeleyen dosya.dev WebDAV özeti." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Göz atma kartında bağlı sürücü aktarımları için açma, düzenleme ve kaydetmeyi açıkça listeleyen dosya.dev WebDAV özeti. <a href="/screenshots/developer-webdav-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Uzunluğu olmayan PUT 411, geçersiz uzunluk 400, ilke veya izin kapsamı reddi 403, çok büyük dosya 413, dolan kota 507, kilitli içerik 423, kullanım/eşzamanlılık reddi ise `Retry-After` ile 429 döndürür. Bildirilenden kısa veya uzun yükleme gövdesi yanlış boyutla kaydedilmez, reddedilir.

Var olan bir ada yükleme yapmak, ETag ön koşulları sağlanırsa yeni bir sürüm oluşturur ve güncel baytların yerini alır. Hedefi başka bir istemci değiştirdiyse veya oluşturduysa `If-Match` ve `If-None-Match` 412 döndürebilir. Sonucu belirsiz bir yazma işlemini yinelemeden önce durumu kontrol edin.

## Beklenen sonuç

Yüklenen dosya amaçlanan dosya.dev klasöründe bildirilen boyutla görünür, indirilen kopya beklenen baytları içerir ve sağlama toplamları eşleşir. İzin kapsamı, ilke, kilit, kota, ön koşul ve kullanım hataları tam durum kodu ve iletileriyle birbirinden ayrılır.

## İlgili rehberler

- [WebDAV ile bağlanın](/integrations/webdav)
- [dosya.dev’yi Cyberduck’a bağlayın](/integrations/webdav-cyberduck)