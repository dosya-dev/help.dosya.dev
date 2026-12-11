---
{
  "articleId": "hc-sftp-host-key-warning",
  "locale": "tr",
  "revision": 2,
  "title": "SFTP sunucu anahtarı uyarısını giderin",
  "summary": "SFTP sunucu anahtarı isteminde durun. Sunucunun parmak izini yayımladığımız değerle karşılaştırın; SSH kimlik denetimini atlamadan bağlanın.",
  "category": "integrations",
  "articleSlug": "sftp-host-key-warning",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "2026-10-14 tarihinde apps/web/src/lib/integrations.ts, apps/ftp-server/src/sftp.ts, apps/ftp-server/src/config.ts, apps/help/src/content/articles/sftp-connect.md ve apps/status/src/probes/sftp.ts kaynakları yerelde incelendi. Sunucu anahtarı uyarısı canlı bir istemcide sınanmadı. Üretim sunucu anahtarı parmak izi (sftp.dosya.dev bağlantı noktası 2222, ED25519, SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw) 2026-12-11 tarihinde üretim ağ geçidine yapılan ssh-keyscan ile kontrol edildi ve ağ geçidindeki anahtar dosyasıyla eşleşiyor.",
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
  "sourceRevision": 6,
  "sourceHash": "3048475d536d0fa83243a0f407c747bfbce6d1bb82e8c196f19d1c40cebe0a5c"
}
---
SSH sunucu anahtarı uyarısı dosya.dev parolanızı veya API anahtarınızı değil, sunucunun kimliğini ilgilendirir. İstem beklenmedikse, başka sunucu/bağlantı noktası belirtiyorsa veya kayıtlı anahtarın değiştiğini söylüyorsa kimlik doğrulamadan durun. `dos_…` erişim bilgisini yenilemek sunucu anahtarı uyuşmazlığını çözmez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14.webp" alt="Dört adım: Anahtar uyarısında iptal edin, dosya.dev uç noktasını doğrulayın. Parmak izini yayımlanan değerle karşılaştırın; yalnızca tam eşleşmeyi kabul edin." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dört adım: Anahtar uyarısında iptal edin, dosya.dev uç noktasını doğrulayın. Parmak izini yayımlanan değerle karşılaştırın; yalnızca tam eşleşmeyi kabul edin. <a class="workflow-map-full" href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Uygulamadaki üretim bağlantı hedefi, `2222` bağlantı noktasındaki `sftp.dosya.dev` sunucusudur. Sunucu anahtarı ED25519 türündedir ve parmak izi şudur: `SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw`. Bu değeri HTTPS üzerinden sunulan Yardım Merkezi’nde ve güvenlik teknik belgemizde, yani SSH bağlantısından ayrı bir kanalda yayımlıyoruz. `ssh-keyscan -p 2222 -t ed25519 sftp.dosya.dev | ssh-keygen -lf -` komutu ağınız üzerinden size ulaşan anahtarı gösterir. Bu tek başına anahtarın dosya.dev’e ait olduğunu kanıtlamaz; yayımlanan değerle karşılaştırmak ise kanıtlar.

## Adımlar

1. Görünen anahtarı kabul etmeden, API parolasını girmeden bağlantıyı iptal edin. Tam sunucu adı, bağlantı noktası, anahtar algoritması, parmak izi, istemci adı ve istem zamanını saklayın.
2. Kayıtlı sitenin `sftp.dosya.dev:2222` adresini hedeflediğini doğrulayın. 22 bağlantı noktası, ham IP, vekil sunucu adı, FTP veya FTPS uyarısı belgelenen dosya.dev SFTP uç noktası değildir.
3. İlk bağlantı mı, güven kaydı olmayan yeni cihaz mı, yoksa mevcut kayıt için **REMOTE HOST IDENTIFICATION HAS CHANGED!** uyarısı mı olduğunu belirleyin. Değişmiş anahtarı daha yüksek risk sayın.
4. Görünen parmak izinin her karakterini ve anahtar türünü yukarıda yayımlanan değerle karşılaştırın. OpenSSH parmak izini tam olarak bu `SHA256:` biçiminde gösterir. Uyarı penceresini kendi doğrulama kaynağı saymayın.
5. Değerler eşleşirse özgün istemcide anahtarı kabul edip parola doğrulamasına devam edin. Farklıysa bağlantıyı kapalı tutun, API anahtarını göndermeyin ve gördüğünüz parmak izini, zamanı ve bağlı olduğunuz ağı security@dosya.dev adresine e-postayla bildirin. Anahtarı değiştirirsek bunu Yardım Merkezi’nde ve güvenlik teknik belgesinde önceden duyururuz.
6. Kabulden sonra tam hesap e-postası ve özel API anahtarıyla bağlanın. İstenen çalışma alanını listeleyip salt okunur test yapın. Kalıcı “tüm sunucu anahtarlarını kabul et” veya `StrictHostKeyChecking=no` çözümünü asla açmayın.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="Sunucu adı ve bağlantı noktası anahtar istemiyle eşleşmesi gereken 2222 bağlantı noktalı terminal komutuyla dosya.dev SFTP özeti." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Sunucu adı ve bağlantı noktası anahtar istemiyle eşleşmesi gereken 2222 bağlantı noktalı terminal komutuyla dosya.dev SFTP özeti. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

İlk kullanım istemi, istemcide güven kaydı olmadığı için olağan olabilir. Değişmiş anahtar uyarısı meşru sunucu yenilemesini de izleyebilir. Ancak eski kaydı bağımsız doğrulamadan silmek uyarının sağladığı korumayı kaldırır. Ağ trafiğine müdahale edilmesi ve yanlış kayıtlı sunucuya bağlanmak aynı belirtiyi verir; tek başına istem bunları ayıramaz.

API anahtarlarını, kayıtlı sunucu dosyalarını veya hata ayıklama günlüklerinin tamamını bildirime eklemeyin. Sunucu kimliğini incelememiz için sunucu, bağlantı noktası, algoritma, parmak izi, zaman, ağ ve istemci sürümü yeterlidir.

## Beklenen sonuç

İstemci, sunucu anahtarını yalnızca görünen parmak izi bu Yardım Merkezi’nde yayımlanan değerle eşleşince saklar; ardından `sftp.dosya.dev:2222` ile kimlik doğrular. Uyuşmazlıkta oturum kapalı kalır, erişim bilgileri gönderilmez.

## İlgili kılavuzlar

- [SFTP istemcisi bağlayın](/integrations/sftp-connect)
- [Kısıtlı anahtarla SFTP bağlantısı kurun](/integrations/sftp-restricted-key)
