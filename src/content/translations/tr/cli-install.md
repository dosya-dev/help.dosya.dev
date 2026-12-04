---
{
  "articleId": "hc-cli-install",
  "locale": "tr",
  "revision": 2,
  "title": "dosya.dev CLI kurun",
  "summary": "macOS, Linux veya Windows üzerinde dosya.dev CLI kurun. Yürütülebilir dosyayı doğrulayın. Güvenle kimlik doğrulayın. Güncelleme ve kaldırmayı öğrenin.",
  "category": "developers",
  "articleSlug": "cli-install",
  "status": "published",
  "lastReviewed": "2026-12-04",
  "verification": "Kaynak incelemesi 2026-10-14: src/pages/developer/cli.astro; apps/cli/package.json; .github/workflows/cli-release.yml; apps/api/src/pages/api/cli/install.ts; apps/api/src/pages/api/cli/latest.ts; apps/api/src/pages/api/cli/latest.unit.test.ts; apps/api/src/middleware.ts; apps/cli/src/index.ts; apps/cli/src/config.ts; apps/cli/src/commands/auth.ts; apps/cli/src/commands/workspace.ts; apps/cli/src/commands/upgrade.ts; apps/cli/src/commands/upgrade-policy.ts; apps/cli/src/commands/uninstall.ts; apps/cli/tests/unit/upgrade-host-guard.test.ts; apps/cli/tests/unit/upgrade-manifest-guard.test.ts; apps/web/src/components/api-keys/create-key-dialog.tsx. İlgisiz Zapier görseli kaldırıldı. Önceki ilk adımda var olmayan Entegrasyonlar CLI denetimi belirtildiğinden mevcut açık/koyu CLI kurulum çizimi yeniden üretildi. Üretim kurulumu veya kimlik doğrulaması yapılmadı. Yerel kaynak incelemesi. Komutlar üretim erişim bilgileri olmadan kontrol edildi.",
  "related": [
    "hc-rest-api-connect",
    "hc-api-key"
  ],
  "keywords": [
    "CLI kurma",
    "komut satırı",
    "CLI sürümü",
    "bulut depolama"
  ],
  "sourceRevision": 7,
  "sourceHash": "dbba81a88a75abd511c9cdc71bd04bf69c4854f45f96960c12f26954e98cd3db"
}
---
dosya.dev CLI uygulamasını resmi indirme hizmetinden kurun. Hesabı bağlamadan `dosya --version` ve `dosya --help` çalıştırın. Yayımlanan sürüm bağımsız bir yürütülebilir dosyadır. Kurulu dosya Node.js, npm veya Bun gerektirmez.

## Desteklenen platformlar ve ön koşullar

| Bilgisayar | Sürüm seçicisi | Kurulum |
| --- | --- | --- |
| Linux x86-64 | `linux` | Kabuk yükleyicisi veya indirilen yürütülebilir dosya |
| macOS Apple Silicon | `mac-arm64` | Kabuk yükleyicisi veya indirilen yürütülebilir dosya |
| macOS Intel | `mac-x64` | Kabuk yükleyicisi veya indirilen yürütülebilir dosya |
| Windows x64 | `windows` | PowerShell ile `dosya.exe` indirin |

Yükleyici ve güncelleyici diğer sistem/mimari birleşimlerini reddeder. Bu sürüm ayarlarında Linux ARM64 ve Windows ARM64 derlemeleri yoktur. HTTPS bağlantısı ve kurulum klasörüne yazma izni gerekir. Kurulum veya yardım okuma dosya.dev hesabı gerektirmez. Dosya işlemleri API anahtarı ve ilgili çalışma alanı izinlerini gerektirir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-install-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cli-install-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cli-install-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-install-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-install-workflow-map-2026-10-14.webp" alt="Kurulum akışı: platformunuzun resmi indirmesini seçin. Yürütülebilir dosyayı PATH üzerine koyun. dosya --version çalıştırın. Gizli anahtar istemiyle kimlik doğrulayın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Kurulum akışı: platformunuzun resmi indirmesini seçin. Yürütülebilir dosyayı PATH üzerine koyun. dosya --version çalıştırın. Gizli anahtar istemiyle kimlik doğrulayın. <a class="workflow-map-full" href="/screenshots/cli-install-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cli-install-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cli-install-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

