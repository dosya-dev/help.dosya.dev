---
{
  "articleId": "hc-rclone-sync-dry-run",
  "locale": "tr",
  "revision": 1,
  "title": "rclone sync önizlemesini çalıştırın",
  "summary": "sync --dry-run ile tek yönlü rclone tam kopyasını önizleyin. Planlanan aktarım ve silmeleri inceleyin, gerçek komutu ancak kontrolden sonra çalıştırın.",
  "category": "integrations",
  "articleSlug": "rclone-sync-dry-run",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-15 tarihinde apps/web/src/pages/integrations/rclone.tsx; apps/web/src/lib/integrations.ts; src/pages/developer/rclone.astro; apps/help/src/content/articles/rclone-copy-vs-sync.md; apps/api/src/lib/webdav/methods/delete.ts ve packages/prod-smoke/src/rclone-config.ts kaynakları yerel olarak incelendi. Yerleşik ve S3 yedek kurulumuyla önizleme örnekleri yerelde incelendi. Üretimde sync çalıştırılmadı.",
  "related": [
    "hc-rclone-copy",
    "hc-rclone-download"
  ],
  "keywords": [
    "rclone sync önizleme",
    "bulut depolama tam kopya önizleme",
    "rclone silme planı",
    "dosya.dev rclone bağlantısı"
  ],
  "sourceRevision": 6,
  "sourceHash": "38b3a4413425f4c3353aae3dbe432da6bfc656bf5eeb56f57e26e00fb4f38029"
}
---
`rclone sync` ikinci yolu birinciyle aynı yapar. Yalnızca hedefteki dosyalar kaldırılabilir. Her seferinde yönü doğrulayıp tam yol çiftini önizleyin. `--dry-run`, rclone uygulamasından kopya, değiştirme veya silme yapmadan planlanan işi bildirmesini ister.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rclone-sync-dry-run-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-sync-dry-run-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-sync-dry-run-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rclone-sync-dry-run-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rclone-sync-dry-run-help-workflow-2026-10-14.webp" alt="Dört adımlı rclone tam kopya kontrolü: yerleşik dosya.dev sağlayıcısı veya S3 yedeği, iki ağacın kaydı, sync önizlemesi, gerçek komuta ayrı onay." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>rclone derlemenizdeki arka ucu ayarlayın, iki listeyi kaydedin. <code>--dry-run</code> kaldırmadan planlanan her silmeyi onaylayın. <a class="workflow-map-full" href="/screenshots/rclone-sync-dry-run-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-sync-dry-run-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-sync-dry-run-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## rclone kurulumunda özel çatal sürüm kullanmayın

dosya.dev arka ucu güncel rclone sürümlerinin içinde gelir. dosya.dev için özel çatal sürüm kurmayın. Standart ayar komutunu çalıştırın:

```sh
rclone config
```

Seçilen yönün gerektirdiği izinlerle API anahtarı oluşturun. Yükleme ve silme işlemleri yapılabilen bulut hedefi **Tam erişim** ve ilgili alan rol izinlerini gerektirir. Yalnızca yerele indirme kaynağı **Salt okunur** kullanabilir. Anahtarı terminal geçmişine ve paylaşılan günlük kayıtlarına koymayın.

Yeni bağlantı seçip `dosya` adını verin. Depolama sağlayıcısı listesinden **dosya** seçin. İstemde amaçlanan alan kimliğini ve API anahtarını girin. Tam kopya planlamadan yerleşik bağlantıyı doğrulayın:

```sh
rclone lsf dosya:
```

