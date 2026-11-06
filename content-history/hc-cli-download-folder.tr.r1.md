---
{
  "articleId": "hc-cli-download-folder",
  "locale": "tr",
  "revision": 1,
  "title": "dosya.dev CLI ile klasör indirin",
  "summary": "Uzak klasörü çözümleyip ağacını boş yerel klasöre indirin. Kısmi hataları inceleyin. Oluşan ad ve boyutları güvenle karşılaştırın.",
  "category": "developers",
  "articleSlug": "cli-download-folder",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde kaynak incelemesi yapıldı. apps/cli/src/commands/download.ts; apps/cli/src/resolver.ts; apps/cli/src/sync/remote.ts; apps/cli/src/sync/safe-path.ts; apps/api/src/pages/api/sync/download-manifest.ts; apps/cli/tests/unit/sync-safe-path.test.ts; apps/cli/tests/unit/sync-safe-path-symlink.test.ts; ve apps/cli/README.md üzerinden özyinelemeli komut sözdizimi, klasör çözümleme, anlık görüntüler, göreli yol sınırı, 500 dosyalık indirme listesi grupları, geçici dosyalar, çıktı ve hata davranışı doğrulandı. Yalnız yerel kaynak kanıtları kullanıldı. Üretim isteği gönderilmedi.",
  "related": [
    "hc-cli-transfer",
    "hc-cli-workspace",
    "hc-download-folder-archive"
  ],
  "keywords": [
    "dosya.dev CLI klasör indirme",
    "özyinelemeli klasör indirme",
    "bulut klasörü indirme",
    "dosya download recursive komutu",
    "klasör yedeği CLI"
  ],
  "sourceRevision": 5,
  "sourceHash": "fe8b286b28ee2d5bb64851a711bbeb568ac92b3379a18b04b4952181669b0c0e"
}
---
Bir dosya.dev klasörü altındaki tüm görünür dosyaları göreli ağacı koruyarak yerele kopyalamak için `dosya download --recursive` kullanın. Boş hedefle başlayın. Özyinelemeli mod her dosya yoluna ayrı üstüne yazma onayı istemeden yazar.

## Kaynağı ve hedefi hazırlayın

Anahtar çalışma alanını okuyabilmelidir. Rol dosya erişimi ve indirme izni vermelidir. Klasör sınırı, gizli içerik ve kilitler anlık görüntünün döndürdüklerini daraltabilir.

Önce üst klasörü listeleyin. Kimliği kopyalayın veya tam yolu doğrulayın:

```bash
DOSYA_WORKSPACE_ID='ws_REPLACE_ME'
dosya ls --workspace "$DOSYA_WORKSPACE_ID"
```

Yeni yerel hedef oluşturup boş olduğunu doğrulayın:

```bash
DEST='./dosya-folder-check'
mkdir -p "$DEST"
find "$DEST" -mindepth 1 -print -quit
```

Son komut bir şey yazdırırsa başka klasör seçin. Özyinelemeli indirme tek dosyanın etkileşimli üstüne yazma istemini, `--force` denetimini, bölümlü sürdürme kayıt dosyasını veya ETag bütünlük doğrulamasını uygulamaz.

<figure class="help-screenshot"><a href="/screenshots/cli-download-folder-help-workflow-2026-10-14.webp"><img src="/screenshots/cli-download-folder-help-workflow-2026-10-14.webp" alt="Doğrulanmış uzak yoldan boş hedefe özyinelemeli dosya.dev CLI indirmesi, ardından ağaç ve boyut karşılaştırması." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Önce uzak klasörü çözümleyin. Yerel hedef boş olsun. Komut çıkınca tamamlanan ağacı kaynakla karşılaştırın. <a href="/screenshots/cli-download-folder-help-workflow-2026-10-14.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

Çalışma alanına göre yol kullanın:

```bash
dosya download --recursive reports/2026 \
  --workspace "$DOSYA_WORKSPACE_ID" \
  --output "$DEST"
```

Klasör kimliği kullanabilir veya çalışma alanını yola ekleyebilirsiniz:

```bash
dosya download -r fld_REPLACE_ME -w "$DOSYA_WORKSPACE_ID" -o "$DEST"
dosya download -r "${DOSYA_WORKSPACE_ID}:reports/2026" -o "$DEST"
```

`ws_ID:path`, `--workspace` değerinden önceliklidir. `--workspace` kayıtlı varsayılandan önceliklidir. Çözülemeyen yol `No such folder: …` veya `No such file or folder: …` bildirir. Özyinelemeli moda dosya vermek çalışmaz. Çözümleyici açıkça klasör bekler.