Bu çizim kurulum sırasını özetler. Aşağıdaki komutlar güncel yükleyici ve CLI başvurusundan gelir. Tamamlanmış kurulumun terminal kaydı değildir.

## Adımlar: macOS veya Linux üzerinde kurma

Normal terminalinizde çalıştırın:

```sh
curl -fsSL https://api.dosya.dev/api/cli/install | sh
```

Betik platformu algılar. Uygun dosyayı `/tmp/dosya` içine indirip yürütülebilir yapar ve `/usr/local/bin/dosya` konumuna taşır. `/usr/local/bin` yazılabilir değilse taşımada `sudo` ister. macOS üzerinde karantina niteliğini de kaldırmayı dener. Son çıktı **dosya CLI installed successfully!** içerir ve sürüm komutunu çalıştırır.

Çalıştırmadan incelemek isterseniz betiği önce dosyaya indirin:

```sh
curl -fsSL https://api.dosya.dev/api/cli/install -o dosya-install.sh
less dosya-install.sh
sh dosya-install.sh
```

Son komuttan önce inceleyin. Kurulum `/usr/local/bin/dosya` içindeki mevcut yürütülebilir dosyanın yerine geçer. Yerel geri dönüş gerekiyorsa güvenilir eski dosyayı ayrı saklayın. Yükleyici yedek tutmaz, sürüm seçme bayrağı sunmaz.

