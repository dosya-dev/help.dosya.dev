---
{
  "articleId": "hc-cli-review-config",
  "locale": "tr",
  "revision": 1,
  "title": "dosya.dev CLI ayarlarını inceleyin",
  "summary": "Etkin ayar dosyasını bulun. Anahtarı açığa çıkarmadan API adresi ve çalışma alanını inceleyin. Komuttan önce ortam veya bayrakların önceliğini belirleyin.",
  "category": "developers",
  "articleSlug": "cli-review-config",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde kaynak incelemesi yapıldı. apps/cli/src/commands/config-cmd.ts; apps/cli/src/config.ts; apps/cli/src/resolver.ts; apps/cli/src/commands/auth.ts; apps/cli/tests/integration/config.test.ts; apps/cli/tests/unit/resolver.test.ts; ve apps/cli/README.md üzerinden desteklenen ayar anahtarları, gizleme, dosya konumu, API adresi ve çalışma alanı önceliği, senkronizasyon ayarları ve izin uyarıları doğrulandı. Yalnız yerel kaynak kanıtları kullanıldı. Üretim isteği gönderilmedi.",
  "related": [
    "hc-cli-auth",
    "hc-cli-workspace",
    "hc-cli-transfer"
  ],
  "keywords": [
    "dosya config get komutu",
    "dosya.dev CLI ayar dosyası yolu",
    "DOSYA_API_BASE ortam değişkeni",
    "default_workspace ayarı",
    "CLI ayarları"
  ],
  "sourceRevision": 5,
  "sourceHash": "4cf3268caebe4ba8bd0b66d73055b3d5f6bb75f00ab0bd6d7a64523605b57fb3"
}
---
Beklenmedik hesap, çalışma alanı veya sunucuyu araştırmadan CLI ayarlarını inceleyin. Güvenli komutlar kayıtlı API anahtarını gizler. Sonraki işlemleri etkileyen API temel adresi, varsayılan çalışma alanı ve senkronizasyon seçeneklerini gösterir.

## Adımlar

```bash
dosya config path
dosya config get
dosya config get --json
```

`XDG_CONFIG_HOME` konumu `$XDG_CONFIG_HOME/dosya/config.json` olarak değiştirmedikçe `config path`, `~/.dosya/config.json` yazdırır. `config get` şu desteklenen değerleri gösterir:

- `api_base`: REST isteklerinin sunucusu.
- `default_workspace`: açık bağlam verilmeyen komutların kullandığı çalışma alanı.
- `sync_delta`: `true`, uygun senkronizasyon değişikliklerinde isteğe bağlı blok düzeyinde fark yüklemeyi açar.
- `sync_parallel`: eşzamanlı senkronizasyon aktarımları. Varsayılan 8, en fazla 16 olur.

Bağımsız değişkensiz ve JSON biçimleri belirteci asla yazdırmaz. Kayıtlı anahtar varsa `api_key: "<redacted>"` döndürür. Tanınmayan ad `Unknown config key: NAME. Available keys: api_base, default_workspace, sync_delta, sync_parallel` hatası verir.

<figure class="help-screenshot"><a href="/screenshots/cli-review-config-help-workflow-2026-10-14.webp"><img src="/screenshots/cli-review-config-help-workflow-2026-10-14.webp" alt="Ayar yolu, gizlenmiş değerler, ortam öncelikleri ve zararsız kimlik kontrolü içeren dosya.dev CLI ayar incelemesi." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Desteklenen değerleri CLI komutlarıyla inceleyin. Gerçek bağlamı sınamadan ortam ve komut satırı önceliklerini hesaba katın. <a href="/screenshots/cli-review-config-help-workflow-2026-10-14.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Gerçek adresi ve erişim bilgisini belirleyin

Varsayılan API temel adresi `https://api.dosya.dev` olur. Gerçek adresin öncelik sırası:

1. İşlem ortamındaki `DOSYA_API_BASE`.
2. Kayıtlı `api_base` değeri.
3. Yerleşik üretim varsayılanı.

Erişim bilgisi önceliği farklıdır:

1. Komuttaki `--key` veya `-k`.
2. Ortamdaki `DOSYA_API_KEY`.
3. Ayar dosyasındaki `api_key`.

Değerleri yazdırmadan kabuğun kayıtlı ayarların önüne geçip geçmediğini kontrol edin:

```bash
if test -n "${DOSYA_API_KEY+x}"; then echo 'DOSYA_API_KEY is set'; else echo 'DOSYA_API_KEY is not set'; fi
if test -n "${DOSYA_API_BASE+x}"; then printf 'DOSYA_API_BASE=%s\n' "$DOSYA_API_BASE"; else echo 'DOSYA_API_BASE is not set'; fi
dosya whoami
```

