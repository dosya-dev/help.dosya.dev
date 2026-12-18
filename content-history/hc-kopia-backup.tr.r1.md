---
{
  "articleId": "hc-kopia-backup",
  "locale": "tr",
  "revision": 1,
  "title": "Kopia ile dosya.dev’e yedekleyin",
  "summary": "S3 üzerinden bir dosya.dev çalışma alanında şifreli bir Kopia deposu oluşturun, anlık görüntü alın, bunları doğrulayın ve dosyaları geri yükleyin.",
  "category": "integrations",
  "articleSlug": "kopia-backup",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "2026-12-18 tarihinde apps/api/src/lib/s3/host-style.ts, apps/api/src/lib/s3/bucket-alias.ts, apps/api/src/pages/s3/[...path].ts, apps/api/src/lib/s3/router.ts, apps/api/src/lib/s3/operations/{subresources,delete-object,delete-objects,list-objects,put-object}.ts, apps/api/src/lib/s3/operations/list-objects.bounded-reads.unit.test.ts, apps/api/wrangler.jsonc, apps/web/src/pages/integrations/s3.tsx, apps/web/src/lib/integrations.ts, apps/web/src/i18n/messages/en.json ile mevcut s3-connect, nas-backup, duplicati ve api-key-backup rehberleri kaynak alınarak yerelde incelendi. Kopia komutları Kopia’nın kendi S3 seçeneklerini izler ve canlı ortamda çalıştırılmadı. Yedekleme anahtarının bir Kopia anlık görüntüsünü tamamlayıp tamamlayamadığı sınanmadı.",
  "related": [
    "hc-restic-backup",
    "hc-s3-connect",
    "hc-api-key-scopes",
    "hc-trash-retention",
    "hc-s3-fix-signature-time-error"
  ],
  "keywords": [
    "kopia",
    "kopia s3",
    "kopia ile dosya.dev’e yedekleme",
    "kopia s3 deposu oluşturma",
    "kopia geri yükleme",
    "kopia bakım",
    "S3 uyumlu şifreli yedekleme"
  ],
  "sourceRevision": 1,
  "sourceHash": "9c13f7e47a6a7fd05130eb7b5ec47640e6be6be4e5478a39f78c6baf2eb33772"
}
---
Kopia, klasörlerinizin şifreli ve tekilleştirilmiş anlık görüntülerini alır. Komut satırından veya KopiaUI uygulamasından çalışabilir. dosya.dev, depoyu bir çalışma alanında sıradan dosyalar olarak tutar ve bu dosyalara S3 ağ geçidimiz üzerinden erişilir. Depo parolasını ve anlık görüntü ilkelerini Kopia saklar. Parolası kaybolan bir depoyu kurtaramayız.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/kopia-backup-help-workflow-2026-12-18.webp" data-light-href="/screenshots/kopia-backup-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/kopia-backup-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/kopia-backup-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/kopia-backup-help-workflow-2026-12-18.webp" alt="Dört panel: S3 kimlik bilgilerini oluşturma, Kopia deposunu oluşturma, anlık görüntü alma ve onu bir deneme klasörüne geri yükleme." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Kopia, s3.dosya.dev adresine kova olarak çalışma alanıyla ve her depoyu kendi klasöründe tutan bir önekle bağlanır. <a class="workflow-map-full" href="/screenshots/kopia-backup-help-workflow-2026-12-18.webp" data-light-href="/screenshots/kopia-backup-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/kopia-backup-help-workflow-2026-12-18-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

- Hedef çalışma alanında **Entegrasyonlar → S3** bölümünü açın. **Bağlantı ayarları** altında `ws-` ile başlayan küçük harfli kova adını kopyalayın. Bu ad, **Bucket** yanındaki kimlikle aynı çalışma alanına ulaşır.
- Kopia’ya uç nokta olarak `s3.dosya.dev` ana makine adını verin. Kopia yalnızca ana makine adı kabul eder, bu yüzden `api.dosya.dev/s3` burada çalışmaz.
- Bilgisayarın saatinin doğru olduğunu kontrol edin. Saat kaydığında imzalı istekler başarısız olur.
- `--retention-mode` veya `--retention-period` ayarlamayın. Bunlar S3 Object Lock gerektirir ve ağ geçidimiz bu özelliği sunmaz.

