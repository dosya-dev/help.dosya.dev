---
{
  "articleId": "hc-restic-backup",
  "locale": "tr",
  "revision": 1,
  "title": "restic ile dosya.dev’e yedekleyin",
  "summary": "S3 üzerinden bir dosya.dev çalışma alanında şifreli bir restic deposu oluşturun, yedekleme çalıştırın, depoyu denetleyin ve dosyaları geri yükleyin.",
  "category": "integrations",
  "articleSlug": "restic-backup",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "2026-12-18 tarihinde apps/api/src/lib/s3/host-style.ts, apps/api/src/lib/s3/bucket-alias.ts, apps/api/src/pages/s3/[...path].ts, apps/api/src/lib/s3/router.ts, apps/api/src/lib/s3/operations/{subresources,delete-object,delete-objects,list-objects,put-object}.ts, apps/api/wrangler.jsonc, apps/web/src/pages/integrations/s3.tsx, apps/web/src/lib/integrations.ts, apps/web/src/i18n/messages/en.json ile mevcut s3-connect, nas-backup, duplicati ve api-key-backup rehberleri kaynak alınarak yerelde incelendi. restic komutları restic’in kendi S3 seçeneklerini izler ve canlı ortamda çalıştırılmadı. Yedekleme anahtarının bir restic yedeklemesini tamamlayıp tamamlayamadığı sınanmadı.",
  "related": [
    "hc-kopia-backup",
    "hc-s3-connect",
    "hc-api-key-scopes",
    "hc-trash-retention",
    "hc-s3-fix-signature-time-error"
  ],
  "keywords": [
    "restic",
    "restic s3",
    "restic ile dosya.dev’e yedekleme",
    "restic deposu",
    "restic init s3 uç noktası",
    "restic geri yükleme",
    "S3 uyumlu şifreli yedekleme"
  ],
  "sourceRevision": 1,
  "sourceHash": "b4bbbb44e0b0b55fbe686b0ec9295bc92f5b51571761191c728f783fa7fe1529"
}
---
restic, verilerinizi bilgisayardan çıkmadan önce şifreleyen bir komut satırı yedekleme programıdır. dosya.dev, depoyu bir çalışma alanında sıradan dosyalar olarak saklar ve bu dosyalara S3 ağ geçidimiz üzerinden erişilir. Parolayı, anlık görüntüleri ve saklama kurallarını restic tutar. Bu yüzden parolayı güvende saklayın: o olmadan depoyu açamayız.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/restic-backup-help-workflow-2026-12-18.webp" data-light-href="/screenshots/restic-backup-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/restic-backup-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/restic-backup-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/restic-backup-help-workflow-2026-12-18.webp" alt="Dört panel: S3 kimlik bilgilerini oluşturma, restic ortam değişkenlerini ayarlama, yedekleme çalıştırma ve bir deneme klasörünü geri yükleme." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>restic, kova olarak çalışma alanıyla ve depo olarak seçtiğiniz bir klasörle s3.dosya.dev adresine bağlanır. <a class="workflow-map-full" href="/screenshots/restic-backup-help-workflow-2026-12-18.webp" data-light-href="/screenshots/restic-backup-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/restic-backup-help-workflow-2026-12-18-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

- dosya.dev’de hedef çalışma alanında **Entegrasyonlar → S3** bölümünü açın. **Bağlantı ayarları** altında `ws-` ile başlayan küçük harfli kova adını kopyalayın. Bu ad, **Bucket** yanında gösterilen kimlikle aynı çalışma alanını açar.
- `api.dosya.dev/s3` değil, `s3.dosya.dev` uç noktasını kullanın. restic yolun ilk bölümünü kova olarak okur, bu yüzden `/s3` biçimi `s3` adlı bir kova olarak algılanır.
- Bilgisayarın saatinin doğru olduğundan emin olun. Birkaç dakika kaymış bir saat, imzalı isteklerin hepsinin başarısız olmasına yol açar.

## Hangi anahtar izni kullanılmalı

restic normal çalışırken dosya siler. Her komuttan sonra kendi kilit dosyalarını kaldırır ve `forget --prune`, hiçbir anlık görüntünün ihtiyaç duymadığı verileri siler. **Yedekleme** anahtarı hiçbir şeyi silemez. Bu yüzden **Tam erişim** seçin ve onu sınırlayın: yalnızca **S3 ağ geçidi** için izin verin ve hedef **Çalışma alanı** ile sınırlayın.

## Adımlar

1. **Profil → API anahtarları → Yeni API anahtarı** açın, **Tam erişim** seçin ve **Kısıtlamalar ve geçerlilik süresi** altında **Yalnızca seçtiklerim**, **S3 ağ geçidi** ve çalışma alanınızı seçin. **Anahtar oluştur** seçin.
2. Anahtarın satırını genişletin, **S3 kimlik bilgileri** yanında **Etkinleştir** seçin ve **Erişim anahtarı kimliği** ile **Gizli erişim anahtarı** değerlerini kaydedin. Gizli anahtar yalnızca bir kez gösterilir.
3. Bir terminalde bağlantı bilgilerini ayarlayın. Kovayı ve klasörü kendinizinkilerle değiştirin:

   ```
   export AWS_ACCESS_KEY_ID="DOSYA..."
   export AWS_SECRET_ACCESS_KEY="your-secret"
   export AWS_DEFAULT_REGION="us-east-1"
   export RESTIC_REPOSITORY="s3:https://s3.dosya.dev/ws-yourbucketname/restic/laptop"
   ```

4. Depoyu `restic -o s3.bucket-lookup=path init` ile oluşturun. İstendiğinde bir parola belirleyin ve bunu bu bilgisayarın dışında saklayın.
5. Bir klasörü `restic -o s3.bucket-lookup=path backup ~/Documents` ile yedekleyin, ardından deponun okunabildiğini doğrulamak için `restic -o s3.bucket-lookup=path check` çalıştırın.
6. `restic -o s3.bucket-lookup=path restore latest --target ~/restic-restore-test` ile boş bir klasöre geri yükleyin ve geri yüklenen dosyalardan birkaçını açın.

## Saklama ve depolama

Eski anlık görüntüleri seyreltmek için örneğin `restic -o s3.bucket-lookup=path forget --keep-daily 7 --keep-weekly 4 --prune` çalıştırın. restic’in sildiği dosyalar çalışma alanının Çöp kutusuna gider ve kalıcı olarak kaldırılana kadar depolama alanından sayılmaya devam eder: Ücretsiz planda yedi gün, ücretli planda 30 gün sonra. Bunun için yer bırakın.

Depoyu restic yönetsin. dosya.dev’de depo klasöründeki dosyaları yeniden adlandırmak, taşımak veya silmek depoyu bozabilir. Bir çalıştırma `SlowDown` veya 429 durumuyla başarısız olursa bekleyin ve daha az paralel işle yeniden deneyin.

## Beklenen sonuç

`restic snapshots` yedeğinizi listeler, `restic check` hata bildirmez ve geri yüklenen dosyalar normal şekilde açılır. Depo klasörü Dosyalar’da, çalışma alanındaki `restic/laptop` altında görünür.

## İlgili rehberler

- [Kopia ile dosya.dev’e yedekleyin](/integrations/kopia-backup)
- [S3 uyumlu bir istemci bağlayın](/integrations/s3-connect)
- [API anahtarı için okuma, yükleme, yedekleme veya tam erişim izni seçin](/developers/api-key-scopes)
- [Otomatik çöp kutusu saklamasını anlayın](/files/trash-retention)