`dosya whoami` gerçek erişim bilgisi testidir. Öncelikli anahtar ve adresin ulaştığı hesap kimliğini yazdırır. Kayıtlı oturum açmanın başarılı olması, farklı ev dizini veya `XDG_CONFIG_HOME` kullanan sonraki kabuğun bu dosyayı okuyacağını kanıtlamaz.

## Çalışma alanının nasıl seçildiğini inceleyin

```bash
dosya config get default_workspace
dosya ls
```

Normal yol başvurularında `ws_ID:path`, `--workspace` değerinden önceliklidir. O da `default_workspace` değerinden önceliklidir. Varsayılan yalnız sonraki CLI komutlarını etkiler. Tarayıcıdaki etkin alanı değiştirmez. Liste tanıdık değilse `dosya ls --json` içindeki `workspace_id` değerini `dosya workspace list` yanıtındaki kimlikle karşılaştırın.

## Yalnız desteklenen değerleri değiştirin

```bash
dosya config set default_workspace ws_REPLACE_ME
dosya config set api_base https://api.dosya.dev
dosya config set sync_delta true
dosya config set sync_parallel 12
```

`config set` mevcut ayar dosyası gerektirir. Yoksa `Not authenticated. Run: dosya auth login` döndürür. Değerler metin olarak yazılır. Bağlam değişince `config get KEY` ve zararsız komut çalıştırın. Makine varsayılanı değişse de hedef sabit kalacaksa dağıtım betiklerinde açık `--workspace` kullanın.

`config set` üzerinden `api_key` elle düzenlemeyin. Bilerek izinli anahtarların dışında tutulur. Kayıtlı doğrulama için `dosya auth login`, sağlanan gizli değer için `DOSYA_API_KEY` kullanın.

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="Yerel ayarlar incelendikten sonra üretim kurulumu ve komut belgelerini doğrulamak için dosya.dev CLI genel bakışı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Yerel ayarlar eski adres veya komut kullanıyor görünüyorsa kurulu CLI davranışını güncel CLI genel bakışıyla karşılaştırın. <a href="/screenshots/developer-cli-overview-2026-10-13.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Ayar dosyasını koruyun

Dosya, kayıtlı API anahtarını düz metin olarak içerir. Unix benzeri sistemde oturum açma, `0700` klasöründe `0600` izinli dosya oluşturur. Yedek, kopya veya arşiv izni gevşetirse CLI yol ve önerilen `chmod 600` düzeltmesiyle uyarır. Windows bu izin kontrolünü kullanmaz.

Ham dosyayı destek isteğine eklemeyin. `dosya config get --json`, `dosya whoami --json`, anahtarı çıkarılmış komut satırı, çıkış kodu ve hassas bilgileri temizlenmiş hata çıktısını kullanın. Hata ayıklama günlükleri `DOSYA_API_KEY` veya doğrudan `--key` değeri içermesin.

## Uyuşmazlıkları çözün

**`config get` ayar dosyası yok diyor.** Mevcut ev dizinini ve `XDG_CONFIG_HOME` kontrol edin. Bu ortam için `dosya auth login` çalıştırın.

**Görünen `api_base` üretim ama istek başka sunucuya gidiyor.** Dosyadan öncelikli `DOSYA_API_BASE` kontrol edin.

**`whoami` başka hesap gösteriyor.** Komut satırı anahtarını kaldırın veya işlemin aldığı `DOSYA_API_KEY` değerini kontrol edin.

**Doğru hesap yanlış çalışma alanını listeliyor.** Kayıtlı varsayılanı değiştirmeden `ws_ID:` yol ön eki ve `--workspace` inceleyin.

**`api_base` değişince kimlik doğrulama bozuluyor.** API anahtarı onu veren hizmete aittir. Güvenilir dosya.dev ortamı açıkça başka adres vermediyse `https://api.dosya.dev` geri yükleyin.

## Beklenen sonuç

Ayar yolu bilinir. Anahtar gizli kalır. `dosya whoami` ve salt okunur listeleme gerçek adresi, hesabı ve çalışma alanını doğrular. Üretim komutlarından önce ortam/komut satırı öncelikleri bilinçli seçilmiş veya kaldırılmıştır.

## İlgili rehberler

- [Belirteci açığa çıkarmadan kimlik doğrulama](/developers/cli-authenticate)
- [Çalışma alanı seçip doğrulama](/developers/cli-workspace)
- [CLI ile yükleme ve indirme](/developers/cli-transfer)
