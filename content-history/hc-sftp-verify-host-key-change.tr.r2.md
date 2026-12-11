---
{
  "articleId": "hc-sftp-verify-host-key-change",
  "locale": "tr",
  "revision": 2,
  "title": "SFTP sunucu anahtarı değişimini doğrulayın",
  "summary": "Değişen SFTP sunucu anahtarını yayımladığımız parmak iziyle karşılaştırın. Yalnızca tam eşleşmede kayıtlı anahtarı değiştirip yeniden bağlanın.",
  "category": "integrations",
  "articleSlug": "sftp-verify-host-key-change",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "2026-10-14 tarihinde apps/web/src/lib/integrations.ts, apps/ftp-server/src/sftp.ts, apps/ftp-server/src/config.ts, apps/status/src/probes/sftp.ts ve apps/help/src/content/articles/sftp-connect.md kaynakları yerelde incelendi. Gerçek anahtar yenilemesi sınanmadı. Üretim sunucu anahtarı parmak izi (sftp.dosya.dev bağlantı noktası 2222, ED25519, SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw) 2026-12-11 tarihinde üretim ağ geçidine yapılan ssh-keyscan ile kontrol edildi ve ağ geçidindeki anahtar dosyasıyla eşleşiyor.",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-troubleshoot"
  ],
  "keywords": [
    "SFTP sunucu anahtarı değişimini doğrulama",
    "SFTP bağlantı güvenilirliği ayrıntıları",
    "dosya.dev yardımı",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 6,
  "sourceHash": "980b0e32f2559aa853cd44dca9a9b60645a7247577a174ac5836c25129525b6f"
}
---
**REMOTE HOST IDENTIFICATION HAS CHANGED!**, sunucunun sunduğu anahtarın o sunucu ve bağlantı noktası için kayıtlı anahtardan farklı olduğunu belirtir. Meşru yenileme, eski takma ad veya yanlış sunucu bağlantısından kaynaklanabilir; ağ trafiğine müdahaleyi de gösterebilir. Yeni parmak izi yayımladığımız değerle eşleşene kadar kayıtlı anahtarı silmeyin.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" alt="Dört adım: Anahtarı değişen oturumu iptal edin, uç noktayı kontrol edin. Her karakteri yayımlanan parmak iziyle karşılaştırın, yalnızca doğrulanmış kaydı değiştirin." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dört adım: Anahtarı değişen oturumu iptal edin, uç noktayı kontrol edin. Her karakteri yayımlanan parmak iziyle karşılaştırın, yalnızca doğrulanmış kaydı değiştirin. <a class="workflow-map-full" href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Belgelenmiş dosya.dev hedefi `2222` bağlantı noktasındaki `sftp.dosya.dev` sunucusudur. Sunucu anahtarı ED25519 türündedir ve parmak izi şudur: `SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw`. Bu değeri Yardım Merkezi’nde ve güvenlik teknik belgemizde yayımlıyoruz; anahtarı değiştirirsek bunu ikisinde de önceden duyururuz. Standart dışı bağlantı noktalarında bilinen sunucu kayıtları çoğunlukla ad ve bağlantı noktasına birlikte bağlıdır. İstemcinin hangi kayda itiraz ettiğini doğrulayın.

## Adımlar

1. Hesap e-postanıza ait API anahtarını parola olarak göndermeden bağlantıyı iptal edin. Uyarı metni, sunulan algoritma ve parmak izi, sunucu adı, bağlantı noktası, istemci sürümü ve zamanı saklayın.
2. Kayıtlı sitedeki takma ad, ham IP, vekil sunucu veya 22 bağlantı noktasını inceleyin. Yanlış uç noktayı düzeltmek, yanlış sunucuya güveni değiştirmekten daha güvenlidir.
3. Yeni parmak izini yayımlanan değerle karakter karakter karşılaştırın: ED25519, `SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw`. Ağınız üzerinden size ulaşan anahtarı görmek için `ssh-keyscan -p 2222 -t ed25519 sftp.dosya.dev | ssh-keygen -lf -` komutunu çalıştırın. Tarama tek başına bir şey kanıtlamaz; kanıtlayan karşılaştırmadır.
4. Yayımlanan değerden tek bir karakter ya da anahtar türü bile farklıysa anahtar doğrulanmamıştır. Eski güven kaydını koruyup bağlantıyı kapalı tutun, API anahtarını göndermeyin ve gördüğünüz parmak izini, zamanı ve bağlı olduğunuz ağı security@dosya.dev adresine e-postayla bildirin.
5. Yalnızca yeni değer yayımlanan parmak iziyle eşleştiğinde istemcinin sunucu anahtarı yöneticisiyle `sftp.dosya.dev:2222` için tek kaydı kaldırın veya değiştirin. Tüm bilinen sunucular veri tabanını temizlemeyin, otomatik güveni açmayın.
6. Yeniden bağlanın. İstemin doğrulanan anahtarı gösterdiğini kontrol edin. Özel API anahtarıyla kimlik doğrulayıp salt okunur çalışma alanı listesi alın. İkinci değişikliği hemen bildirin.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="Kayıtlı sunucu anahtarını değiştirmeden kontrol edilen, belgelenmiş 2222 bağlantı noktasıyla dosya.dev SFTP genel görünümü." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Kayıtlı sunucu anahtarını değiştirmeden kontrol edilen, belgelenmiş 2222 bağlantı noktasıyla dosya.dev SFTP genel görünümü. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

SSH sunucu anahtarı kaydını değiştirmek, API anahtarı geçerliliğini, izin kapsamını, çalışma alanı sabitlemesini veya rol izinlerini etkilemez. API anahtarını geçersiz kılmak da SSH güven kaydını güncellemez. Bunlar bağımsız kimlik denetimleridir.

`dos_…` sırrını, tüm istemci ayarlarını veya özel bilinen sunucular veri tabanını bize göndermeyin. Uyuşmazlığı incelememiz için eski ve yeni herkese açık parmak izleri, algoritma, uç nokta, zaman, ağ ve istemci adı yeterlidir.

## Beklenen sonuç

Kayıtlı güven girdisi yalnızca yeni parmak izi bu Yardım Merkezi’nde yayımlanan değerle eşleşince değişir. Sonraki bağlantı `sftp.dosya.dev:2222` adresine ulaşır; doğrulanan anahtarı sunar ve zararsız çalışma alanı listesi tamamlanır.

## İlgili kılavuzlar

- [SFTP istemcisi bağlayın](/integrations/sftp-connect)
- [SFTP sorunlarını giderin](/troubleshooting/sftp)
