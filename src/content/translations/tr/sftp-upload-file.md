---
{
  "articleId": "hc-sftp-upload-file",
  "locale": "tr",
  "revision": 1,
  "title": "SFTP üzerinden dosya yükleyin",
  "summary": "dosya.dev SFTP ile dosya yükleyin. CLOSE kaydedene kadar bekleyip uzak baytları doğrulayın; desteklenmeyen sürdürme ve boş dosya davranışından kaçının.",
  "category": "integrations",
  "articleSlug": "sftp-upload-file",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/ftp-server/src/sftp.ts, apps/ftp-server/src/api.ts, apps/ftp-server/src/config.ts, apps/ftp-server/src/memory-limit.ts, apps/ftp-server/dosya-sftp.service ve packages/test-harness/tests/sftp.int.test.ts kaynakları yerelde incelendi. Üretim dosyası yüklenmedi.",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-restricted-key"
  ],
  "keywords": [
    "SFTP ile dosya yükleme",
    "SFTP istemci işlemleri",
    "dosya.dev yardımı",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "0e933a71af1b56ed4f037188922c17cf80eaac5e4a35c55b879fc97420ee372a"
}
---
SFTP aktarımda yazma parçalarını alır; istemci dosya tanıtıcısını kapatana kadar buluta yüklemeyi başlatmaz. Belirleyici onay, başarılı CLOSE ve ardından beklenen uzak ad/boyuttur. Yanıt öncesi çubuğun %100 olması son onay değildir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-upload-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-upload-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-upload-file-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-upload-file-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-upload-file-help-workflow-2026-10-14.webp" alt="Dört adım: Yazılabilir dosya.dev klasörünü seçin, etkin dosya sınırını kontrol edin. Benzersiz adlı dosyayı sıfır bayttan yükleyip son CLOSE sonucunu bekleyin." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dört adım: Yazılabilir dosya.dev klasörünü seçin, etkin dosya sınırını kontrol edin. Benzersiz adı sıfır bayttan yükleyip son CLOSE sonucunu bekleyin. <a class="workflow-map-full" href="/screenshots/sftp-upload-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-upload-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-upload-file-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Göz atıp yüklemesi gereken olağan istemcide **Tam erişim** anahtarı kullanın. **Yalnızca yükleme** anahtarı bayt gönderebilir; indiremez ve görsel istemcinin beklediği listelemeleri çoğunlukla yapamaz. Çalışma alanı rolü ayrıca SFTP’ye ve dosya yüklemeye izin vermelidir.

## Adımlar

1. `sftp.dosya.dev:2222` adresine bağlanıp istenen çalışma alanını açın. Mevcut yazılabilir klasöre girin. Yerel dosyayı seçmeden hedef yolunu doğrulayın.
2. Etkin SFTP dosya sınırını aşmayan, boş olmayan kaynak seçin. Dağıtılan hizmet 352 MiB kullanır. Çalışma alanı boyut ilkesi, anahtar/rol sınırı, kota ve uzantı kuralları etkin sınırı düşürebilir.
3. `put` veya istemcinin **Upload** işlemiyle benzersiz ad altında yükleyin. Ekleme veya sürdürme kullanmayın. Yazma tanıtıcısı eski başlangıç olmadan başlar; desteklenmeyen okuma-yazma/ekleme modları reddedilir.
4. Bayt sayacı bitince oturumu açık tutun. Son CLOSE sonucunu bekleyin. Hâlâ **Permission denied**, `close failed: API 429`, ilke/kota ayrıntısı veya **access to this workspace was revoked while the upload was in flight** bildirebilir.
5. Klasörü yeniden listeleyip uzak boyutu yerel kaynakla karşılaştırın. Aynı çalışma alanında dosya.dev **Dosyalar** bölümünü açıp adı ve konumu doğrulayın. Başarılı kaydetme sonrası dizin önbelleği geçersiz kılınır.
6. Bütünlük önemliyse nesneyi farklı yerel yola indirip SHA-256’yı karşılaştırın. Geçici testi yalnızca bundan sonra onaylı silme yoluyla kaldırın.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="Yerel dosyayı gönderen put komutunu Aktar aşamasında gösteren dosya.dev SFTP genel görünümü." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Yerel dosyayı gönderen put komutunu Aktar aşamasında gösteren dosya.dev SFTP genel görünümü. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Mevcut ada yüklemek, kimliğini sürümlü yükleme yoluna iletir. Bağımsız kopya oluşturmak yerine güncel baytları değiştirir ve sürüm ekler. Değiştirmeden özgünü koruyun veya yeni ad kullanın. Sıfır baytlı CLOSE şu anda dosya oluşturmaz.

Ağ geçidi güvenle yeniden denenebilen istek sıklığı sınırı yanıtlarını ve seçili çok parçalı yükleme parçalarını yeniden dener. Ancak kopmuş oturumlar arasında kalıcı yükleme sürdürme sunamaz. Kapatma sonucu belirsizse tekrar yazmadan hedefi ve sürüm durumunu inceleyin.

## Beklenen sonuç

Son CLOSE başarılıdır. Uzak liste ve dosya.dev Dosyalar istenen ad, klasör ve bayt boyutunu gösterir. İndirilen doğrulama kopyası yerel kaynakla eşleşir. Üzerine yazma, yeni güncel sürüm olarak tanınır.

## İlgili kılavuzlar

- [SFTP istemcisi bağlayın](/integrations/sftp-connect)
- [Kısıtlı anahtarla SFTP bağlantısı kurun](/integrations/sftp-restricted-key)
