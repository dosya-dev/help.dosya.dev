---
{
  "articleId": "hc-desktop-sync-check-storage",
  "locale": "tr",
  "revision": 1,
  "title": "Masaüstü senkronizasyonundan önce depolama alanını kontrol edin",
  "summary": "Masaüstünde yoğun depolama alanı kullanacak senkronizasyon çifti başlamadan bulut kapasitesini, büyük klasör sayım uyarılarını ve indirme korumasını kontrol edin.",
  "category": "desktop",
  "articleSlug": "desktop-sync-check-storage",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/desktop/src/renderer/pages/DashboardPage.tsx, apps/desktop/src/renderer/components/layout/Sidebar.tsx, apps/desktop/src/main/sync/folder-estimate.ts, apps/desktop/src/renderer/pages/SyncPage.tsx ve apps/desktop/src/main/sync/index.ts üzerinden yerel olarak incelendi. Üretimde kota veya disk sınırları denenmedi.",
  "related": [
    "hc-desktop-sync-modes",
    "hc-desktop-sync-folder"
  ],
  "keywords": [
    "masaüstü senkronizasyon depolama alanını kontrol etme",
    "masaüstü senkronizasyon planlama",
    "dosya.dev yardımı",
    "masaüstü bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "6302dacabf2f6e8889eee72f7bb4e0b464bbcd1b3e33327c11c8b67f3bc10671"
}
---
dosya.dev bulut kullanımını ve büyük klasörün kayıt sayısını gösterir. Yerel boyut, boş disk ve çalışma alanındaki kalan kapasiteyi birleştiren tahmin hesaplamaz. Büyük çift başlatmadan önce her sinyali ayrı kontrol edin.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-check-storage-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-check-storage-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-check-storage-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-check-storage-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-check-storage-help-workflow-2026-10-14.webp" alt="Dört panel: genel bakışta bulut kullanımı, senkronizasyon klasörü sayım tahmini, 50.000 dosya uyarısı, tüm indirme grubu ve 256 MiB disk payı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Bulut kapasitesini ve tahmin sınırlarını kontrol edin. Yazma başlamadan önce planlanan indirmelerin toplam baytları ve ek 256 MiB ayırın. <a class="workflow-map-full" href="/screenshots/desktop-sync-check-storage-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-check-storage-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-check-storage-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Başlamadan önce**

- Hedef çalışma alanını seçip çiftin yükleme mi, indirme mi yoksa iki yönlü mü çalışacağını belirleyin.
- Diskin mevcut boş baytları için sistemin depolama görünümünü kullanın. Senkronizasyon ekleme akışı bu sayıyı göstermez.

## Adımlar

1. **Genel bakış** içinde **Kullanılan depolama alanı**, yüzdesi ve `_used_ of _total_` değerini okuyun. Çöpteki öğeler de bulut kapasitesi kullandığından görünen çöp kutusu baytlarını dâhil edin.
2. İkinci kapasite kontrolü için çalışma alanı seçicisini açın. Depolama verisi olan satır `_free_ free of _total_` gösterir. Alt satırın olmaması sınırsız alan kanıtı değildir.
3. **Senkronizasyon** içinde **Senkronizasyon klasörü ekle** seçeneğini seçip bulut ve yerel klasörleri belirleyin. **Gelişmiş** bölümüne geçin. dosya.dev bayt boyutunu hesaplamadan dosya ve klasör sayılarını tahmin eder.
4. Tahmin sınırlarını anlayın. Genişlik öncelikli okuma beş saniye veya 200.000 kayıttan sonra durur. Okunamayan dizinleri ve sembolik bağlantıları atlar. Bütçe bitince sonucun kesildiğini işaretler.
5. En az 50.000 dosya varsa veya tahmin kesildiyse saatler, bellek ve bant genişliği uyarısını okuyun. Kaynağı ayrıca kontrol ettikten sonra **Yine de senkronize et** seçeneğini açın.
6. Planlanan indirme grubunda dosya.dev bayt yazmadan önce buluttaki her yeni veya güncellenmiş dosyayı toplar. Buluttan alma ön denetimi de bulut anlık görüntüsündeki her yeni veya değişen dosyayı toplar. Bu toplam ve ek 256 MiB boş alan kalsın. Yoksa çift `Low disk space: _free_ MB free, need ~_required_ MB. Free up space to continue syncing.` kaydeder.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-modes-2026-10-10.webp"><img src="/screenshots/desktop-sync-modes-2026-10-10.webp" alt="Planlanan çiftin bulut depolaması mı, yerel disk mi, ikisini mi kullanacağını belirleyen masaüstü senkronizasyon modu seçimi." width="512" height="676" loading="lazy" decoding="async" /></a><figcaption>Senkronizasyon yönü hangi kapasitenin önemli olduğunu ve yerel indirme korumasının uygulanıp uygulanmadığını belirler. <a href="/screenshots/desktop-sync-modes-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Çift, büyük klasör onayı gerekiyorsa onaydan sonra başlar. Hedef çalışma alanında beklenen yüklemeler için yeterli görünür boş bulut kapasitesi vardır. Yalnızca yüklemede bilerek yerel boş alan denetimi yoktur.

Koruma planlanan tüm indirme kümesi veya buluttan alma anlık görüntüsü için baytlar yazılmadan önce bir kez çalışır. Bazı ağ sürücülerindeki gibi `statfs` yoksa dosya.dev denemeye izin verir. Bu yüzden harici disk izlemesi yine gerekir.

## İlgili rehberler

- [Senkronizasyon modu seçin](/desktop/sync-modes)
- [Senkronizasyon klasörü kurun](/desktop/sync-folder)