Sağlayıcı listesinde **dosya** yoksa rclone güncelleyin veya [dosya.dev rclone belgesindeki](https://dosya.dev/developer/rclone/) gibi hazır S3 arka ucunu yedek olarak ayarlayın:

```sh
rclone config create dosya s3 \
  provider=Other \
  access_key_id=dos_your_access_key \
  secret_access_key=your_secret_access_key \
  endpoint=https://api.dosya.dev/s3 \
  region=us-east-1

rclone lsf dosya:WORKSPACE_ID
```

Kalan komutlar yerleşik `dosya:/mirror-check` yolunu kullanır. S3 yedeğiyle `dosya:WORKSPACE_ID/mirror-check` kullanın. Çalışma alanı kimliği bucket adıdır.

## Adımlar

1. `rclone config` çalıştırıp yerleşik **dosya** sağlayıcısını seçin. `rclone lsf dosya:` çalıştığını doğrulayın. Sağlayıcı yoksa S3 yedeğini ayarlayıp `dosya:WORKSPACE_ID` listeleyin.
2. `./sample-source` gibi küçük, bilinen yerel kaynak ve `dosya:/mirror-check` gibi yalıtılmış bulut hedefi oluşturun. Hedefte olan her şeyi yedekleyin.
3. Yerel kaynak ve `dosya:` hedefini alt klasörleriyle listeleyip çıktıyı saklayın:

   ```sh
   rclone lsf ./sample-source --recursive
   rclone lsf dosya:/mirror-check --recursive
   ```

4. Önizlemeyi ayrıntılı işlem satırlarıyla çalıştırın:

   ```sh
   rclone sync ./sample-source dosya:/mirror-check --dry-run --progress -vv
   ```

5. Kopya, değiştirme veya silme işaretli her yolu inceleyin. **Skipped copy as --dry-run is set** benzetimi doğrular. Yalnızca hedefteki dosya kalacaksa durun, `rclone copy` kullanın veya tam kopya dışına taşıyın.
6. Filtre, kaynak içeriği, geçerli dizin veya hedef değişince önizlemeyi tekrarlayın. Ancak ikinci kontrolden sonra `--dry-run` kendiniz kaldırarak gerçek komutu çalıştırın:

   ```sh
   rclone sync ./sample-source dosya:/mirror-check --progress -vv
   ```

<figure class="help-screenshot"><a href="/screenshots/developer-rclone-overview-2026-10-13.webp"><img src="/screenshots/developer-rclone-overview-2026-10-13.webp" alt="Yerleşik dosya.dev sağlayıcısı, bağlantı ayar alanları, S3 yedeği ve örnek komutlarla dosya.dev rclone entegrasyon sayfası." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Güncel rclone sürümleri yerleşik <code>dosya:</code> sağlayıcısını içerir. Eski derlemede listelenmiyorsa S3 ağ geçidi kullanılabilir. <a href="/screenshots/developer-rclone-overview-2026-10-13.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Silme ve kurtarma kuralları

Boş veya yanlış kaynak, tüm hedef öğelerini kaldırma adayı yapar. Filtreler tam kopya kümesini de değiştirir. `--delete-excluded` dışlanan hedef içeriğinin kaldırılmasına izin verir. rclone aktarım hatalarından sonra normalde hedef silmesinden kaçınır. `--ignore-errors` bu korumayı gevşetir. Açıklanamayan planı aşmak için iki bayrağı da eklemeyin.

Yolları ters çevirmek riski değiştirir. Bu komut yerel dizini dosya.dev ile aynı yapar, yalnızca yerel dosyaları kaldırabilir:

```sh
rclone sync dosya:/mirror-check ./sample-download --dry-run --progress -vv
```

dosya.dev yalnızca bilgisayarınızdan silinen veriyi geri yükleyemez. Bu yöne onay vermeden bağımsız yerel yedek tutun. Yerleşik `dosya:` hedefine gerçek sync, kaldırılan her öğeyi iki kez siler: ilk istek dosya.dev Çöp kutusuna taşır, ikincisi depolama alanını boşaltmak için kalıcı temizler. Çöp kutusu bu arka ucun kaldırdığı yalnızca hedefteki öğeyi kurtaramaz. Gerçek komuta onaydan önce bağımsız kopya tutun.

Önizleme hiçbir şey yazmadığı için geri alınabilir. Gerçek komut tek bir bütün olarak uygulanmaz. Sonraki hatadan önce aktarımlar başarılı olabilir. Yeniden deneme önceki değişiklikleri geri almaz.

## Gerçek çalıştırmayı doğrulayın

Komutun çıkış durumunu alın, hedefi yeniden listeleyip iki tarafı değiştirmeden baytları karşılaştırın:

```sh
echo $?
rclone lsf dosya:/mirror-check --recursive
rclone check ./sample-source dosya:/mirror-check --download
```

`0` çıkış durumu, komutun kalan hata bildirmediğini gösterir. Dosya aktarıldığını kanıtlamaz. Sıfır dışı sonuç kısmen başarılı işler bırakabilir. Yeniden denemeden dosya.dev klasörünü inceleyip kaydedilmiş önceki listeyle karşılaştırın. Yerleşik arka uç silmeleri çöp kutusundan zaten kalıcı temizlenmiştir.

## Beklenen sonuç

Önizleme iki ağacı değiştirmeden tam tek yönlü kopya planını bildirir. Onaylanan gerçek sync sonra çalıştırılırsa hedef, yalnızca hedefteki öğelerin bilerek kaldırılması dahil kaynakla aynı olur. `rclone check` içerik farkı bulmaz.

## İlgili rehberler

- [rclone ile kopyalayın](/integrations/rclone)
- [rclone ile indirin](/integrations/rclone-download)
