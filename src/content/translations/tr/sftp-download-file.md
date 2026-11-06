---
{
  "articleId": "hc-sftp-download-file",
  "locale": "tr",
  "revision": 1,
  "title": "SFTP üzerinden dosya indirin",
  "summary": "dosya.dev dosyasını SFTP ile indirin. Yerel bayt sayısını veya sağlama toplamını doğrulayın; konumdan okuma, izin ve eski yol hatalarını öğrenin.",
  "category": "integrations",
  "articleSlug": "sftp-download-file",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/ftp-server/src/sftp.ts, apps/ftp-server/src/vfs.ts, apps/ftp-server/src/api.ts, apps/ftp-server/src/block-cache.ts ve packages/test-harness/tests/sftp.int.test.ts kaynakları yerelde incelendi. Üretim nesnesi indirilmedi.",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-restricted-key"
  ],
  "keywords": [
    "SFTP ile dosya indirme",
    "SFTP istemci işlemleri",
    "dosya.dev yardımı",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "ec2badf29d6a0232f95ea9a453c1f0e8b8f0020fe8b3dbebebecf0a6d5706ea5"
}
---
dosya.dev SFTP, olağan ve belirli bayt konumundan okumayı destekler. 64 MiB altı dosyalar bellek içinden okunur. 64 MiB ve üzerindekiler sınırlı aralık istekleri kullanır; büyük indirme daha geç başlayabilir veya farklı hızda ilerleyebilir. SFTP indirme boyutu sınırı yoktur; rol, anahtar, dışarı veri aktarımı ve eşzamanlılık sınırları isteği yine reddedebilir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-download-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-download-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-download-file-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-download-file-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-download-file-help-workflow-2026-10-14.webp" alt="Dört adım: Uzak yolu ve boyutu kaydedin, yeni yerel yola indirin, baytları ve SHA-256’yı karşılaştırın. Yalnızca değişmemiş dosyayı sürdürün." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dört adım: Uzak yolu ve boyutu kaydedin, yeni yerel yola indirin, baytları ve SHA-256’yı karşılaştırın. Yalnızca değişmemiş dosyayı sürdürün. <a class="workflow-map-full" href="/screenshots/sftp-download-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-download-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-download-file-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

SFTP protokolünü ve amaçlanan çalışma alanını içeren **Salt okunur** veya **Tam erişim** API anahtarı kullanın. Giriş adı, büyük/küçük harfler dâhil anahtar sahibinin e-postasıyla tam eşleşmelidir. Klasörlerine erişmeden önce `/` içinde listelenen çalışma alanı adını veya kısa adını seçin.

## Adımlar

1. `sftp.dosya.dev` sunucusuna `2222` bağlantı noktasından bağlanın. `ls` çalıştırıp dosyanın çalışma alanına girin. Uzak yol adını ve `stat` ya da istemci listesindeki boyutu kaydedin.
2. Eski kısmi kopyayı bu deneme sanmamak için yeni yerel hedef seçin. OpenSSH’de `get "remote-name.ext" "./remote-name.ext"` kullanın; görsel istemcide **İndir** kullanılabilir.
3. Aktarımın `read failed`, **Permission denied** veya **No such file** olmadan bitmesini bekleyin. Dizin önbelleği yolu bulamamışsa eksik yol bir kez yeniden kontrol edilir.
4. Yerel bayt sayısını uzak listeyle karşılaştırın. Bütünlük için indirilen dosyanın SHA-256 özetini hesaplayın. Güvenilir sağlama toplamıyla veya ayrıca doğrulanmış kaynak kopyasıyla karşılaştırın.
5. Aktarım durduysa ama uzak dosya değişmediyse bayt konumundan okuyan istemciyle sürdürün. Kesintide uzak ad, boyut veya güncel sürüm değiştiyse sıfırdan başlatın.
6. Tamamlanan yerel dosyayı açıp uzak dizini yeniden listeleyin. İkinci indirme farklı bayt döndürürse istemci günlüğünü ve tam işlemi saklayın. SFTP’de kabuk veya sunucuda özet komutu yoktur.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="İndirmede kullanılan get dâhil put ve get komutlarını Aktar kartında gösteren dosya.dev SFTP genel görünümü." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>İndirmede kullanılan get dâhil put ve get komutlarını Aktar kartında gösteren dosya.dev SFTP genel görünümü. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Permission denied**, çalışma alanı rolünde SFTP veya indirme erişimi olmadığını belirtebilir. **No such file**, eksik veya gizli yolu kapsar. Değiştirilen dosyada önbellekteki kimlik eskimiş olabilir; eski nesne 404 döndürürse ağ geçidi yolu bir kez yeniler. İstek sıklığı nedeniyle sınırlanan okumalar `Retry-After` değerine uyarak en fazla üç kez yeniden denenir. Geçici GET ağ veya 500/502/504 hataları en fazla iki kez yeniden denenir.

Başarılı indirme yalnızca yerel kopya oluşturur. Uzaktaki dosya.dev dosyasını kaldırmaz, paylaşmaz veya değiştirmez. İstemci ayrıca uzak silme göndermedikçe yerelde silmek bulut depolamasını etkilemez.

## Beklenen sonuç

Seçilen hedefte tam yerel dosya vardır. Boyutu güncel uzak listeyle eşleşir; sağlama toplamı karşılaştırması gerçekten indirilen baytları kullanır. Özgün, aynı dosya.dev çalışma alanı ve klasöründe kalır.

## İlgili kılavuzlar

- [SFTP istemcisi bağlayın](/integrations/sftp-connect)
- [Kısıtlı anahtarla SFTP bağlantısı kurun](/integrations/sftp-restricted-key)
