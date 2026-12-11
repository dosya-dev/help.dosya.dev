---
{
  "articleId": "hc-cli-backup-folder",
  "locale": "tr",
  "revision": 1,
  "title": "dosya.dev CLI ile klasör yedekleyin",
  "summary": "Yalnız yükleme yönünde çalışan bir senkronizasyon çifti kurun, zamanlanmış olarak çalıştırın, çıkış kodunu ve JSON sonucunu okuyun, yedeği dosya verify ile kanıtlayın.",
  "category": "developers",
  "articleSlug": "cli-backup-folder",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "2026-12-11 tarihinde CLI 1.2.0 için apps/cli/src/commands/sync.ts, apps/cli/src/commands/verify.ts, apps/cli/src/sync/outcome.ts, apps/cli/src/sync/engine.ts, apps/cli/src/compare.ts ve apps/cli/tests/unit/backup-ready-2026-12-11.test.ts üzerinden yerel inceleme yapıldı. Üretim komutları çalıştırılmadı.",
  "related": [
    "hc-api-key-backup",
    "hc-cli-handle-exit-codes",
    "hc-cli-verify-scheduled-job",
    "hc-cli-upload-directory"
  ],
  "keywords": [
    "dosya.dev CLI yedekleme",
    "zamanlanmış yedekleme",
    "push-safe senkronizasyon",
    "dosya verify",
    "cron ile bulut depolama yedeği",
    "dosya.dev yardım"
  ],
  "sourceRevision": 1,
  "sourceHash": "5a1e575ad1640a918cd3f26b816d6c9f5dce91b0dc62e5dea0252fd7622dea8e"
}
---
dosya.dev CLI, bir klasörün uzak kopyasını belirli aralıklarla güncel tutabilir. Aşağıdaki kurulum **push-safe** modunda bir senkronizasyon çifti kullanır. Bu mod yeni ve değişen dosyaları yükler, dosya.dev üzerinde hiçbir şeyi silmez. Ardından kopya `dosya verify` ile kontrol edilir. CLI 1.2.0 veya sonrası gerekir. Sürümü görmek için `dosya --version` çalıştırın.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-backup-folder-help-workflow-2026-12-11.webp" data-light-href="/screenshots/cli-backup-folder-help-workflow-2026-12-11.webp" data-dark-href="/screenshots/cli-backup-folder-help-workflow-2026-12-11-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-backup-folder-help-workflow-2026-12-11-dark.webp" type="image/webp" /><img src="/screenshots/cli-backup-folder-help-workflow-2026-12-11.webp" alt="Dört panelde push-safe senkronizasyon çifti eklenir. dosya sync run zamanlanır. 0, 6 ve 1 çıkış kodları okunur. Kopya dosya verify ile kanıtlanır." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Şema push-safe çifti eklemeyi, çalışmayı zamanlamayı, çıkış kodunu okumayı ve kopyayı <code>dosya verify</code> ile kanıtlamayı gösterir. <a class="workflow-map-full" href="/screenshots/cli-backup-folder-help-workflow-2026-12-11.webp" data-light-href="/screenshots/cli-backup-folder-help-workflow-2026-12-11.webp" data-dark-href="/screenshots/cli-backup-folder-help-workflow-2026-12-11-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

- Klasörün bulunduğu makinede CLI oturumunu bir [Yedekleme API anahtarı](/developers/api-key-backup) ile açın. Bu anahtar dosya yükleyip kontrol edebilir, ancak silemez veya paylaşamaz.
- dosya.dev üzerindeki hedef klasörü seçin, örneğin `ws_example:Backups/Archive`. Çift, yerel klasörün içeriğini bu klasöre kopyalar.
- İşin ne sıklıkla çalışacağına karar verin. Çoğu klasör için her gece çalışmak yeterlidir. İlk çalışma en uzun sürer, çünkü tüm dosyalar yenidir.

## Adımlar

1. Çifti `dosya sync add ~/Archive ws_example:Backups/Archive --mode push-safe` ile ekleyin. Ardından `dosya sync list` çıktısındaki çift kimliğini not edin.
2. Planı görmek için `dosya sync run --dry-run` çalıştırın. Sonra `dosya sync run` komutunu bir kez elle çalıştırıp ilk yüklemenin bitmesini bekleyin.
3. `dosya sync run --json` komutunu cron, launchd veya Görev Zamanlayıcı ile zamanlayın. `dosya` programının tam yolunu kullanın ve stdout çıktısını bir günlük dosyasına yazın.
4. İş çıkış koduna göre davransın: 0 her şeyin yüklendiğini, 6 çalışmanın bir bölümünün başarısız olduğunu ve yeniden denenmesi gerektiğini, 1 hiçbir şeyin yapılamadığını gösterir.
5. İlk tam çalışmadan sonra ve ardından haftada bir `dosya verify --pair <pair-id>` çalıştırın. Komut her yerel dosyayı dosya.dev üzerindeki kopyayla SHA-256 üzerinden karşılaştırır.
6. Doğrulamanın 6 ile çıkmasını eksik yedek olarak değerlendirin: `dosya sync run` komutunu yeniden çalıştırın, ardından 0 ile çıkana kadar tekrar doğrulayın.

