---
{
  "articleId": "hc-cli-auth",
  "locale": "tr",
  "revision": 1,
  "title": "dosya.dev CLI ile güvenle kimlik doğrulayın",
  "summary": "Etkileşimli, standart girdiden veya DOSYA_API_KEY ile oturum açın. Hesabı doğrulayın. Erişim bilgisi önceliğini öğrenin. Kayıtlı erişimi güvenle geçersiz kılın.",
  "category": "developers",
  "articleSlug": "cli-authenticate",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde kaynak incelemesi yapıldı. apps/cli/src/commands/auth.ts; apps/cli/src/commands/whoami.ts; apps/cli/src/config.ts; apps/cli/src/output.ts; apps/cli/tests/integration/auth.test.ts; apps/cli/tests/integration/whoami.test.ts; ve apps/cli/README.md üzerinden oturum açma biçimleri, anahtar doğrulama, erişim bilgisi önceliği, ayar saklama, dosya izinleri, hesap çıktısı, çıkış ve sunucuda geçersiz kılma doğrulandı. Yalnız yerel kaynak kanıtları kullanıldı. Üretim isteği gönderilmedi. Düzeltme 2026-10-22 tarihinde apps/cli/src/commands/auth.ts, apps/api/src/pages/api/me/api-keys/current.ts, apps/api/src/lib/api-key-auth.ts, apps/api/src/lib/kv-cache.ts ve apps/api/src/lib/kv-defer.ts üzerinden incelendi. Kendi anahtarını geçersiz kılmanın anahtarı sildiği ve ertelenmiş önbellek temizliği istediği doğrulandı. Hazır önbellekteki doğrulama küresel erişimi hemen kesmez. Üretim isteği gönderilmedi.",
  "related": [
    "hc-cli-install",
    "hc-cli-workspace",
    "hc-api-key-scopes"
  ],
  "keywords": [
    "dosya.dev CLI oturum açma",
    "DOSYA_API_KEY ortam değişkeni",
    "CLI kimlik doğrulama",
    "dosya auth login komutu",
    "CLI API anahtarını geçersiz kılma"
  ],
  "sourceRevision": 7,
  "sourceHash": "c38c6f8211f6421631148a1998b7fe5180342e02e51a0a848042c8857c6d5b53"
}
---
dosya.dev CLI, `dos_` API anahtarıyla kimlik doğrular. Kişisel terminalde gizli etkileşimli istemi kullanın. Kurulum betiğinde anahtarı standart girdiye yönlendirin. Otomasyon ortamına `DOSYA_API_KEY` sağlayın. Yeniden kullanılabilir gizli anahtarı doğrudan `--key` sonrasına yazmayın. Kabuk geçmişi ve işlem listesi açığa çıkarabilir.

## Bu CLI kurulumu için anahtar oluşturun

