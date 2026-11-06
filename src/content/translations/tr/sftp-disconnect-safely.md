---
{
  "articleId": "hc-sftp-disconnect-safely",
  "locale": "tr",
  "revision": 1,
  "title": "SFTP istemcisinin bağlantısını güvenle kesin",
  "summary": "Kuyruktaki SFTP aktarımlarını bitirip son kapatma yanıtını bekleyin. Oturumu kapatın; kayıtlı API anahtarını güvenle kaldırın veya geçersiz kılın.",
  "category": "integrations",
  "articleSlug": "sftp-disconnect-safely",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/ftp-server/src/sftp.ts, apps/ftp-server/src/api.ts, apps/ftp-server/src/access.ts, apps/web/src/components/api-keys/api-keys-section.tsx ve apps/help/src/content/articles/sftp-connect.md kaynakları yerelde incelendi. Canlı SFTP oturumu kapatılmadı veya erişim bilgisi geçersiz kılınmadı. Dar kapsamlı kaynak düzeltmesi, 2026-10-23 tarihinde apps/ftp-server/src/api.ts, apps/ftp-server/src/access.ts, apps/ftp-server/src/config.ts, apps/api/src/lib/api-key-auth.ts ve apps/api/src/lib/kv-cache.ts üzerinden kontrol edildi. SFTP önbellek süreleri ayrı API yetkilendirme önbelleğinin yayılmasından ayrıldı; uygulanabildiği yerde ayarlanabilir liste gecikmesi ve sürüm değiştirme açıklandı. Mevcut tam makale inceleme tarihi ve görüntüler özgün kapsamını korur. Canlı işlem yapılmadı.",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-troubleshoot"
  ],
  "keywords": [
    "SFTP bağlantısını güvenle kesme",
    "SFTP bağlantı güvenilirliği ayrıntıları",
    "dosya.dev yardımı",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 6,
  "sourceHash": "e55d92ff90b1fae31d48b3f7164eeacc0d64fcddbbfd2903f061ec5cf13e0c45"
}
---
İlerleme ilk kez %100’e ulaştığında aktarım güvenle bitmiş sayılmaz. dosya.dev, istemci dosya tanıtıcısını kapatana kadar SFTP yüklemelerini arabellekte tutar. Yalnızca başarılı CLOSE yanıtı buluta kaydedildiğini doğrular. Bağlantıyı erken kapatmak uzakta dosya oluşmamasına, indirme kesintisi eksik yerel kopyaya yol açabilir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-disconnect-safely-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-disconnect-safely-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-disconnect-safely-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-disconnect-safely-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-disconnect-safely-help-workflow-2026-10-14.webp" alt="Dört adım: Kuyruktaki aktarımların kapanmasını bekleyin, açık SFTP tanıtıcılarını kapatın, cihazda kayıtlı erişim bilgisini kaldırın. Özel anahtarı geçersiz kılın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dört adım: Kuyruktaki aktarımların kapanmasını bekleyin, açık SFTP tanıtıcılarını kapatın, cihazda kayıtlı erişim bilgisini kaldırın. Özel anahtarı geçersiz kılın. <a class="workflow-map-full" href="/screenshots/sftp-disconnect-safely-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-disconnect-safely-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-disconnect-safely-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Bağlantıyı kesmeden kuyruğun yükleme, indirme veya yalnızca tamamlanmış kayıt içerdiğini belirleyin. Yükleme, çalışma alanı erişimi değiştiğinde, depolama/ilke dosyayı reddettiğinde veya API hatasında CLOSE aşamasında yine hata verebilir. İndirme, yalnızca yerel istemci beklenen bayt sayısını yazdığında tamamlanır.

## Adımlar

1. SFTP kuyruğuna yeni iş eklemeyi bırakın. Gereken her aktarımın etkin veya yeniden denenen durumdan çıkmasını bekleyin. `close`, `read`, `write`, durum 2, 3 veya 4 belirten hatayı saklayın.
2. Yüklemede hedefi yenileyerek veya yeniden listeleyerek uzak adı ve boyutu yerel kaynakla karşılaştırın. İndirmede yerel boyutu karşılaştırın ya da sağlamlığı bilinen kopyaya göre yerel sağlama toplamı hesaplayın.
3. Oturumu bitirmeden uzak düzenleyicileri ve dosya tanıtıcılarını kapatın. OpenSSH isteminde `bye` kullanın. Görsel istemcide süreci öldürmek yerine olağan bağlantı kesme komutunu seçin.
4. İstemcide kuyrukta aktarım veya etkin dosya.dev oturumu kalmadığını doğrulayın. Otomatik yeniden bağlanıyorsa kayıtlı sitenin arka plan senkronizasyonunu kapatın veya siteyi istemcinin başlangıç listesinden çıkarın.
5. Bu bilgisayar artık bağlanmamalıysa kayıtlı `dos_…` parolasını istemcinin özel erişim deposundan kaldırın. Kayıtlı parolayı silmek aynı API anahtarının başka yerdeki kopyalarını geçersiz kılmaz.
6. Bitecek erişim için **Profil → API anahtarları** bölümünü açın. Özel anahtarı seçip **Geçersiz kıl** seçeneğini kullanın. Onay **Anahtar geçersiz kılındı** olur. SFTP, başarılı girişleri en fazla 60 saniye önbelleğe alır; API yetkilendirmesinin ayrı önbellekleri vardır. Geçersiz kılma tamamlanınca yeniden bağlanıp zararsız işlemle reddi doğrulayın. 60 saniye toplam geçersiz kılma sınırı değildir.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="İstemci oturumunu kapatmadan kullanılan API anahtarı al, 2222 bağlantı noktasına bağlan ve aktar aşamalarını gösteren dosya.dev SFTP genel görünümü." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>İstemci oturumunu kapatmadan kullanılan API anahtarı al, 2222 bağlantı noktasına bağlan ve aktar aşamalarını gösteren dosya.dev SFTP genel görünümü. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Anahtarı geçersiz kılmak sonraki işlemleri önler; aktarılmış dosyaları silmez. Oturumu bitirmek de başarılı CLOSE döndürmüş bulut değişikliğini iptal etmez. Temizlik gerekip gerekmediğine karar vermeden hedefi doğrulayın.

Kuyruk takıldıysa işlem adını ve sınırlı sunucu mesajını saklayın. dosya.dev API 403’ü **Permission denied**, API 404’ü **No such file**, diğer hataları durum 4 olarak eşler. Anahtara benzeyen metin gizlenir; mesajlar 180 karakterle sınırlıdır.

## Beklenen sonuç

İstemcide etkin dosya tanıtıcısı veya bekleyen aktarım yoktur. Gereken dosyaların son baytları doğrulanmış, oturum kapanmıştır. Yerelde kaldırılan erişim bilgisi o cihazda yoktur. Geçersiz anahtar, önbellek geçersiz kılma tamamlandıktan sonra yeni bağlantıda veya kimlik doğrulamalı işlemde reddedilir.

## İlgili kılavuzlar

- [SFTP istemcisi bağlayın](/integrations/sftp-connect)
- [SFTP sorunlarını giderin](/troubleshooting/sftp)
