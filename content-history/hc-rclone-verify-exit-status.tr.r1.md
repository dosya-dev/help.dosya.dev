---
{
  "articleId": "hc-rclone-verify-exit-status",
  "locale": "tr",
  "revision": 1,
  "title": "rclone otomasyonunun çıkış durumunu doğrulayın",
  "summary": "rclone işlem durumunu hemen alın, son hataları saklayın. Otomasyon aktarımı başarılı saymadan önce hedef baytlarını karşılaştırın.",
  "category": "integrations",
  "articleSlug": "rclone-verify-exit-status",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/help/src/content/articles/rclone-copy.md, apps/help/src/content/articles/rclone-download.md, apps/api/src/lib/webdav/methods/get.ts ve apps/api/src/lib/webdav/methods/put.ts kaynakları yerel olarak incelendi. Çıkış yönetimi üretim aktarımı yapılmadan belgelendi.",
  "related": [
    "hc-rclone-copy",
    "hc-rclone-sync-dry-run"
  ],
  "keywords": [
    "rclone çıkış durumu doğrulama",
    "rclone otomasyon ayrıntıları",
    "dosya.dev yardım",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "5e762cef8cc557fe63084afede6f878882108761d5fe2c829e4b9833f052818a"
}
---
Komut biter bitmez, başka kabuk komutu üzerine yazmadan rclone durumunu alın. `0` çıkışı bu çalıştırmada kalan hata bildirilmediğini gösterir. Aktarım gerekmemiş de olabilir, içerik kanıtı değildir.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rclone-verify-exit-status-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-verify-exit-status-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-verify-exit-status-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rclone-verify-exit-status-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rclone-verify-exit-status-help-workflow-2026-10-14.webp" alt="Günlük kaydıyla kopyalama, durumu hemen alma, ayrı bayt karşılaştırması ve iki durumun da hatasız olmasını şart koşma adımları." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Günlük kaydıyla kopyalama, durumu hemen alma, ayrı bayt karşılaştırması ve iki durumun da hatasız olmasını şart koşma adımları. <a class="workflow-map-full" href="/screenshots/rclone-verify-exit-status-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-verify-exit-status-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-verify-exit-status-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

1. Zamanlanmış veya elle başlatılan kopyalamayı kalıcı günlük kaydı ve istatistiklerle çalıştırın. Kaynak ve hedef açık olsun.
2. Başka listeleme veya kontrolden önce, POSIX kabuğunda sonraki satırda `status=$?`, PowerShell üzerinde `$status = $LASTEXITCODE` atayın.
3. Son aktarım özetini ve önceki tüm hataları saklayın. Çok dosyalı hatada önceki dosyalar başarıyla kaydedilmiş kalabilir.
4. `status` sıfır dışıysa işi hatalı işaretleyin. Yeniden denemeden hedefi inceleyin. Günlük kaydını silmeyin, tüm grubu otomatik tekrarlamayın.
5. Kopya durumu sıfırsa `rclone check SOURCE DESTINATION --download` gibi ayrı salt okunur karşılaştırma çalıştırın. Bu komutun durumunu ayrı alın.
6. Ancak iki durum da sıfırsa ve hedefin temsili baytları eşleşiyorsa başarı bildirin. İşlem zamanı, yollar, rclone sürümü ve sayıları sonuç kaydında tutun.

dosya.dev WebDAV üzerinde aynı adlı başarılı PUT yeni dosya sürümü oluşturur. Sonraki hata o sürümü geri almaz. Benzer biçimde `copy` yalnızca hedefteki dosyaları yerinde bırakır. Bunların varlığı bu çalıştırmanın kaynağı işlediğini kanıtlamaz.


<figure class="help-screenshot"><a href="/screenshots/developer-rclone-overview-2026-10-13.webp"><img src="/screenshots/developer-rclone-overview-2026-10-13.webp" alt="“rclone otomasyonunun çıkış durumunu doğrulayın” referansı: dosya.dev rclone genel bakış sayfası." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>“rclone otomasyonunun çıkış durumunu doğrulayın” referansı: dosya.dev rclone genel bakış sayfası. <a href="/screenshots/developer-rclone-overview-2026-10-13.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Otomasyon ancak aktarım işlemi ve bağımsız karşılaştırma hatasız çıkınca başarı kaydeder. Günlük kayıtları tam çalıştırmayı tanımlar. Sıfır dışı her durum kanıtını korur ve sonraki başarı eylemlerini engeller.

Kabuk boru hattı, durum doğru alınmazsa rclone kodunu başka işlemin arkasında gizleyebilir. Uyarılara güvenmeden sarmalayıcıyı bilerek eksik kaynakla test edin. Sonra test yolunu kaldırın.

## İlgili rehberler

- [dosya.dev ile rclone kullanın](/integrations/rclone)
- [rclone senkronizasyonunu önizleyin](/integrations/rclone-sync-dry-run)