## Hangi anahtar izni kullanılmalı

Kopia, olağan işleyişinin bir parçası olarak nesne siler: anlık görüntülerden sonra kendiliğinden de başlattığı bakım işlemi artık gerekmeyen dizin ve veri bloblarını kaldırır. **Yedekleme** anahtarı her silme isteğini reddeder. Bu yüzden yalnızca **S3 ağ geçidi** için izin verilmiş ve yedekleme **Çalışma alanı** ile sınırlanmış bir **Tam erişim** anahtarı kullanın.

## Adımlar

1. **Profil → API anahtarları → Yeni API anahtarı** açın ve **Tam erişim** seçin. Ardından **Kısıtlamalar ve geçerlilik süresi** altında **Yalnızca seçtiklerim**, **S3 ağ geçidi** ve çalışma alanını seçin. **Anahtar oluştur** seçin.
2. Yeni anahtarı genişletin, **S3 kimlik bilgileri** yanında **Etkinleştir** seçin ve pencereyi kapatmadan önce **Erişim anahtarı kimliği** ile **Gizli erişim anahtarı** değerlerini kopyalayın.
3. Kovayı ve kimlik bilgilerini kendinizinkilerle değiştirerek depoyu oluşturun:

   ```
   kopia repository create s3 \
     --bucket=ws-yourbucketname \
     --prefix=kopia/laptop/ \
     --endpoint=s3.dosya.dev \
     --region=us-east-1 \
     --access-key=DOSYA... \
     --secret-access-key=your-secret
   ```

4. İstendiğinde bir depo parolası belirleyin ve bir kopyasını bu bilgisayardan uzakta saklayın.
5. `kopia snapshot create ~/Documents` ile anlık görüntü alın, ardından geri okumak için `kopia snapshot verify` çalıştırın.
6. Anlık görüntü kimliğini `kopia snapshot list ~/Documents` ile bulun, `kopia restore <snapshot-id> ~/kopia-restore-test` ile geri yükleyin ve dosyalardan birkaçını açın.

Başka bir bilgisayardan depoya ulaşmak için aynı seçenekler ve aynı parolayla `kopia repository connect s3` kullanın.

## Saklama ve depolama

Kopia, `kopia policy set` ile belirlenen kendi saklama ilkesini uygular. Bakım işlemi blobları kaldırdığında bunlar çalışma alanının Çöp kutusuna taşınır ve kalıcı olarak silinene kadar depolama alanından sayılmaya devam eder: Ücretsiz plan sahibi için yedi gün, ücretli planda 30 gün sonra. Birkaç küçük Kopia dosyası sık sık yeniden yazılır ve her yeniden yazım, o dosyanın sürüm geçmişinde önceki bir kopyayı saklar.

Depo klasörünü Kopia’ya bırakın. dosya.dev’de dosyalarını taşımak, yeniden adlandırmak veya silmek anlık görüntüleri okunamaz hâle getirebilir. Komutlar `SlowDown` veya HTTP 429 ile başarısız olursa ara verin ve aynı anda daha az iş çalıştırın.

## Beklenen sonuç

`kopia snapshot list` anlık görüntüyü gösterir, `kopia snapshot verify` hatasız tamamlanır ve geri yüklenen dosyalar açılır. Dosyalar’da depo, çalışma alanındaki `kopia/laptop` altında görünür.

## İlgili rehberler

- [restic ile dosya.dev’e yedekleyin](/integrations/restic-backup)
- [S3 uyumlu bir istemci bağlayın](/integrations/s3-connect)
- [API anahtarı için okuma, yükleme, yedekleme veya tam erişim izni seçin](/developers/api-key-scopes)
- [Otomatik çöp kutusu saklamasını anlayın](/files/trash-retention)
