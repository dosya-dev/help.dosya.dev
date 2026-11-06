---
{
  "articleId": "hc-cli-separate-profiles",
  "locale": "tr",
  "revision": 1,
  "title": "dosya.dev CLI profillerini ayırın",
  "summary": "Ayrı XDG ayar kökleri veya ortam anahtarlarıyla CLI erişim bilgilerini ayırın. Her işten önce hesabı ve hedef çalışma alanını doğrulayın.",
  "category": "developers",
  "articleSlug": "cli-separate-profiles",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-15 tarihinde apps/cli/src/config.ts, apps/cli/src/parse-args.ts, apps/cli/src/commands/config-cmd.ts ve apps/cli/src/commands/whoami.ts üzerinden yerel inceleme yapıldı. Üretim profilleri değiştirilmedi.",
  "related": [
    "hc-cli-auth",
    "hc-cli-json-output"
  ],
  "keywords": [
    "CLI profilleri ayırma",
    "dosya.dev CLI otomasyon ayrıntıları",
    "dosya.dev yardım",
    "bulut depolama API"
  ],
  "sourceRevision": 5,
  "sourceHash": "6ce28624c74eac3d3d1af501de7c3c582de5e02ecc82644d745569ca5d6dcd61"
}
---
CLI adlandırılmış profil deposu veya `--profile` bayrağı sunmaz. Kimlikleri farklı `XDG_CONFIG_HOME` klasörleriyle ayırın. Ya da her işleme farklı `DOSYA_API_KEY` sağlayın.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-separate-profiles-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-separate-profiles-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-separate-profiles-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-separate-profiles-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-separate-profiles-help-workflow-2026-10-14.webp" alt="Dört panelde özel XDG kökleri oluşturulur. Desteklenmeyen profil bayrağı olmadan oturum açılır. whoami kontrol edilir. Çalışma alanı açıkça belirlenir." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Şema özel XDG kökleri oluşturmayı, desteklenmeyen profil bayrağı olmadan oturum açmayı, whoami kontrolünü ve çalışma alanını açıkça belirlemeyi gösterir. <a class="workflow-map-full" href="/screenshots/cli-separate-profiles-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-separate-profiles-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-separate-profiles-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

- Normal XDG dosyası `$XDG_CONFIG_HOME/dosya/config.json` olur. XDG ayarı yoksa `~/.dosya/config.json` kullanılır.
- Anahtarda önce komut satırı `--key`, sonra `DOSYA_API_KEY`, sonra ayarlar gelir. Temel URL ortam ayarı kayıtlı değerden ve yerleşik varsayılandan önceliklidir.
- CLI ayar klasörünü 0700, dosyayı 0600 izniyle oluşturur. Gevşek mevcut izinler uyarı üretir.

## Adımlar

1. Her kimliğe özel ayar kökü oluşturun. Örnek: `~/.config/dosya-work` ve `~/.config/dosya-personal`. Her üst klasörü yalnız hesap sahibine açın.
2. Hedef kimlik için `XDG_CONFIG_HOME` ayarlayın. Anahtarı doğrudan argümana yazmak yerine standart girdiden kaydedin. `--profile` kullanmayın. Argüman ayrıştırıcısı bu bayrağı desteklemez.
3. `XDG_CONFIG_HOME=… dosya whoami --json` çalıştırın. Veri değişikliğinden önce beklenen hesap kimliğini doğrulayın.
4. Destekleyen komutlara hedef çalışma alanını açıkça verin. Ya da ilgili okuma komutunun döndürdüğü mevcut alanı doğrulayın. Ayarları ayırmak sizin yerinize çalışma alanı seçmez.
5. Geçici işlerde zamanlayıcının gizli bilgi deposundan `DOSYA_API_KEY` ve ayrı boş XDG kökü kullanın. `--key` ikisinden de önceliklidir.
6. Gizli olmayan profil adı, ayar kökü, doğrulanmış hesap ve çalışma alanı kimliklerini kaydedin. Değer iş tanımından farklıysa çalışmayı reddedin.

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="dosya.dev CLI profillerini ayırmak için kurulum ve komut başvuruları sunan CLI genel bakışı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>CLI genel bakışı “dosya.dev CLI profillerini ayırın” rehberinin kurulum ve komut başvurularını sunar. <a href="/screenshots/developer-cli-overview-2026-10-13.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Her işlem özel ayar kökü veya ortamdan tek hedef anahtarı alır. Hesabı doğrular. Yalnız açıkça kontrol edilmiş çalışma alanında işlem yapar. Desteklenmeyen profil bayrağı gerekmez.

## Sorun giderme

**Yanlış hesap görünüyor.** Ayar dosyasını değiştirmeden daha öncelikli `--key` veya `DOSYA_API_KEY` kontrol edin.

**CLI izin uyarısı veriyor.** Klasörü 0700, `config.json` dosyasını 0600 yapın. Ardından dosya sahipliğini doğrulayın.

**İki iş birbirini hâlâ etkiliyor.** Farklı `XDG_CONFIG_HOME` değerleri verin. Üst kabukta ortak tek anahtarı dışa aktarmayın.

## İlgili rehberler

- [dosya.dev CLI kimlik doğrulaması](/developers/cli-authenticate)
- [CLI JSON çıktısını kullanma](/developers/cli-json-output)
