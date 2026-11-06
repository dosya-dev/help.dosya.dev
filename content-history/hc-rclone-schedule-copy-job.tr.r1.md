---
{
  "articleId": "hc-rclone-schedule-copy-job",
  "locale": "tr",
  "revision": 1,
  "title": "rclone kopyalama işini zamanlayın",
  "summary": "Test edilmiş rclone kopyasını mutlak yollar, korunan ayar, kalıcı günlük kaydı ve açık çıkış kaydıyla zamanlayın. İlk gözetimsiz işi doğrulayın.",
  "category": "integrations",
  "articleSlug": "rclone-schedule-copy-job",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/help/src/content/articles/rclone-copy.md, apps/help/src/content/articles/rclone-copy-vs-sync.md, apps/web/src/pages/integrations/webdav.tsx ve apps/api/src/lib/webdav/auth.ts kaynakları yerel olarak incelendi. “rclone kopyalama işini zamanlayın” işleminin üretim davranışı denenmedi. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-rclone-copy",
    "hc-rclone-sync-dry-run"
  ],
  "keywords": [
    "rclone kopyalama işi zamanlama",
    "rclone otomasyon ayrıntıları",
    "dosya.dev yardım",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "9bd706ffd82233559a7a83025a12972acf31a1a8ab71dc6b5aabc5c5c31ae3f3"
}
---
Yalnızca doğrulanmış `rclone copy` komutunu zamanlayın. `copy` yalnızca hedefteki yolları koruyarak ekleme yapar ama aynı adlı dosya.dev dosyasını yeni sürümle değiştirebilir. Hedefi ayırıp günlük kayıtlarını tutun.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rclone-schedule-copy-job-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-schedule-copy-job-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-schedule-copy-job-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rclone-schedule-copy-job-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rclone-schedule-copy-job-help-workflow-2026-10-14.webp" alt="Elle kopyayı doğrulama, korunan mutlak yollar kullanma, çakışmayan zamanlama oluşturma ve ilk işi kontrol etme adımları." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Elle kopyayı doğrulama, korunan mutlak yollar kullanma, çakışmayan zamanlama oluşturma ve ilk işi kontrol etme adımları. <a class="workflow-map-full" href="/screenshots/rclone-schedule-copy-job-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-schedule-copy-job-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-schedule-copy-job-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

1. Tam komutu önce `--dry-run` ile, sonra bu bayrak olmadan zararsız tek dosyada elle çalıştırın. Zamanlayıcı eklemeden hedefi doğrulayın.
2. rclone çalıştırılabilir dosyası, kaynak, ayar dosyası ve günlük dizininin mutlak yollarını bulun. Zamanlayıcının PATH değeri, ev dizini ve çalışma dizini terminalinizden farklı olabilir.
3. Test edilen komutu korunan betiğe koyun. rclone, kaynak, bağlantı, ayar ve günlük dosyası için mutlak yollar kullanın.
4. Platformun kilidi veya tek örnek özelliğiyle önceki işle çakışmayı önleyin. API anahtarını crontab veya komut geçmişinde değil, erişimi kısıtlı ayarda tutun.
5. Amaçlanan hizmet hesabına POSIX cron girdisi veya Windows Task Scheduler eylemi ekleyin. Betiğin mutlak yolunu ve bilerek seçilmiş çalışma dizinini kullanın.
6. Zamanlamayı şimdi bir kez tetikleyin. Çıkış durumunu alın, yeni günlük kaydını okuyun, dosya.dev hedefini listeleyin. Normal aralığı beklemeden indirilen bir örneği karşılaştırın.

POSIX betiği `/usr/local/bin/rclone copy /srv/export dosya-webdav:All/nightly --config /etc/rclone/dosya.conf --log-file /var/log/rclone/nightly.log --log-level INFO` çalıştırabilir.

Klasör veya alan kısıtlı anahtar zamanlayıcının erişimini azaltır ama üye izinlerini aşamaz. Anahtarı geçersiz kılmak sonraki işleri durdurur, kopyalanmış dosyaları silmez. Aynı adlı dosyayı değiştirmek sürüm geçmişine ekler ve depolama alanı kullanır.


<figure class="help-screenshot"><a href="/screenshots/developer-rclone-overview-2026-10-13.webp"><img src="/screenshots/developer-rclone-overview-2026-10-13.webp" alt="“rclone kopyalama işini zamanlayın” referansı: dosya.dev rclone genel bakış sayfası." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>“rclone kopyalama işini zamanlayın” referansı: dosya.dev rclone genel bakış sayfası. <a href="/screenshots/developer-rclone-overview-2026-10-13.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Zamanlayıcının ilk gözetimsiz işi amaçlanan ayar ve yolları kullanır. Kalıcı günlük kaydı ve doğrulanmış hedef üretir. Aktarım veya doğrulama komutu hata verdiğinde hatayı kaydeder.

`Unknown remote`, `config file not found` ve yerel kaynak hataları genelde farklı hizmet hesabı ortamını gösterir. Gizli bilgiyi herkesin okuyabildiği yere kopyalamak yerine ortamı düzeltin.

## İlgili rehberler

- [dosya.dev ile rclone kullanın](/integrations/rclone)
- [rclone senkronizasyonunu önizleyin](/integrations/rclone-sync-dry-run)
