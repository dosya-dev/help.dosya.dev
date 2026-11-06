---
{
  "articleId": "hc-cli-update-version",
  "locale": "tr",
  "revision": 1,
  "title": "dosya.dev CLI sürümünü güncelleyin",
  "summary": "Kurulu CLI sürümünü kontrol edin. Güvenilir sürümün sağlama toplamını doğrulayın. Yalnız desteklenen derlenmiş dosyayı onaylı derlemeyle değiştirin.",
  "category": "developers",
  "articleSlug": "cli-update-version",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-15 tarihinde apps/cli/src/commands/upgrade.ts, apps/cli/src/commands/upgrade-policy.ts, apps/cli/src/runtime.ts ve apps/cli/package.json üzerinden yerel inceleme yapıldı. Üretim yürütülebilir dosyaları değiştirilmedi. Düzeltme 2026-10-22 tarihinde apps/cli/src/commands/upgrade.ts üzerinden incelendi. Sağlama toplamı doğrulaması diske yazmadan önce yapılır. Uyuşmazlıkta indirme reddedilir, kurulu dosya değişmez. Üretim dosyaları değiştirilmedi.",
  "related": [
    "hc-cli-install",
    "hc-cli-transfer"
  ],
  "keywords": [
    "CLI sürüm güncelleme",
    "ileri dosya.dev CLI akışları",
    "dosya.dev yardım",
    "bulut depolama API"
  ],
  "sourceRevision": 6,
  "sourceHash": "7b0b9058edb09bf2778a012df4fa96b04eee9a459bd20492bdb56783025ece70"
}
---
`dosya upgrade` kurulu derlenmiş dosya içindir. Kaynak kod kopyası için değildir. Desteklenen hedefler Linux x64, macOS arm64 veya x64 ve Windows x64 olur.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-update-version-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-update-version-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-update-version-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-update-version-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-update-version-help-workflow-2026-10-14.webp" alt="Dört panelde sürüm ve yol kaydedilir. Güncelleme bilinçli çalıştırılır. Sürüm SHA-256 değeri doğrulanır. Yeni işlemden tekrar sınanır." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Şema sürüm ve yolu kaydetmeyi, güncellemeyi bilinçli çalıştırmayı, sürüm SHA-256 değerini doğrulamayı ve yeni işlemden tekrar sınamayı gösterir. <a class="workflow-map-full" href="/screenshots/cli-update-version-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-update-version-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-update-version-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

- `dosya --version` çalıştırın. Değiştirmeden önce mevcut yürütülebilir dosya yolunu kaydedin.
- Resmî ve güvenilir API adresini kullanın. Özel sürüm sunucusu için açık özel sunucu izni gerekir. Kurumunuzun bu sunucuyu onaylaması önerilir.
- Sürüm bildirim isteği 30 saniyede zaman aşımına uğrar. Yürütülebilir dosyanın indirilmesi için 300 saniye tanınır.

## Adımlar

1. `dosya --version` çalıştırın. İşletim sisteminin komut aramasıyla etkin dosyayı doğrulayın. İş geliştirme kopyasını çağırıyorsa durun.
2. Etkileşimli bakım zamanında `dosya upgrade` çalıştırın. `--force` yalnız aynı sürümü yeniden kurmak veya bilerek onaylı eski sürüme dönmek için kullanılsın.
3. Platform dosyasını güncelleyici seçsin. Benzer adlı başka dosya kullanmak yerine desteklenmeyen mimariyi reddedin.
4. İndirilen dosyanın SHA-256 değeri sürüm bildirimiyle eşleşmelidir. Sağlama toplamı eşleşmezse indirilen dosyayı reddedin. Kurulu dosya değişmeden kalsın.
5. Güncelleyici 0755 izinli geçici yürütülebilir dosyayı hazırlasın. Hedefi yeniden adlandırmayla veya olmazsa kopyalayarak değiştirsin.
6. Yeni kabukta `dosya --version` yeniden çalıştırın. Zamanlanmış işleri açmadan salt okunur `whoami --json` kontrolü yapın.

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="dosya.dev CLI güncellemesi için kurulum ve komut başvuruları sunan CLI genel bakışı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>CLI genel bakışı “dosya.dev CLI sürümünü güncelleyin” rehberinin kurulum ve komut başvurularını sunar. <a href="/screenshots/developer-cli-overview-2026-10-13.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Desteklenen derlenmiş dosya yalnız sürüm bildirimi ve SHA-256 doğrulamasından sonra değiştirilir. Yeni çağrı onaylı sürümü bildirir. Salt okunur kontrol için kimlik doğrulayabilir.

## Sorun giderme

**Güncelleme çalışma ortamını desteklemiyor.** Desteklenen işletim sistemi ve mimari için yayımlanmış derlenmiş dosyayı kurun.

**Sağlama toplamı farklı.** Güvenilir adresten yeniden deneyin. Doğrulamayı asla atlamayın.

**Eski sürüm hâlâ çalışıyor.** Komut arama sırası ve uzun süredir çalışan işlemleri inceleyin. Dosyanın değişmesi zaten çalışan işlemi değiştirmez.

## İlgili rehberler

- [CLI kurma](/developers/cli-install)
- [CLI ile aktarım](/developers/cli-transfer)