Elle indirmede `https://api.dosya.dev/api/cli/latest?platform=linux` kullanın. `linux` yerine tablodaki seçiciyi koyun. İndirilen dosyaya `dosya` adını verin. Unix üzerinde yürütülebilir yapıp PATH üzerindeki klasöre koyun. Kurulum başvurusu herkese açık [CLI sayfasıdır](https://dosya.dev/developer/cli/). Uygulamada **Integrations → CLI** denetimi değildir.

## Windows üzerinde kurma

PowerShell ile x64 dosyasını indirip belgelenmiş kişisel PATH klasörüne taşıyın:

```powershell
curl.exe -fsSL -o dosya.exe "https://api.dosya.dev/api/cli/latest?platform=windows"
Move-Item dosya.exe "$env:LOCALAPPDATA\Microsoft\WindowsApps\"
dosya --version
dosya --help
```

PowerShell `curl` takma adı yerine yürütülebilir dosyayı çağıran `curl.exe` kullanın. Kullanıcı klasörü yönetici kurulumunu gerektirmez. `dosya` bulunamıyorsa PATH üzerinde olduğunu kontrol edin. `Move-Item` hedef var diyorsa mevcut dosyayı tanıyıp bilerek değiştirmeden önce kopyasını saklayın. Bilinmeyen yürütülebilir dosyanın üstüne sessizce yazmayın.

## Hangi dosyanın çalıştığını doğrulayın

```sh
dosya --version
dosya --help
dosya upload --help
```

Sürüm çıktısı `dosya` ile başlar, ardından kurulu sürüm numarası gelir. Yardım, oturum açmadan komut ve bayrakları listeler. macOS/Linux üzerinde `command -v dosya` kabuğun seçtiği dosyayı gösterir. PowerShell üzerinde `Get-Command dosya` kullanın. PATH üzerinde önce gelen eski dosya başarılı kurulumdan sonra da öncelik kazanabilir.

**command not found** için PATH değişince yeni terminal açıp kurulum klasörünü kontrol edin. Unix üzerinde `/usr/local/bin/dosya --version`, Windows üzerinde `& "$env:LOCALAPPDATA\Microsoft\WindowsApps\dosya.exe" --version` belgelenmiş konumu doğrudan sınar. Orada çalışıyorsa tekrar tekrar kurmak yerine PATH düzeltin.

## Hesabı ve çalışma alanını bağlayın

1. [Profil → API anahtarları](https://app.dosya.dev/profile/api) açıp **Yeni API anahtarı** seçin. CLI için ad verip işlerinize uygun izinleri seçin. Listeleme ve yükleme için **Tam erişim** kullanın. Rol izin veriyorsa bu kapsam yıkıcı işlemlere de izin verir.
2. **Kısıtlamalar ve geçerlilik süresi** altında tek tek protokol seçiyorsanız **REST API** izni verin. **Klasör** boş kalsın. Normal klasöre bağlı anahtar CLI REST isteklerini kullanamaz. **This API key is anchored at a folder and can only be used over WebDAV or the S3 gateway** ile reddedilir. Alan, süre ve kullanım kısıtlarını inceleyip **Anahtar oluştur** seçin. Tam `dos_` anahtarını gösterilirken saklayın. Satır ön eki kimlik doğrulayamaz.
3. `dosya auth login` çalıştırıp **Enter API key:** istemine anahtarı yapıştırın. Etkileşimli istem anahtarı gizler. Başarıda **Authenticated as** ile hesap adı ve e-posta yazılır.
4. `dosya workspace list` çalıştırın. Sonra gerçek dönen çalışma alanı kimliğiyle `dosya workspace use ws_example` kullanın. Bu sonraki komutların varsayılanını ayarlar. Açık `--workspace` önceliklidir.

CLI adlandırılmış oturum profilleri yerine tek yerel ayar saklar. Varsayılan `~/.dosya/config.json` olur. `XDG_CONFIG_HOME` ayarlanırsa o klasörün `dosya` altına konur. Oturum açma mevcut varsayılan çalışma alanını korur. Anahtar içeren dosya Unix üzerinde yalnız dosya sahibinin izinleriyle yazılır. Otomasyonda gizli sağlanan `DOSYA_API_KEY` ortam değişkenini kullanın. Ya da gizli değeri `dosya auth login --key -` komutuna yönlendirin. Doğrudan komut argümanına veya kabuk geçmişine koymayın. `DOSYA_API_BASE`, normalde `https://api.dosya.dev` olan kayıtlı API adresinden önceliklidir.

## Güncelleme, geri dönüş ve kaldırma

Kurulu dosyadan `dosya upgrade` çalıştırın. Son sürüm bildirimini kontrol edip yayımlanan SHA-256 değerini doğrular. Dosyayı mevcut konumunda değiştirir. **Already on latest version**, değiştirme gerekmediğini belirtir. Eksik veya bozuk sağlama toplamı reddedilir. Baytlar farklıysa **Checksum mismatch - refusing to install** bildirir. Konuma yazma izni gerekebilir. Bildirim isteği **30 saniye**, indirme **5 dakika** sonra zaman aşımına uğrar.

Güvenilmeyen API sunucusu siz açıkça izin vermedikçe reddedilir. Normal güncellemeden önce resmi API ayarını geri yükleyin. `--force` yeniden kurmaya veya ayarlı sunucunun bildirdiği eski sürüme dönmeye izin verir. Geçmiş sürüm seçmez. Geri dönüş için güvenilir dosyayı ayrı saklayın. Değiştirme yerel ayarları taşımaz veya kaldırmaz. Son indirmeler yayından sonra **1 saat** kadar önbellekte kalabilir. Güncellemeden sonra gerçek sürümü doğrulayın.

`dosya uninstall` onay ister. Kurulu dosyayı ve kayıtlı oturum/varsayılan çalışma alanı dahil tüm CLI ayar klasörünü siler. Geri alma komutu yoktur. Bulut dosyalarını silmez, sunucuda API anahtarını geçersiz kılmaz. Bilgisayar erişimi kaybedecekse Profilde anahtarı geçersiz kılın. Kaynak kod kopyasından kaldırma yalnız ayarları siler. `dosya upgrade` kaynak koddan çalışmayı reddeder.

**Unsupported platform**, sisteme uygun sürüm olmadığını belirtir. Seçici için **No CLI build found for**, o dosyanın sunulmadığı demektir. Resmi indirmeyi sonra yeniden deneyin. **Authentication failed: invalid API key.** durumunda CLI indirmek yerine tam anahtarı, süreyi ve geçersiz kılınmayı kontrol edin.

## Beklenen sonuç

Kabuk resmi dosyayı seçer. Sürüm ve yardım gösterilir. Hedef hesapla kimlik doğrulanır. Yalnız kurulum çalışma alanı dosyası oluşturmaz. Kayıtlı varsayılan çalışma alanı ancak seçtikten sonra uygulanır.

## İlgili rehberler

- [CLI ile klasör yükleme](/developers/cli-upload-directory)
- [API anahtarı yönetimi](/developers/api-key)