Komut tek uzak anlık görüntü alır. Seçilen klasörün altında yollar kurar. Geçici indirme URL adreslerini en fazla **500 dosya kimliği** gruplarıyla ister. Nesne önce `.dosya-partial` yoluna yazılır. Yalnız yanıt bitince adı değiştirilir. Hedef dışına çıkan, üst dizine geçiş veya güvensiz sembolik bağlantı içeren sunucu yolları reddedilir.

Boş uzak klasör `No files to download.` yazdırıp başarıyla çıkar. Klasörler indirilen dosya yollarıyla temsil edilir. Boş alt klasör yerel klasör oluşturmayabilir.

## Tamamlama sonucunu okuyun

Etkileşimli çıktı `Downloaded N file(s) to DEST/` ile biter. Tek dosya çalışmazsa `Failed: relative/path: HTTP STATUS` gibi satır yazar. Kalanlara devam eder. Bitmişleri özetleyip sıfır olmayan kodla çıkar.

Otomasyonda yapılandırılmış çıktı isteyin:

```bash
dosya download --recursive reports/2026 \
  --workspace "$DOSYA_WORKSPACE_ID" \
  --output "$DEST" \
  --json > recursive-download-result.json
python3 -m json.tool recursive-download-result.json
```

JSON `ok`, `downloaded` ve `failures` içerir. `ok: false` veya herhangi bir hata öğesini eksik yerel kopya sayın. Bitmiş dosyalar hedefte kalır. Yeni boş klasöre tekrar indirmeye veya kısmi ağaçtaki eksikleri ve farkları bilinçli olarak gidermeye karar verin. İkinci çalıştırmayı bölünmez değiştirme varsaymayın.

## Uzak ve yerel içeriği karşılaştırın

Yerel ağacı ve boyutları değiştirmeden kaydedin:

```bash
find "$DEST" -type f -print0 \
  | sort -z \
  | xargs -0 -n1 sh -c 'wc -c < "$1" | tr -d "\n"; printf "  %s\n" "$1"' sh
```

Sayı, göreli adlar ve bayt boyutlarını dosya.dev klasörüyle karşılaştırın. Güçlü yedek doğrulamasında önemli dosyaları `dosya download FILE -o NEW_PATH` ile tek tek indirin. CLI desteklenen ETag kontrolünü yapar. Ya da güvendiğiniz uygulama sağlama toplamını hesaplayıp karşılaştırın. Özyinelemeli mod HTTP tamamlanmasını ve hataları doğrular. Her dosyanın özetini hesaplamaz.

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="Terminal kullanıcıları için özyinelemeli klasör indirme komutunu belgeleyen dosya.dev CLI genel bakışı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Kurulu sürümde özyineleme bayrakları yoksa güncel CLI derlemesi ve `dosya download --help` kullanın. <a href="/screenshots/developer-cli-overview-2026-10-13.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Yaygın hatalardan kurtulun

**`Folder required.`** Uzak klasörü `--recursive` sonrasına koyun. Örnek: `dosya download -r reports -o ./backup`.

**`No workspace for "…".`** Yola `ws_ID:` ekleyin, `--workspace` verin veya varsayılan çalışma alanı ayarlayın.

**Bazı yollar yok ama HTTP hatası görünmüyor.** Anahtar/üye klasör sınırını, gizli içeriği ve mevcut rolün indirme erişimini kontrol edin.

**Yerel dosya zaten vardı.** Mod hazırlanmış hedef içindir. Her yolda onay istemez. Üstüne yazıldıysa eski yerel kopyayı yedeğinden geri yükleyin. Sonra boş klasöre tekrarlayın.

**İş yarıda durdu.** Hata dizisini veya stderr çıktısını inceleyip tanılama için saklayın. Temiz doğrulama için yeni hedef kullanın. Tek dosya `.dosya-download` sürdürmesi klasör özyinelemesinde yoktur.

## Beklenen sonuç

Komut sıfır hatayla başarılı çıkar. Hedef seçilen uzak alt ağaçla aynı görünür dosya yollarını ve bayt boyutlarını içerir. Önceden var olan yerel klasör bu kontrollü indirmeye kadar boş kalmıştır.

## İlgili rehberler

- [Tek dosya yükleme ve indirme](/developers/cli-transfer)
- [CLI çalışma alanını doğrulama](/developers/cli-workspace)
- [Web uygulamasından klasör indirme](/uploading/download-folder-archive)
