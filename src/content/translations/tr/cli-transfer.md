---
{
  "articleId": "hc-cli-transfer",
  "locale": "tr",
  "revision": 3,
  "title": "dosya.dev CLI ile dosya yükleyip indirin",
  "summary": "Çalışma alanını ve yolları açıkça belirterek deneme dosyası aktarın. Aktarımı sürdürme, eşzamanlılık ve üzerine yazma davranışını öğrenin. İndirilen baytları güvenle doğrulayın.",
  "category": "developers",
  "articleSlug": "cli-transfer",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde kaynak incelemesi yapıldı. apps/cli/src/commands/upload.ts; apps/cli/src/batch-upload.ts; apps/cli/src/multipart.ts; apps/cli/src/commands/download.ts; apps/cli/src/resolver.ts; apps/cli/tests/integration/upload.test.ts; apps/cli/tests/integration/download.test.ts; apps/cli/tests/unit/multipart.test.ts; ve apps/cli/README.md üzerinden komut bayrakları, yol çözümleme, yükleme taraması, yeniden deneme ve çok parçalı eşikler, sürdürme kayıt dosyası, indirme bölümleri, URL yenileme, üstüne yazma istemleri, ETag doğrulaması, JSON çıktısı ve çıkış davranışı doğrulandı. Yalnız yerel kaynak kanıtları kullanıldı. Üretim isteği gönderilmedi. Birim düzeltmesi 2026-10-22 tarihinde apps/api/src/pages/api/upload/init.ts ve apps/api/src/lib/upload/body-pipeline.ts üzerinden incelendi. Çok parçalı eşik 50 × 1024 × 1024 bayt olduğundan anlatım MiB kullanıyor. Üretim isteği gönderilmedi.",
  "related": [
    "hc-cli-workspace",
    "hc-cli-download-folder",
    "hc-upload-files"
  ],
  "keywords": [
    "dosya.dev CLI yükleme",
    "dosya.dev CLI indirme",
    "devam edilebilir dosya yükleme",
    "komut satırı dosya aktarımı",
    "dosya yükleme"
  ],
  "sourceRevision": 7,
  "sourceHash": "8ee67f68bcd13283faa88e7e2da8dab1d8e2aaa33c7edfc0bcb6ae9f684ff8cf"
}
---
Gizli olmayan tek dosya, açıkça belirtilmiş çalışma alanı ve ayrı yerel kaynak/indirme yollarıyla başlayın. Başarılı yükleme dosya.dev üzerinde içerik oluşturur. `--force` ile indirme yerel dosyanın üstüne yazabilir. Otomasyona almadan gidiş dönüşü doğrulayın.

## Adımlar

Çalışma alanı ve isterseniz hedef klasör kimliği seçin:

```bash
DOSYA_WORKSPACE_ID='ws_REPLACE_ME'
DOSYA_FOLDER_ID='fld_REPLACE_ME'

printf 'Dosya CLI transfer check\n' > cli-transfer-check.txt
dosya upload ./cli-transfer-check.txt \
  --workspace "$DOSYA_WORKSPACE_ID" \
  --folder "$DOSYA_FOLDER_ID"
```

Çalışma alanı köküne yüklemek için `--folder` göndermeyin. `--workspace` veya kayıtlı varsayılan yoksa komut `Workspace ID required. Use -w <id> or set default: dosya workspace use <id>` ile durur. Yerel yol eksikse `File not found: …` döner. `--recursive` olmayan klasör beklenmedik biçimde düzleştirilmez, reddedilir.

Uç nokta erişilebiliyorsa CLI aktarımdan önce güncel yükleme kurallarını okur. Engelli uzantı ve sınırı aşan dosya sunucu kuralıyla yerelde reddedilir. Toplam kalan depolamayı aşarsa uyarı verilir. Kotada son karar sunucudadır. Hem rol hem anahtar yükleme izni vermelidir.

**50 MiB** üzeri çok parçalı yüklenir. Parçalar yeniden denenir. `<filename>.dosya-upload` sürdürme kayıt dosyası oturumu saklar. Kesilince aynı komutu çalıştırın. Kayıt yalnız boyut ve değiştirme zamanı eşleşirse kullanılır. Başarıdan sonra kaldırılır. Küçük dosyalar tek akış isteği kullanır. Geçici hatalarda 1, 3 ve 8 saniye bekleyip dener.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-transfer-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cli-transfer-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cli-transfer-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-transfer-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-transfer-workflow-map-2026-10-14.webp" alt="Açıkça belirtilmiş çalışma alanı, yükleme sonucu, ayrı indirme yolu ve boyut veya bütünlük karşılaştırmasıyla dosya.dev CLI gidiş dönüşü." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Asıl dosyayı koruyun. Bir kez yükleyip yeni ada indirin. Komutun kapsamını genişletmeden sonucu karşılaştırın. <a class="workflow-map-full" href="/screenshots/cli-transfer-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cli-transfer-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cli-transfer-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Yüklenen dosya kimliğini alın