## Zamanlama örnekleri

Linux veya macOS üzerinde cron ile her gece 02:30'da çalışan iş şöyle görünür:

```sh
30 2 * * * /usr/local/bin/dosya sync run --json >> "$HOME/dosya-backup.log" 2>> "$HOME/dosya-backup.err"; echo "exit $?" >> "$HOME/dosya-backup.log"
```

macOS üzerinde launchd aynı komutu bir LaunchAgent içinden `StartCalendarInterval` ile çalıştırabilir. Windows üzerinde Görev Zamanlayıcı `dosya.exe sync run --json` komutunu başlatıp görevin son sonucunu kaydedebilir. Bu sonuç çıkış kodudur.

## push-safe ne yapar

push-safe çifti yerelde yeni olan dosyaları yükler. Değişen dosyayı ise dosya.dev üzerindeki kopyanın yeni sürümü olarak yükler. dosya.dev üzerinde hiçbir şeyi silmez, yeniden adlandırmaz veya taşımaz. Bu yüzden yerelde sildiğiniz ya da adını değiştirdiğiniz dosya yedekte eski adıyla kalır. Başka biri dosya.dev üzerinde bir dosyayı silerse, klasörü orada durduğu sürece dosya sonraki çalışmada yeniden yüklenir. Klasörün tamamı kaldırıldıysa çalışma klasörü yeniden oluşturmaz, bu dosyaları raporlar. Yerel silmelerin de yansıtılmasını istiyorsanız bu **push** modudur ve silme izni olan bir anahtar gerektirir.

Önbellekler ve geçici dosyalar için çifti eklerken `--exclude '<glob>'` kullanın ya da klasöre bir `.dosyaignore` dosyası koyun. Klasör bir diskin tamamıysa `--one-file-system` ekleyin. Böylece bağlı sürücüler ve sistem klasörleri atlanır.

## Sonucu okuma

`--json` ile çalışma her çift için bir nesne yazdırır. Nesnenin `status` değeri `ok`, `partial` veya `failed` olur. `failures` her sorunu sunucunun gerekçesiyle listeler. `files` ise planlanan her işlemi yoluyla ve `done` ya da `failed` sonucuyla listeler. Yüklenemeyen dosyaları listelemek için:

```sh
jq -r '.[].files[] | select(.status=="failed") | .path' run.json
```

`dosya verify` dosyaları şu durumlara göre bildirir: aynı, yalnızca boyutu aynı (dosya.dev o dosyanın özetini henüz hesaplamadı), farklı, dosya.dev üzerinde eksik veya yalnızca dosya.dev üzerinde. Yalnızca dosya.dev üzerinde bulunan dosyalar push-safe için normaldir, çünkü yerelde silinenler korunur. İş, yalnızca boyutu eşleşen ve fazladan bulunan dosyalarda da hata vermeliyse `--strict` ekleyin.

## Beklenen sonuç

Zamanlanmış çalışma 0 ile çıkar, JSON çıktısında `"status": "ok"` görünür. `dosya verify --pair <pair-id>` de 0 ile çıkar ve her yerel dosyayı aynı olarak bildirir.

## Sorun giderme

**Çalışma her gece 6 ile çıkıyor.** JSON içindeki `failures` alanını okuyun. Okunurken değişen bir dosya veya çalışma alanının yükleme kurallarının reddettiği bir dosya, neden giderilene kadar her seferinde başarısız olur.

**`dosya verify` birçok dosyayı yalnızca boyutu aynı olarak listeliyor.** Büyük çok parçalı dosyalar gibi bazı yüklemelerin özeti, dosya geldikten sonra arka planda hesaplanır. Doğrulamayı daha sonra yeniden çalıştırın. Özet hesaplaması bittikçe sayı azalır.

**Zamanlanmış çalışma erişim bilgisini bulamıyor.** İş farklı bir kullanıcıyla veya farklı bir ana klasörle çalışıyor. O kullanıcıyla oturum açın ya da anahtarı zamanlayıcının gizli bilgi deposundan `DOSYA_API_KEY` ortam değişkeniyle verin.

**Bir dosyanın üzerine yanlışlıkla yazıldı.** Dosyayı dosya.dev üzerinde açın ve önceki sürümü sürüm geçmişinden kendi hesabınızla geri yükleyin.

## İlgili rehberler

- [Yedekleme API anahtarı oluşturun](/developers/api-key-backup)
- [dosya.dev CLI çıkış kodlarını yönetin](/developers/cli-handle-exit-codes)
- [Zamanlanmış CLI işini doğrulayın](/developers/cli-verify-scheduled-job)
- [dosya.dev CLI ile klasör yükleyin](/developers/cli-upload-directory)
