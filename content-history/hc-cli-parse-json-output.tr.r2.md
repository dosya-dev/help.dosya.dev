---
{
  "articleId": "hc-cli-parse-json-output",
  "locale": "tr",
  "revision": 2,
  "title": "Betikte dosya.dev CLI JSON çıktısını ayrıştırın",
  "summary": "dosya.dev CLI çıkış durumunu koruyun. Kısmi hatalarda bile geçerli, komuta özgü JSON çıktısını ayrıştırın. Bağımlı işleri yalnız başarı doğrulandıktan sonra başlatın.",
  "category": "developers",
  "articleSlug": "cli-parse-json-output",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "2026-12-11 tarihinde CLI 1.2.0 için apps/cli/src/output.ts, apps/cli/src/commands/sync.ts, apps/cli/src/sync/outcome.ts ve apps/cli/src/commands/upload.ts üzerinden yerel inceleme yapıldı. Üretim komutları çalıştırılmadı.",
  "related": [
    "hc-cli-auth",
    "hc-cli-json-output",
    "hc-cli-backup-folder"
  ],
  "keywords": [
    "CLI json çıktısı ayrıştırma",
    "dosya.dev CLI otomasyon ayrıntıları",
    "dosya.dev yardım",
    "bulut depolama API"
  ],
  "sourceRevision": 6,
  "sourceHash": "9f16c794848ec1fca25553232a57b985b18277230a00ab1967aee4d262f26219"
}
---
Sağlam kabuk sarmalayıcısı, `jq` çalıştırmadan önce dosya.dev işlem durumunu korur. JSON çıktısı komuta özgüdür. Toplu komutlarda herhangi bir öğe tamamlanamazsa normalde kullanılabilir başarı ve hata kayıtları verilir, ardından sıfırdan farklı bir kodla çıkılır. Bu kod çoğu toplu komutta 1, kısmi bir `dosya sync run` çalışmasında 6 olur.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-parse-json-output-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-parse-json-output-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-parse-json-output-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-parse-json-output-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-parse-json-output-help-workflow-2026-10-14.webp" alt="Çıktıyı ayırmayı, CLI çıkış sınıfını korumayı, komuta özgü JSON doğrulamasını ve toplu işlem hata kayıtlarını incelemeyi gösteren dört akış paneli." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Şema, çıktıyı ayırmayı, CLI çıkış sınıfını korumayı, komuta özgü JSON doğrulamasını ve bağımlı işten önce toplu işlem hata kayıtlarını incelemeyi kapsar. <a class="workflow-map-full" href="/screenshots/cli-parse-json-output-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-parse-json-output-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-parse-json-output-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

- Ad veya kimlik içerebilecek çıktılar için kısıtlı izinli geçici dosyalar kullanın.
- Komut zincirinde `set -o pipefail` kullanın veya zincir kurmayın. Ayrıştırıcı CLI durumunu gizleyemesin.
- Komutun belgelenen yanıtı için kesin bir `jq -e` doğrulaması seçin.

## Adımlar

1. Ayrı stdout ve stderr dosyaları oluşturun. Ardından komutu `--json` ile çalıştırın. Örneğin `dosya whoami --json >result.json 2>result.err`.
2. `status=$?` değerini hemen yakalayıp sınıflandırın. `jq` durumuyla değiştirmeyin. stderr akışını bu özgün sayısal sonuçla birlikte saklayın.
3. stdout boş değilse çıkış kodu sıfır olmasa bile `jq -e . result.json` çalıştırın. Geçerli komut çıktısını koruyun. Ayrıştırma sonuçlanmazsa dosya.dev durumunu kaybetmeden bunu ayrı bildirin.
4. `whoami` içinden gerekli kullanıcı kimliği veya `ls` içinden beklenen öğe kümesi gibi komuta özgü seçici uygulayın. Ortak yanıt zarfı yoktur.
5. `mv`, `rm`, özyinelemeli yükleme veya indirme, çöpe taşıma ya da yıldızlama toplu işlemlerinde komutun `failures` kayıtlarını ve başarı sayılarını inceleyin. Kısmi işlem normalde geçerli JSON üretir ve 1 koduyla çıkar. `dosya sync run --json` her senkronizasyon çifti için bir nesne yazdırır. Nesnenin `status` değeri `ok`, `partial` veya `failed` olur. `files` listesi planlanan her işlemi, `path` değerini ve sunucunun gerekçesiyle birlikte `done` ya da `failed` sonucunu verir. Kısmi çalışma 6 koduyla çıkar.
6. Bağımlı işi yalnız dosya.dev durumu 0 olduğunda ve komuta özgü beklenen son durum doğrulandığında başlatın. Kurtarma için hassas bilgilerden arındırılmış kısmi sonuç kaydını saklayın. Sonra hassas geçici dosyaları kaldırın.

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="Betikte dosya.dev CLI JSON ayrıştırma için kurulum ve komut başvurularını içeren CLI genel görünümü." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>CLI genel görünümü, “Betikte dosya.dev CLI JSON çıktısını ayrıştırın” için gereken kurulum ve komut başvurularını sunar. <a href="/screenshots/developer-cli-overview-2026-10-13.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Sarmalayıcı CLI hata sınıfını korur. Sıfırdan farklı kodla biten geçerli çıktıdan yararlı sonuç kayıtları çıkarır. Bağımlı işi yalnız hem çıkış 0 olduğunda hem komuta özgü beklenen son durum doğrulandığında başlatır.

## Sorun giderme

**JSON dosyası boş.** stderr akışını ve saklanan işlem durumunu okuyun. Bildirilen hatanın `jq` hatasına dönüşmesine izin vermeyin.

**Toplu işlem geçerli JSON ile 1 veya 6 koduyla çıkıyor.** Başarı sayılarını ve hata kayıtlarını koruyun. Tamamlanamayan her öğeyi düzeltin veya bildirin. Genel görevi başarısız durumda tutun. Senkronizasyon çalışmasında `jq -r '.[].files[] | select(.status=="failed") | .path'` yeniden denenecek dosyaları listeler.

**Uyarılar ayrıştırmayı bozuyor.** Bunlar stderr üzerinde olmalıdır. Akışları birleştirmeyin. Sarmalayıcının güncel CLI dosyasını çağırdığını doğrulayın.

## İlgili kılavuzlar

- [dosya.dev CLI kimliğini doğrulayın](/developers/cli-authenticate)
- [CLI JSON çıktısını kullanın](/developers/cli-json-output)
- [dosya.dev CLI ile klasör yedekleyin](/developers/cli-backup-folder)