Betiklerde ilerleme metnini ayrıştırmak yerine JSON kullanın:

```bash
dosya upload ./cli-transfer-check.txt \
  --workspace "$DOSYA_WORKSPACE_ID" \
  --folder "$DOSYA_FOLDER_ID" \
  --json > upload-result.json

DOSYA_FILE_ID=$(python3 -c 'import json; print(json.load(open("upload-result.json"))["file"]["id"])')
printf '%s\n' "$DOSYA_FILE_ID"
```

Tek dosya yanıtı `file.id` ve `file.name` içerir. `upload-result.json` yalnız üstverisi gerekiyorsa saklansın. API anahtarı içermez. Bilinçli değiştirmeyi yeni sürüm olarak yüklemek için mevcut kimlik veya yolla `--version-of` kullanın:

```bash
dosya upload ./report-v2.pdf --workspace "$DOSYA_WORKSPACE_ID" --version-of reports/report.pdf
```

Sürüm yükleme kayıtlı dosyanın mevcut sürümünü değiştirir. Yenisi dosya.dev üzerinde görünene kadar yerel kaynağı tutun. Ayrı dosya oluştururken `--version-of` kullanmayın.

## Yeni yerel yola indirin

Dosyayı dönen kimlikle veya çalışma alanına göre yolla belirtin:

```bash
mkdir -p ./dosya-transfer-check
dosya download "$DOSYA_FILE_ID" --output ./dosya-transfer-check/received.txt
cmp ./cli-transfer-check.txt ./dosya-transfer-check/received.txt
```

`--output` klasörse sunucu dosya adı onun içinde kullanılır. Çıktı bayrağı yoksa mevcut klasör kullanılır. Etkileşimli terminalde hedef varsa üstüne yazma onayı istenir. JSON veya etkileşimsiz çalışma `already exists. Use --force to overwrite.` ile durur. `--force` tekrar onay sormadan o yerel yolun üstüne yazar.

Küçük indirme tek bağlantı kullanır. Büyük nesnede varsayılan en fazla **8 paralel bağlantıdır**. `--connections` 1–16 kabul eder. Kesilen bölümlü indirme, `<output>.dosya-download` dosyasını saklar. Bitmiş aralıklardan sürdürmek için aynı dosya ve yolla aynı komutu çalıştırın. Süresi dolmuş URL en fazla üç kez yenilenir.

Aktarımdan sonra CLI, kayıtlı içeriği tanınan kaynak ETag değeriyle kontrol eder. Normal MD5 veya dosya.dev çok parçalı birleşik biçimi olabilir. Tanınmayan ETag tahmin edilmez, atlanır. `--no-verify` bütünlük kontrolünü kapatır. Yalnız tanılanmış uyumluluk sorununda kullanın. Boyut tek başına her bozulmayı yakalamaz.

<figure class="help-screenshot"><a href="/screenshots/zapier-setup-2026-10-10.webp"><img src="/screenshots/zapier-setup-2026-10-10.webp" alt="dosya.dev CLI terminal komutları ve API anahtarından ayrı olan dosya.dev Zapier kurulum sayfası." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>CLI kendi REST izinli API anahtarını kullanır. Zapier davet ve kurulum denetimleri terminal aktarımını ayarlamaz. <a href="/screenshots/zapier-setup-2026-10-10.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Klasörleri ve birden fazla dosyayı aktarın

Klasörü `--recursive` ile yükleyin. dosya.dev varsayılan olarak yerel klasör adıyla üst klasör oluşturur. Yalnız içeriği hedefe koymak için `--contents` ekleyin:

```bash
dosya upload ./project --recursive --workspace "$DOSYA_WORKSPACE_ID" --parallel 3
dosya upload ./project --recursive --contents --workspace "$DOSYA_WORKSPACE_ID"
```

Yükleme eşzamanlılığı varsayılan 3, en fazla 16 olur. Çalışma alanı sınırı daha küçükse daha da düşürülür. Uzak klasörü indirmek için özel özyinelemeli akışı kullanın. Seçili birkaç dosyayı tek arşive almak için `dosya download --zip FILE... -o bundle.zip` kullanın.

## Beklenen sonuç

Yükleme hedef çalışma alanı ve klasörde somut dosya kimliği bildirir. O kimliğe sahip dosya yeni yerel yola üstüne yazma belirsizliği olmadan indirilir. `cmp` veya CLI bütünlük kontrolü alınan baytların kaynakla eşleştiğini doğrular.

## İlgili rehberler

- [Doğru CLI çalışma alanını seçme](/developers/cli-workspace)
- [Tüm klasör ağacını indirme](/developers/cli-download-folder)
- [Web uygulamasında dosya yükleme](/uploading/files-and-folders)
