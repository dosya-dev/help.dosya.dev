---
{
  "articleId": "hc-cli-json-output",
  "locale": "tr",
  "revision": 1,
  "title": "dosya.dev CLI JSON çıktısını kullanın",
  "summary": "Komuta özgü dosya.dev CLI sonuç kayıtları için --json kullanın. Uyarıları stdout dışında tutun. Tek şema beklemek yerine her komutun belgelenen nesnesini inceleyin.",
  "category": "developers",
  "articleSlug": "cli-json-output",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-15 tarihinde apps/cli/src/parse-args.ts, apps/cli/src/output.ts, apps/cli/src/commands/whoami.ts ve apps/cli/src/commands/config-cmd.ts üzerinden yerel inceleme yapıldı. Üretim komutları çalıştırılmadı.",
  "related": [
    "hc-cli-install",
    "hc-cli-transfer"
  ],
  "keywords": [
    "CLI json çıktısı",
    "Gelişmiş dosya.dev CLI iş akışları",
    "dosya.dev yardım",
    "bulut depolama API"
  ],
  "sourceRevision": 5,
  "sourceHash": "1758e5edbd8d91a48c892e2b97f47fcdbb7f6c8fd0dfc9b53961b56ea9a568b1"
}
---
stdout üzerinde girintili JSON istemek için `--json` veya `-j` kullanın. dosya.dev her komutu ortak `{ok,data}` şemasına sarmaz. `whoami` kullanıcı nesnesini verir. Listeleme komutları API yapısını korur. Kullanım komutu kendi raporunu oluşturur.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-json-output-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-json-output-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-json-output-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-json-output-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-json-output-help-workflow-2026-10-14.webp" alt="Ayrı akışlarla JSON istemeyi, işlem durumunu saklamayı, komuta özgü yapıyı ayrıştırmayı ve gerekli alanları doğrulamayı gösteren dört akış paneli." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Şema, ayrı akışlarla JSON istemeyi, işlem durumunu saklamayı, komuta özgü yapıyı ayrıştırmayı ve gerekli alanları doğrulamayı kapsar. <a class="workflow-map-full" href="/screenshots/cli-json-output-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-json-output-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-json-output-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

- Komutu bir kez silinebilecek veya salt okunur verilerle çalıştırın. Betiğinizin ihtiyaç duyduğu alanları desteklediğini doğrulayın.
- stderr akışını ayrı yakalayın. JSON modunda bile uyarılar ve hata ayıklama bilgileri orada kalır.
- `config get` saklanan API anahtarını gizler. Bu yüzden JSON çıktısı tanılama için güvenlidir ama erişim bilgisini yeniden oluşturamaz.

## Adımlar

1. `dosya whoami --json` gibi salt okunur deneme komutu çalıştırın. stdout ve stderr akışlarını ayrı dosyalara yönlendirin.
2. Ayrıştırmadan önce çıkış kodunu saklayın. Sıfırdan farklı kodla biten komutta, stderr sorunu açıkça anlatsa bile stdout boş veya eksik kalabilir.
3. Gerçek üst düzey yapıyı ayrıştırın. `whoami` için kullanıcı alanlarını doğrudan okuyun. `ls` için aynı anahtarları beklemek yerine listeleme sarmalayıcısını inceleyin.
4. Eksik alanın betiği durdurması için yalnız gerekli değerleri `jq -e` ile seçin. Tek kimlik yeterliyken tüm hesap veya dosya yanıtını saklamayın.
5. stderr akışını iş günlüğüyle, JSON stdout çıktısını makinenin sonuç kaydıyla saklayın. JSON ayrıştırıcısından önce bunları `2>&1` ile asla birleştirmeyin.
6. Bağımlı komutu başlatmadan önce sonuçtaki amaçlanan çalışma alanı kimliğini veya dönen dosya kimliğini doğrulayın.

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="dosya.dev CLI JSON çıktısı kullanımı için kurulum ve komut başvurularını içeren CLI genel görünümü." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>CLI genel görünümü, “dosya.dev CLI JSON çıktısını kullanın” için gereken kurulum ve komut başvurularını sunar. <a href="/screenshots/developer-cli-overview-2026-10-13.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Başarılı komut stdout akışına komuta özgü, geçerli tek JSON belgesi yazar. İlerleme ve uyarılar stderr üzerinde kalır. Betik hem çıkış durumunu hem gerekli alanları denetler.

## Sorun giderme

**`jq` geçersiz JSON bildiriyor.** stdout ve stderr akışlarının birleştirilmediğini doğrulayın. Sonra özgün çıkış kodunu inceleyin.

**Başka komutta bulunan alan eksik.** Bu komutun çıktı yapısını okuyun. Ortak sonuç zarfı yoktur.

**Anahtar değeri gizlenmiş.** `config get` için bu normaldir. Gizli bilgileri CLI tanılama çıktısından değil, bunları sağlayan gizli bilgi deposundan alın.

## İlgili kılavuzlar

- [CLI uygulamasını kurun](/developers/cli-install)
- [CLI ile aktarın](/developers/cli-transfer)