[Profil → API anahtarları](https://app.dosya.dev/profile/api) açıp **Yeni API anahtarı** seçin. Bu makineyi veya otomasyon işini belirten ad verin. Hedef komutlara yeten en dar izni seçin:

- **Salt okunur** listeler ve indirir. Yükleyemez, taşıyamaz veya silemez.
- **Yalnızca yükleme** dosya ekleyebilir. Saklanan dosyaları listeleyemez veya indiremez.
- **Tam erişim**, çalışma alanı rol izinleri dahilinde içerik okuyan ve değiştiren komutları destekler.

CLI REST uç noktalarını çağırdığından **Protokoller** altında **REST API** ekleyin. İşe uygunsa çalışma alanı bağı, IP aralıkları, etkin saatler, kullanım sınırları veya geçerlilik süresi ekleyin. Bir kez gösterilen tam belirteci kaydedin. Anahtar tablosunda sonra yalnız ön ek görünür.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-authenticate-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cli-authenticate-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cli-authenticate-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-authenticate-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-authenticate-workflow-map-2026-10-14.webp" alt="Gizli istem, standart girdi veya gizli ortam değişkeni ardından kimlik kontrolü sunan dosya.dev CLI doğrulama seçenekleri." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ortama uygun erişim bilgisi kaynağını seçin. `dosya whoami` ile doğrulayın. Adlandırılmış API anahtarı kaydından gerektiğinde geçersiz kılabilin. <a class="workflow-map-full" href="/screenshots/cli-authenticate-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cli-authenticate-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cli-authenticate-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

Etkileşimli komutu çalıştırın. Gizli istem görününce anahtarı yapıştırın:

```bash
dosya auth login
dosya whoami
```

Başarılı oturum açma `Authenticated as NAME (EMAIL)` yazdırır. `dosya whoami` hesap adı, e-posta, kişi kimliği ve çalışma alanı sayısını yazdırır. `dosya whoami --json` betik için hesap nesnesi üretir.

CLI, belirteci ve API temel adresini `~/.dosya/config.json` içine kaydeder. `XDG_CONFIG_HOME` ayarlıysa `$XDG_CONFIG_HOME/dosya/config.json` kullanılır. Unix benzeri sistemde klasör `0700`, dosya `0600` izniyle oluşturulur. Anahtar bu korunan dosyada düz metindir. Geri yüklenen izinler grubun veya diğer kullanıcıların okumasına izin veriyorsa CLI düzeltici `chmod 600` komutuyla uyarır.

## argv içinde açığa çıkarmadan kurulum betiğini doğrulayın

Anahtarı standart girdiden yönlendirin:

```bash
printf '%s\n' "$MY_KEY" | dosya auth login --key -
dosya whoami --json
```

Boş yönlendirme `No API key on stdin.` hatası verir. Etkileşimsiz çalışmada `--key -` veya `DOSYA_API_KEY` yoksa `Cannot prompt for API key in non-interactive mode.` hatası verir. `dos_` ile başlamayan değer ağ isteğinden önce reddedilir.

CI veya kısa ömürlü konteynerde anahtarı gizli ortam değişkeni olarak sağlayın. Diske yazmayın:

```bash
export DOSYA_API_KEY="$MY_KEY"
dosya whoami --json
```

Erişim bilgisinde önce `--key`, sonra `DOSYA_API_KEY`, sonra kayıtlı ayarlar kullanılır. API adresinde önce `DOSYA_API_BASE`, sonra ayar dosyası, sonra `https://api.dosya.dev` gelir. Beklenmedik hesap veya ortamı araştırmadan hangi kaynağın öncelikli olduğunu bilin.

<figure class="help-screenshot"><a href="/screenshots/api-key-listed-2026-10-10.webp"><img src="/screenshots/api-key-listed-2026-10-10.webp" alt="Her CLI kurulumu için tanınıp geçersiz kılınabilen ayrı adlı erişim bilgileri içeren dosya.dev Profil API anahtarı listesi." width="1160" height="750" loading="lazy" decoding="async" /></a><figcaption>Her CLI erişim bilgisini makinesi veya işiyle adlandırın. Böylece ilgisiz entegrasyonlar değişmeden doğru anahtar geçersiz kılınabilir. <a href="/screenshots/api-key-listed-2026-10-10.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Yaygın kimlik doğrulama sorunlarını çözün

| CLI çıktısı | Yapılacak işlem |
| --- | --- |
| `Authentication failed: invalid API key.` | Bir kez gösterilen tam belirteci kopyalayın. İlk değer yoksa yenisini oluşturun. |
| `Not authenticated. Run: dosya auth login` | `DOSYA_API_KEY` sağlayın veya kaydedilen oturum açmayı tamamlayın. |
| `Authentication failed. Run 'dosya auth login' to re-authenticate.` | Sunucu 401 döndürdü. Süreyi veya geçersiz kılınmayı kontrol edip erişim bilgisini değiştirin. |
| `Permission denied. You don't have access to this resource (403).` | Anahtar etkin. İşlem kapsam, protokol, kaynak koşulları, çalışma alanı bağı veya mevcut rol yüzünden reddedildi. |
| Yerelde çalışan anahtar CI ortamında çalışmıyor | Sağlanan anahtar, `DOSYA_API_BASE`, izin verilen kaynak IP listesi, etkin saat dilimi ve çalışma alanı üyeliğini karşılaştırın. |

Çıkış kodu **3** kimlik doğrulama hatası, **5** etkin erişim bilgisine izin verilmemesi, **4** ağ hatası, **2** yanlış CLI kullanımıdır. Otomasyon çıkış 5 için tekrar tekrar oturum açmamalıdır.

## Çıkış yapma veya anahtarı geçersiz kılma

`dosya auth logout` yalnız yerel ayar dosyasını kaldırır. API anahtarı süresi dolana veya geçersiz kılınana kadar başka yerde çalışır:

```bash
dosya auth logout
```

Kayıtlı anahtarı sunucuda silip sonra yerel dosyayı temizlemek için çalıştırın:

```bash
dosya auth logout --revoke
```

Sunucuda geçersiz kılma geri alınamaz. Anahtarı siler, önbellek temizliği ister. Önbellek temizlenene veya süresi dolana kadar kayıtlı doğrulama kabul edilebilir. Eski istemcileri durdurun. Erişimi kapalı saymadan reddedildiğini doğrulayın. İşlem çalışmazsa CLI yerel erişim bilgisini yeniden denemek için tutar. 401 kayıtlı anahtarın zaten geçersiz olduğunu belirtir. CLI güvenle temizler. Yalnız ortamda bulunan `DOSYA_API_KEY` çıkışla yönetilmez. **Profil → API anahtarları** üzerinden geçersiz kılın.

## Beklenen sonuç

`dosya whoami` anahtarı yazdırmadan hedef hesabı gösterir. Erişim kaynağı ve adres bilinir. Kayıtlı dosyayı yalnız dosya sahibi okuyabilir. CLI kurulumu kullanılmayacaksa anahtar ayrıca geçersiz kılınabilir.

## İlgili rehberler

- [dosya.dev CLI kurma](/developers/cli-install)
- [Varsayılan CLI çalışma alanı seçme](/developers/cli-workspace)
- [API anahtarı izni seçme](/developers/api-key-scopes)
