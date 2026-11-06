---
{
  "articleId": "hc-sftp-host-key-warning",
  "locale": "tr",
  "revision": 1,
  "title": "SFTP sunucu anahtarı uyarısını giderin",
  "summary": "SFTP sunucu anahtarı isteminde durun. Parmak izini güvenilir dosya.dev kanalından doğrulayın; SSH kimlik denetimini atlamadan bağlanın.",
  "category": "integrations",
  "articleSlug": "sftp-host-key-warning",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/lib/integrations.ts, apps/ftp-server/src/sftp.ts, apps/ftp-server/src/config.ts, apps/help/src/content/articles/sftp-connect.md ve apps/status/src/probes/sftp.ts kaynakları yerelde incelendi. Yerelde onaylı üretim parmak izi veya canlı sunucu anahtarı istemi yoktu.",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-restricted-key"
  ],
  "keywords": [
    "SFTP sunucu anahtarı uyarısı",
    "SFTP istemci işlemleri",
    "dosya.dev yardımı",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "d918ae14151998b6d8bec0d6023d37ed9aa92e85406bcd9dc27685deb539f482"
}
---
SSH sunucu anahtarı uyarısı dosya.dev parolanızı veya API anahtarınızı değil, sunucunun kimliğini ilgilendirir. İstem beklenmedikse, başka sunucu/bağlantı noktası belirtiyorsa veya kayıtlı anahtarın değiştiğini söylüyorsa kimlik doğrulamadan durun. `dos_…` erişim bilgisini yenilemek sunucu anahtarı uyuşmazlığını çözmez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14.webp" alt="Dört adım: Anahtar uyarısında iptal edin, dosya.dev uç noktasını doğrulayın. Güvenilir parmak izini ayrı kanaldan alın; yalnızca tam eşleşmeyi kabul edin." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dört adım: Anahtar uyarısında iptal edin, dosya.dev uç noktasını doğrulayın. Güvenilir parmak izini ayrı kanaldan alın; yalnızca tam eşleşmeyi kabul edin. <a class="workflow-map-full" href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Uygulamadaki üretim bağlantı hedefi, `2222` bağlantı noktasındaki `sftp.dosya.dev` sunucusudur. Sunucu anahtarını başlangıçta yükler. Bu kod deposunda kılavuzun güvenle yayımlayabileceği onaylı üretim parmak izi yoktur. `ssh-keyscan`, aynı ağ yolunda sunulan anahtarı toplayabilir; tek başına anahtarın dosya.dev’e ait olduğunu kanıtlamaz.

## Adımlar

1. Görünen anahtarı kabul etmeden, API parolasını girmeden bağlantıyı iptal edin. Tam sunucu adı, bağlantı noktası, anahtar algoritması, parmak izi, istemci adı ve istem zamanını saklayın.
2. Kayıtlı sitenin `sftp.dosya.dev:2222` adresini hedeflediğini doğrulayın. 22 bağlantı noktası, ham IP, vekil sunucu adı, FTP veya FTPS uyarısı belgelenen dosya.dev SFTP uç noktası değildir.
3. İlk bağlantı mı, güven kaydı olmayan yeni cihaz mı, yoksa mevcut kayıt için **REMOTE HOST IDENTIFICATION HAS CHANGED!** uyarısı mı olduğunu belirleyin. Değişmiş anahtarı daha yüksek risk sayın.
4. Güncel parmak izini dosya.dev desteği veya sistem yöneticisinden ayrı güvenilir kanalla alın. Anahtar türünü ve parmak izinin her karakterini karşılaştırın. Uyarı penceresini kendi doğrulama kaynağı saymayın.
5. Değerler eşleşirse özgün istemcide anahtarı kabul edip parola doğrulamasına devam edin. Farklıysa veya güvenilir değer yoksa bağlantıyı kapalı tutun; yakalanan, sır içermeyen ayrıntıları desteğe gönderin.
6. Kabulden sonra tam hesap e-postası ve özel API anahtarıyla bağlanın. İstenen çalışma alanını listeleyip salt okunur test yapın. Kalıcı “tüm sunucu anahtarlarını kabul et” veya `StrictHostKeyChecking=no` çözümünü asla açmayın.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="Sunucu adı ve bağlantı noktası anahtar istemiyle eşleşmesi gereken 2222 bağlantı noktalı terminal komutuyla dosya.dev SFTP özeti." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Sunucu adı ve bağlantı noktası anahtar istemiyle eşleşmesi gereken 2222 bağlantı noktalı terminal komutuyla dosya.dev SFTP özeti. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

İlk kullanım istemi, istemcide güven kaydı olmadığı için olağan olabilir. Değişmiş anahtar uyarısı meşru sunucu yenilemesini de izleyebilir. Ancak eski kaydı bağımsız doğrulamadan silmek uyarının sağladığı korumayı kaldırır. Ağ trafiğine müdahale edilmesi ve yanlış kayıtlı sunucuya bağlanmak aynı belirtiyi verir; tek başına istem bunları ayıramaz.

API anahtarlarını, kayıtlı sunucu dosyalarını veya tüm hata ayıklama günlüklerini herkese açık destek isteğine yapıştırmayın. Kimlik doğrulama için sunucu, bağlantı noktası, algoritma, parmak izi, zaman ve istemci sürümü yeterlidir.

## Beklenen sonuç

İstemci, yalnızca bağımsız olarak sağlanan parmak izi görünen değerle eşleşince sunucu anahtarını saklar; ardından `sftp.dosya.dev:2222` ile kimlik doğrular. Uyuşmazlıkta oturum kapalı kalır, erişim bilgileri gönderilmez.

## İlgili kılavuzlar

- [SFTP istemcisi bağlayın](/integrations/sftp-connect)
- [Kısıtlı anahtarla SFTP bağlantısı kurun](/integrations/sftp-restricted-key)
