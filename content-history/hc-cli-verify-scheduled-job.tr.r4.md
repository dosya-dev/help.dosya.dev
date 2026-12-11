---
{
  "articleId": "hc-cli-verify-scheduled-job",
  "locale": "tr",
  "revision": 4,
  "title": "Zamanlanmış CLI işini doğrulayın",
  "summary": "Yolları, gizli anahtarı ve çalışma alanını açıkça belirterek dosya.dev CLI işini çalıştırın. JSON çıktısını ve çıkış kodunu saklayın. Başarılı saymadan önce uzak hedefteki sonucu doğrulayın.",
  "category": "developers",
  "articleSlug": "cli-verify-scheduled-job",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "2026-12-11 tarihinde CLI 1.2.0 için apps/cli/src/index.ts, apps/cli/src/output.ts, apps/cli/src/commands/verify.ts, apps/cli/src/commands/sync.ts ve apps/cli/src/sync/outcome.ts üzerinden yerel inceleme yapıldı. Üretim komutları çalıştırılmadı.",
  "related": [
    "hc-cli-auth",
    "hc-cli-json-output",
    "hc-cli-backup-folder"
  ],
  "keywords": [
    "CLI zamanlanmış iş doğrulama",
    "dosya.dev CLI otomasyon ayrıntıları",
    "dosya.dev yardım",
    "bulut depolama API"
  ],
  "sourceRevision": 6,
  "sourceHash": "45c782892780da9a3050e8b59bd4cdb2b4654101372d9005e49838fc423fbf0b"
}
---
Zamanlayıcılar kısıtlı ortam sağlar. Beklenmedik klasörden çalışabilir. Güvenilir dosya.dev işi tam yollar, açık erişim bilgisi ayrımı, yapılandırılmış çıktı ve ayrı doğrulama okuması kullanır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-verify-scheduled-job-help-workflow-2026-12-11.webp" data-light-href="/screenshots/cli-verify-scheduled-job-help-workflow-2026-12-11.webp" data-dark-href="/screenshots/cli-verify-scheduled-job-help-workflow-2026-12-11-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-verify-scheduled-job-help-workflow-2026-12-11-dark.webp" type="image/webp" /><img src="/screenshots/cli-verify-scheduled-job-help-workflow-2026-12-11.webp" alt="Dört panelde zamanlayıcı bağlamı kaydedilir. Kimlik ve çalışma alanı doğrulanır. İlk çıkış durumu sınıflandırılır. Uzak durum kontrol edilir." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Şema zamanlayıcı bağlamını kaydetmeyi, kimlik ve çalışma alanını doğrulamayı, ilk çıkış durumunu sınıflandırmayı ve uzak durumu kontrol etmeyi gösterir. <a class="workflow-map-full" href="/screenshots/cli-verify-scheduled-job-help-workflow-2026-12-11.webp" data-light-href="/screenshots/cli-verify-scheduled-job-help-workflow-2026-12-11.webp" data-dark-href="/screenshots/cli-verify-scheduled-job-help-workflow-2026-12-11-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

- CLI dosyasının ve yerel girdinin tam yolunu kullanın. Varsayılan istek süresi 30 saniyedir. Yalnız işlem farklı sınır gerektiriyorsa pozitif `--timeout` ayarlayın.
- `DOSYA_API_KEY` zamanlayıcıdan sağlansın veya özel `XDG_CONFIG_HOME` atayın. `--profile` seçeneği yoktur.
- Veri değiştirmeden hedef çalışma alanını sabitleyip doğrulayın.

## Adımlar

1. İş başında UTC zamanı, CLI sürümü, tam dosya yolu, gizli olmayan iş adı ve beklenen alanı kaydedin. Gizli anahtarı veya tüm ortamı günlüğe koymayın.
2. Zamanlanmış erişim bilgisiyle `whoami --json` çalıştırın. Beklenmedik hesabı reddedin. Hedef alanı doğrudan bir okuma isteğiyle doğrulayın.
3. İş komutunu tam yollar, `--json` ve onaylı süreyle çağırın. stdout ve stderr ayrı korunan dosyalara yazılsın.
4. İlk işlem durumunu saklayın. 3 doğrulama, 4 ağ, 5 izin reddi, 6 kısmi sonuç, 75 bakım, 130 veya 143 iptaldir. Yalnız tekrarı güvenli işlemleri deneyin.
5. Komuta özel yanıtı ayrıştırıp kaynak kimliğini alın. Genel başarı varsaymak yerine kısmi grup hatalarını kontrol edin.
6. Sonucu salt okunur uzak istekle doğrulayın. Yerel bir klasörün yüklemesi veya senkronizasyonu için `dosya verify <local-folder> <ws_id:remote/path> --json` çalıştırıp çıkış 0 bekleyin. Tek bir kaynak için kimliğini, üst klasörünü, adını, boyutunu veya silinme durumunu kontrol edin. Yalnız beklenen son durum eşleşince zamanlamayı başarılı sayın.

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="Zamanlanmış CLI işini doğrulamak için kurulum ve komut başvuruları sunan dosya.dev CLI genel bakışı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>CLI genel bakışı “Zamanlanmış CLI işini doğrulayın” rehberinin kurulum ve komut başvurularını sunar. <a href="/screenshots/developer-cli-overview-2026-10-13.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Zamanlayıcı kimliği, komut yanıtını, çıkış durumunu ve salt okunur uzak son durumu kaydeder. Beklenen uzak durum doğrulanmadan yerel işlemin sıfır çıkış koduyla sonlanması işi başarılı yapmaz.

## Sorun giderme

**Etkileşimli çalışıyor, zamanlamada çalışmıyor.** Dosya yolu, çalışma klasörü, XDG kökü, gizli anahtar sağlama ve ağ erişimini karşılaştırın.

**İş zaman aşımına uğruyor.** Pozitif `--timeout` değerini yalnız işlem ve zamanlayıcının bitiş süresi izin veriyorsa artırın.

**Veri değişikliği ağ çıkışı 4 verdi.** Tekrardan önce uzak durumu okuyun. Aktarım hatası sunucunun yazmayı reddettiğini kanıtlamaz.

**`dosya verify` 6 ile çıkıyor.** `missing` ve `different` listeleri dosya.dev üzerinde güvenle bulunmayan dosyaları adlandırır. Yüklemeyi veya senkronizasyonu yeniden çalıştırın, sonra tekrar doğrulayın. `size_only` altında listelenen dosyanın özeti dosya.dev tarafından henüz hesaplanmamıştır. İş bunu hata saymalıysa `--strict` ekleyin.

## İlgili rehberler

- [dosya.dev CLI kimlik doğrulaması](/developers/cli-authenticate)
- [CLI JSON çıktısını kullanma](/developers/cli-json-output)
- [dosya.dev CLI ile klasör yedekleyin](/developers/cli-backup-folder)
