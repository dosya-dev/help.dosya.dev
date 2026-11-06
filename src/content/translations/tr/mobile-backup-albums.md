---
{
  "articleId": "hc-mobile-backup-albums",
  "locale": "tr",
  "revision": 1,
  "title": "Mobil yedekleme için albüm seçin",
  "summary": "Android klasörlerini veya iPhone albümlerini seçin. Sınırlı arşiv erişimini ve sonraki yedekleme taramalarına hangi medyanın gireceğini doğrulayın.",
  "category": "files",
  "articleSlug": "mobile-backup-albums",
  "status": "published",
  "lastReviewed": "2026-10-23",
  "verification": "apps/mobile/app/backup-folders.tsx ve apps/mobile/src/backup/albumDefaults.ts, scanner.ts, filters.ts, settings.ts ile ilgili birim testleri üzerinden yerel kaynakta incelendi. Bu makale revizyonu henüz üretime alınmadı.",
  "related": [
    "hc-mobile-backup-setup",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "mobil yedekleme albümleri",
    "cihaz klasörü yedekleme",
    "fotoğraf albümü seçimi",
    "bulut depolama",
    "dosya yedekleme"
  ],
  "sourceRevision": 6,
  "sourceHash": "fb3c1a875098b498fad1ab80db8ae68814f4cdac6fc8d7a4680a8465f61f6c9f"
}
---
**Cihaz klasörleri**, sonraki taramaların ele aldığı fotoğraf arşivi bölümünü daraltır. Android Camera, Screenshots, Downloads ve sohbet uygulaması klasörleri gibi medya grupları sunar. iPhone’da albümler örtüşebilir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-albums-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-albums-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-albums-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-albums-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-albums-workflow-map-2026-10-14.webp" alt="Tüm klasör kapsamını, dâhil etme listesini ve boş seçim uyarısını gösteren albüm/cihaz klasörü seçim akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fotoğraf ve videoları sonraki yedekleme taramalarına girebilecek erişilebilir kaynakları seçin. <a class="workflow-map-full" href="/screenshots/mobile-backup-albums-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-albums-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-albums-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. **Ayarlar → Yedekleme → Cihaz klasörleri** yolunu açın. Ekran arşivi okur; albüm verileri yüklenirken **Arşiviniz okunuyor…** mesajını gösterir.
2. Klasör veya albüm adlarını ve **N öğe** sayısını inceleyin. Boş kaynaklar gösterilmez. En büyükler önce gelir.
3. **Cihaz klasörleri** içinde yalnızca dâhil etmek istediğiniz kaynakları açın. Altta, erişilebilir toplamdan kaç öğenin seçildiği görünür.
4. **Tüm klasörler** için tüm anahtarları açık bırakın. Bu mod, sonradan oluşturulan Android klasörlerini ve albümleri otomatik dâhil eder.
5. Tümünü kapatırsanız boş dâhil etme listesi kaydedilir ve **Klasör seçilmediği için hiçbir şey yedeklenmeyecek. En az birini açın.** gösterilir. Yeni yükleme beklemeden önce en az bir kaynak açın.
6. Yedek sekmesine dönün. Filtre değişikliği bekleyen tarama satırlarını kaldırır ve tarama ilerleme işaretini sıfırlar. Sonraki çalışma, erişilebilir arşivi yeni seçime göre yeniden değerlendirir. Önceden kuyruğa alınmış veya yüklenmiş işler değişmez.

Yeni Android kurulumunda dosya.dev Camera veya DCIM gruplarını arar ve varsayılan olarak seçer. Tanınan kamera grubu yoksa medyayı sessizce dışlamak yerine tüm klasörlere döner ve bir kez inceleme istemi gösterir. Filtreler eklenmeden önceki kurulumlarda da siz seçene kadar geniş kapsam korunur.

iPhone’da varsayılan, erişilebilir arşivin tamamıdır. Albümler örtüşebilir. Bir öğe birden çok albüme ait olabilir veya hiçbirine ait olmayabilir. Seçili albümler taranırken çalışma başına tutulan küme aynı öğenin iki kez iletilmesini önler. Aynı fotoğrafı içeren iki albümü seçmek iki bulut kopyası oluşturmaz.

İşletim sistemi erişimi dış sınırdır. iOS sınırlı fotoğraf veya Android 14 seçili fotoğraf erişiminde **Tüm klasörler** seçilse de dosya.dev yalnızca kendisine izin verilen öğeleri listeleyebilir. Yedek sekmesi **Sınırlı fotoğraf erişimi** mesajını gösterir. Erişimi genişletmek için cihazın Ayarlar ekranını açabilir. Hiç albüm okunamazsa bu ekranda **Klasör bulunamadı. Yedeklenecekleri seçmek için fotoğraf erişimine izin verin.** yazar.

Klasör seçimi bulut yolunu belirlemez. Uygun öğeler, ayarlı her çalışma alanında yine `Mobile Backup/<device name>/Camera Roll/YYYY/MM` altına gider. Cihaz klasörünü kapsamdan çıkarmak, mevcut bulut kopyalarını veya telefondaki asılları silmez.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="iPhone Fotoğraflar veya Android MediaStore klasör seçimini denemek için mobil uygulama yükleme seçenekleri." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Albüm davranışı, yüklü iOS veya Android istemcisinin medya arşivi modeline uyar. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Yedek ekranı kapsamı, seçili ve işletim sisteminin erişime açtığı kaynakları yansıtır. Etkinleştirilmiş kaynaktaki yeni uygun öğe, izin verilen sonraki çalışmada kuyruğa girer. Yalnızca devre dışı bırakılmış kaynakta bulunan yeni öğe kapsam dışında kalır.

Sonucu eski bulut dosyalarıyla değil, yeni oluşturulmuş zararsız iki öğeyle denetleyin. Birini dâhil edilen, diğerini yalnızca dışlanan kaynağa koyun. Mevcut yüklemeler güncel seçimden bağımsız görünür kalır.

## İlgili rehberler

- [Mobil arşivi kopyalamaya başlama](/files/mobile-photo-backup)
- [Medya ve hedef kurallarını ayarlama](/files/mobile-backup-settings)
