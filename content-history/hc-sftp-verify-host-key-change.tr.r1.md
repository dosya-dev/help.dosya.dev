---
{
  "articleId": "hc-sftp-verify-host-key-change",
  "locale": "tr",
  "revision": 1,
  "title": "SFTP sunucu anahtarı değişimini doğrulayın",
  "summary": "Değişen SFTP sunucu anahtarını güvenilir dosya.dev kanalından doğrulayın. Yalnızca tam eşleşmede kayıtlı anahtarı değiştirip yeniden bağlanın.",
  "category": "integrations",
  "articleSlug": "sftp-verify-host-key-change",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/lib/integrations.ts, apps/ftp-server/src/sftp.ts, apps/ftp-server/src/config.ts, apps/status/src/probes/sftp.ts ve apps/help/src/content/articles/sftp-connect.md kaynakları yerelde incelendi. Üretim parmak izi veya gerçek anahtar yenilemesi doğrulanmadı.",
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
  "sourceRevision": 5,
  "sourceHash": "5a36b9186a8c80a0cc4eb602eca9131636303a4e93388df054ade725335abafb"
}
---
**REMOTE HOST IDENTIFICATION HAS CHANGED!**, sunucunun sunduğu anahtarın o sunucu ve bağlantı noktası için kayıtlı anahtardan farklı olduğunu belirtir. Meşru yenileme, eski takma ad veya yanlış sunucu bağlantısından kaynaklanabilir; ağ trafiğine müdahaleyi de gösterebilir. Güvenilir karşılaştırma değişikliği açıklayana kadar kayıtlı anahtarı silmeyin.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" alt="Dört adım: Değişmiş anahtarlı oturumu iptal edin, üretim parmak izini ayrı kanaldan isteyin. Her karakteri karşılaştırıp yalnızca doğrulanmış kaydı değiştirin." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dört adım: Değişmiş anahtarlı oturumu iptal edin, üretim parmak izini ayrı kanaldan isteyin. Her karakteri karşılaştırıp yalnızca doğrulanmış kaydı değiştirin. <a class="workflow-map-full" href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Belgelenmiş dosya.dev hedefi `2222` bağlantı noktasındaki `sftp.dosya.dev` sunucusudur. Standart dışı bağlantı noktalarında bilinen sunucu kayıtları çoğunlukla ad ve bağlantı noktasına birlikte bağlıdır. İstemcinin hangi kayda itiraz ettiğini doğrulayın. Kod deposu başlangıç ayarlarını tutar; onaylı üretim parmak izi içermez.

## Adımlar

1. Hesap e-postanıza ait API anahtarını parola olarak göndermeden bağlantıyı iptal edin. Uyarı metni, sunulan algoritma ve parmak izi, sunucu adı, bağlantı noktası, istemci sürümü ve zamanı saklayın.
2. Kayıtlı sitedeki takma ad, ham IP, vekil sunucu veya 22 bağlantı noktasını inceleyin. Yanlış uç noktayı düzeltmek, yanlış sunucuya güveni değiştirmekten daha güvenlidir.
3. Güncel üretim parmak izini, bu SFTP bağlantısından ayrı kanalla dosya.dev desteği veya sistem yöneticinizden isteyin. Planlı yenileme olup olmadığını ve hangi anahtar türünün sunulacağını sorun.
4. Güvenilir parmak izini yeni değerle karakter karakter karşılaştırın. Farklı algoritma veya tek değişen karakter, kontrolün geçmediğini gösterir. Eski güven kaydını koruyup bağlantıyı kapalı tutun.
5. Yalnızca tam eşleşmeden sonra istemcinin sunucu anahtarı yöneticisiyle `sftp.dosya.dev:2222` için tek kaydı kaldırın veya değiştirin. Tüm bilinen sunucular veri tabanını temizlemeyin, otomatik güveni açmayın.
6. Yeniden bağlanın. İstemin doğrulanan anahtarı gösterdiğini kontrol edin. Özel API anahtarıyla kimlik doğrulayıp salt okunur çalışma alanı listesi alın. İkinci değişikliği hemen bildirin.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="Kayıtlı sunucu anahtarını değiştirmeden kontrol edilen, belgelenmiş 2222 bağlantı noktasıyla dosya.dev SFTP genel görünümü." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Kayıtlı sunucu anahtarını değiştirmeden kontrol edilen, belgelenmiş 2222 bağlantı noktasıyla dosya.dev SFTP genel görünümü. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

SSH sunucu anahtarı kaydını değiştirmek, API anahtarı geçerliliğini, izin kapsamını, çalışma alanı sabitlemesini veya rol izinlerini etkilemez. API anahtarını geçersiz kılmak da SSH güven kaydını güncellemez. Bunlar bağımsız kimlik denetimleridir.

`dos_…` sırrını, tüm istemci ayarlarını veya özel bilinen sunucular veri tabanını desteğe göndermeyin. Eski/yeni herkese açık parmak izleri, algoritma, uç nokta, zaman ve istemci adı doğrulama kararı için yeterlidir.

## Beklenen sonuç

Kayıtlı güven girdisi yalnızca yeni parmak izi ayrıca doğrulanmış dosya.dev değeriyle eşleşince değişir. Sonraki bağlantı `sftp.dosya.dev:2222` adresine ulaşır; doğrulanan anahtarı sunar ve zararsız çalışma alanı listesi tamamlanır.

## İlgili kılavuzlar

- [SFTP istemcisi bağlayın](/integrations/sftp-connect)
- [SFTP sorunlarını giderin](/troubleshooting/sftp)
