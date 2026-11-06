---
{
  "articleId": "hc-s3-verify-large-transfer",
  "locale": "tr",
  "revision": 1,
  "title": "Büyük S3 aktarımını güvenle doğrulayın",
  "summary": "Büyük nesneyi çok parçalı yükleyin, parça ve erişim bilgisi sınırlarına uyun; yüklemeyi tamamlayın veya iptal edip kayıtlı boyutu ve ETag’i doğrulayın.",
  "category": "integrations",
  "articleSlug": "s3-verify-large-transfer",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "“Büyük S3 aktarımını güvenle doğrulayın”, 2026-10-14 tarihinde yayımlanmış uygulamayla yerelde incelendi: `apps/api/src/lib/s3/operations/create-multipart.ts`, `apps/api/src/lib/s3/operations/upload-part.ts`, `apps/api/src/lib/s3/operations/complete-multipart.ts`, `packages/prod-smoke/src/rclone-config.ts`. Üretim arayüzü `apps/web/src/router.tsx` ve ilgili API işleyicileriyle yönlendirilir; yayımlanmamış davranış anlatılmaz. Eşik birimi düzeltmesi, 2026-10-22 tarihinde apps/api/src/lib/s3/operations/upload-part.ts üzerinden dar kapsamda doğrulandı: MAX_BUFFERED_PART_BYTES, 50 * 1024 * 1024 bayttır; dolayısıyla belleğe alma eşiği 50 MiB’dir. Tam makale inceleme tarihi ve mevcut görseller asıl kapsamını korur. Uzak aktarım yapılmadı.",
  "related": [
    "hc-s3-connect",
    "hc-s3-troubleshoot"
  ],
  "keywords": [
    "büyük S3 aktarımını doğrulama",
    "S3 uyumlu bağlantı güvenilirliği ayrıntıları",
    "dosya.dev yardımı",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 6,
  "sourceHash": "663890d6711cc8e34f60ab9dc88369275ba9f5ed16db97a3a78a3fd465722d8c"
}
---
Büyük S3 nesneleri çok parçalı yüklenmelidir. Denenmiş dosya.dev rclone ayarı `64Mi` eşiğinde geçiş yapar; ağ geçidi 1–10.000 parça numarası kabul eder ve her parçayı 5 GiB ile sınırlar.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-verify-large-transfer-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-verify-large-transfer-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-verify-large-transfer-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-verify-large-transfer-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-verify-large-transfer-help-workflow-2026-10-14.webp" alt="Büyük S3 aktarımı haritası: rclone profilinde çok parçalı yükleme eşiğini 64Mi yaparak denenmiş yolu zorlayın. Parçaları 1–10.000 aralığında, her birini en fazla 5 GiB tutun. Tüm ETag’ler varsa tamamlayın, yoksa iptal edin. HEAD ile boyutu kaynakla karşılaştırıp ETag’i doğrulayın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Büyük S3 aktarımını doğrulama akışı: rclone profilinde eşiği 64Mi yaparak denenmiş çok parçalı yolu kullanın. Parça numaralarını 1–10.000 arasında ve her parçayı en fazla 5 GiB tutun. Yalnızca her parçanın ETag’i varsa tamamlayın; yoksa yüklemeyi iptal edin. Tamamlanan nesneyi HEAD ile inceleyin, kaynak bayt sayısını ve ETag’i doğrulayın. <a class="workflow-map-full" href="/screenshots/s3-verify-large-transfer-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-verify-large-transfer-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-verify-large-transfer-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

Kaynağın bayt boyutunu, hedef kova ve anahtarı, istemcinin çok parçalı yükleme ayarlarını kaydedin. Tamamlanana kadar yeterli depolama alanı tutun. Erişim bilgisi ve rol dosya boyutu sınırları, ağ geçidi toplam boyutu görebildiğinde değerlendirilir.

50 MiB’ye kadar parçalar belleğe alınır ve depolamaya yazılırken yeniden denenir. Büyük parçalar doğrudan akıtılır; aynı istekte tüketilmiş gövdeleri yeniden gönderilemez. İstemci hatalı parça numarasını yeniden denemelidir. Kaydedilen parçalar silinsin ve ayrılan eşzamanlı aktarım yeri boşalsın diye tamamlanmamış yükleme açıkça iptal edilmelidir.

## Adımlar

1. İstemcinin çok parçalı yükleme eşiğini tek istek aktarım tavanının altına ayarlayın; rclone için yayımlanan `upload_cutoff = 64Mi` değerini kullanın.
2. Tam çalışma alanı kovasına ve kök klasöre göreli anahtara yüklemeyi başlatın; erişim bilgilerini açığa çıkarmadan dönen yükleme kimliğini kaydedin.
3. Başarılı parça yanıtlarını ve ETag’lerini izleyin. Parça numaralarını 1–10.000 arasında, her bildirilen boyutu en fazla 5 GiB tutun.
4. Hatalı parçada aynı numarayı yeniden deneyin. Aktarımdan vazgeçerseniz eksik bırakmak yerine AbortMultipartUpload gönderin.
5. Yüklemeyi tamamlayıp başarılı CompleteMultipartUpload yanıtını doğrulayın. Tamamlama; izin kapsamını, rolü, kotayı, yedek kilidini ve toplam boyut sınırlarını yeniden kontrol eder.
6. `HEAD` ile kayıtlı `Content-Length` değerini kaynak baytlarıyla karşılaştırın. Çok parçalı ETag’i kaydedin; daha güçlü doğrulama gerekirse içeriği indirip veya örnekleyerek kontrol edin.

<figure class="help-screenshot"><a href="/screenshots/developer-s3-overview-2026-10-13.webp"><img src="/screenshots/developer-s3-overview-2026-10-13.webp" alt="Büyük S3 aktarımını doğrulama örneği: dosya.dev S3 uyumlu erişim genel görünümü." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Büyük S3 aktarımını güvenle doğrulama örneği: dosya.dev S3 uyumlu erişim genel görünümü. <a href="/screenshots/developer-s3-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

İstenen anahtarda kaynak bayt sayısıyla tam bir dosya.dev dosyası görünür. Çok parçalı ETag, beklenen çok parçalı biçimde birleştirme onayıdır; tüm dosyanın MD5 sağlama toplamı değildir.

Tamamlama **QuotaExceeded**, **EntityTooLarge**, kilit reddi veya **NoSuchUpload** döndürürse dosyanın kaydedildiğini varsaymayın. Engeli giderin, hâlâ etkin yüklemeyi iptal edip temiz çok parçalı oturum başlatın. Mevcut tamamlama yolu, erişim bilgisi ve rol dosya boyutu sınırlarıyla kotayı uygular; çalışma alanının `max_file_size_gb` ayarını uygulamaz.

## İlgili kılavuzlar

- [S3 uyumlu araçlarla bağlanın](/integrations/s3-connect)
- [S3 erişim sorunlarını giderin](/troubleshooting/s3)
