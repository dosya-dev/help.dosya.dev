---
{
  "articleId": "hc-permanent-delete",
  "locale": "tr",
  "revision": 1,
  "title": "Dosyaları kalıcı olarak silin ve depolama alanı açın",
  "summary": "Silindi bölümünü inceleyip doğru dosya veya klasörleri kalıcı olarak kaldırın. Verilerinin ne zaman çalışma alanı depolama alanı kullanımından düşeceğini anlayın.",
  "category": "files",
  "articleSlug": "permanently-delete-files",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "Güncel İngilizce Deleted görünümü, web/API kaynakları ve ilgili testler 2026-10-12 tarihinde doğrulandı. Görsellerde kontrollü güncel API denemeleri ve kurmaca silinmiş öğelerle yalıtılmış yerel sahip alanı kullanıldı. İnceleme; çöp kutusu depolama notunu, satır ve toplu kalıcı silme işlemlerini, geri alınamaz onayı, kendi/herhangi dosyayı silme izinlerini, güncel sürüm ve geçmişin temizlenmesini, temizleme sonrası depolama iadesini ve sınırlı çok geçişli klasör temizlemeyi doğruladı. Üretimde öğe kalıcı silinmedi. Çok büyük etkin klasörde silme uçtan uca çalıştırılmadı.",
  "related": [
    "hc-restore-deleted",
    "hc-storage-usage",
    "hc-review-duplicates",
    "hc-version-history"
  ],
  "keywords": [
    "dosyayı kalıcı olarak silme",
    "çöp kutusunu boşaltma",
    "Silindi görünümü",
    "depolama alanı açma",
    "dosyayı temizleme",
    "klasörü temizleme",
    "geri alınamaz",
    "depolama alanı kotası"
  ],
  "sourceRevision": 1,
  "sourceHash": "2fa93f27d9e552da3e05490f84733fedec9544dcf6fca9abfe76dd75ced77b08"
}
---
İlk **Sil**, dosya veya klasörü kurtarılabilecek şekilde **Silindi** içine taşır. Orada çalışma alanı depolamasına sayılmaya devam eder. **Kalıcı olarak sil**, çöp kutusunda seçili öğeyi, kayıtlı sürümlerini ve ilgili önizleme verisini kaldırır. Bu işlem geri alınamaz.

## Başlamadan önce

- Süreci öğrenirken gözden çıkarılabilir öğeler kullanın.
- Etkin çalışma alanını doğrulayın. Her alanın kendi Silindi görünümü ve depolama toplamı vardır.
- Gereken her şeyi başlamadan geri yükleyin. Dosyanın kendisi kalıcı olarak silindikten sonra sürüm geçmişi kurtarma yolu değildir.
- Rolünüzün öğeyi silebildiğini doğrulayın. **Kendi dosyalarını sil** yüklediğiniz öğeleri veya oluşturduğunuz klasörleri, **Herhangi bir dosyayı sil** başka üyelerin öğelerini kapsar.
- Klasörün adını ve dosya sayısını dikkatle inceleyin. Kalıcı olarak silme, seçilen çöp kutusu kök klasörünü ve içindeki her şeyi kapsar.
- Yasal gereksinim, saklama veya devir koşulları varsa bağımsız kopya indirmeyi düşünün.

## Adımlar: silmeden önce Silindi bölümünü inceleyin

1. Doğru alanda **Dosyalar** açın.
2. Dosyalar kenar çubuğunda **Silindi** seçin.
3. Liste üstündeki depolama notunu okuyun: çöp kutusu öğeleri hâlâ depolamaya sayılır.
4. Öğenin adını, boyutunu, oluşturulma ve silinme tarihini, kaynağını karşılaştırın.
5. Emin değilseniz menüsünü açıp kalıcı olarak silmek yerine **Geri yükle** seçin.

<figure class="help-screenshot">
  <a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="Çöp kutusunun depolama alanına sayıldığı notunun altında kurmaca eski kampanya klasörü ve iki dosya gösteren dosya.dev Silindi görünümü." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Silindi görünümü kurtarılabilir öğeleri gösterir, geri alınamaz işlemden önce depolama alanı kuralını belirtir. Adlar ve veriler kurmaca yerel denemelerdir. <a href="/screenshots/deleted-items-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption>
</figure>

## Adımlar: tek dosya veya klasörü kalıcı olarak silin

1. Doğru öğenin üç nokta menüsünü açın veya satırına sağ tıklayın.
2. **Kalıcı olarak sil** seçin.
3. Onayı okuyun. Klasör onayı, sayı biliniyorsa içindeki dosya sayısını da belirtir.
4. Adın kaldırmak istediğiniz öğeyle eşleştiğini doğrulayın.
5. **Kalıcı olarak sil** seçin.
6. Başarı mesajını bekleyip Silindi listesinin yenilenmesine izin verin. İlk silme sürerken isteği yeniden göndermeyin.

<figure class="help-screenshot">
  <a href="/screenshots/permanent-delete-confirmation-2026-10-12.webp"><img src="/screenshots/permanent-delete-confirmation-2026-10-12.webp" alt="Kurmaca Old campaign archive.zip dosyası için geri alınamaz uyarılı dosya.dev Kalıcı olarak sil onayı." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Silme onayı tam öğe adını tekrarlar ve işlemin geri alınamayacağını belirtir. <a href="/screenshots/permanent-delete-confirmation-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption>
</figure>

## Adımlar: seçilen birkaç öğeyi kalıcı olarak silin

1. **Silindi** içinde gereken dosya ve klasörlerin onay kutularını seçin.
2. Toplu işlem çubuğundaki seçim sayısını inceleyin.
3. **Kalıcı olarak sil** seçin.
4. Onaydaki dosya ve klasör sayılarını okuyun. Seçilen klasörün içindeki her şey dahildir.
5. Silmeyi onaylayıp işlem sürerken sayfayı açık tutun.
6. Sonucu okuyun. dosya.dev başarısız, iptal edilmiş veya hâlâ boşaltılan öğe bildirirse yalnızca tamamlandı denilenleri kalıcı olarak kaldırılmış sayın.

## Beklenen sonuç

Başarıyla temizlenen dosya veya temizliği tamamlanan klasör **Silindi** içinden kaybolur. Güncel verisi ve kayıtlı sürümleri artık alanın ölçülen depolamasına sayılmaz. Başka açık bölüm önbellekteki toplamı gösteriyorsa çalışma alanı depolama özetini yenileyin.

Çok büyük klasör birkaç sınırlı geçişte boşaltılabilir. dosya.dev ilerlemeyi gösterir, kalan iş güvenle sürdürülsün diye bitmemiş klasörü Silindi içinde tutar.

## Kalıcı silme sınırları ve izin davranışı

- Kalıcı olarak silme geri alınamaz. Destek, başarılı temizlemeden sonra kurtarma sözü veremez.
- Normal Sil kotayı boşaltmaz, öğeyi Silindi içine taşır. Depolama, kalıcı olarak temizleme kayıtlı dosya satırlarını ve sürümleri kaldırınca iade edilir.
- Dosya veya klasör kilidi, gizli öğe kuralı, klasörle sınırlı rol veya sahiplik izni temizlemeyi engelleyebilir.
- Yalnızca çöp kutusu kök klasörü doğrudan kalıcı olarak silinebilir. Üst klasörüyle silinen alt öğe, o çöp kutusu kökü üzerinden işlenmelidir.
- Klasör temizleme, geri alınamaz işten önce içindeki dosya ve klasörleri kontrol eder. Kilitli alt öğe veya üyenin silemediği öğe işlemi durdurabilir.
- Büyük klasörler bilerek geçişlerle temizlenir. İptal sonraki geçişleri durdurur. Tamamlanan geçişlerin kaldırdığı dosyaları geri getirmez.
- Toplu işlem kısmen bitebilir. Kalanlar için tamamlanma mesajını ve yenilenmiş listeyi esas alın.

## Sorun giderme

**Kenar çubuğunda Silindi yok.** Rolünüzde **Kendi dosyalarını sil** veya **Herhangi bir dosyayı sil** olmayabilir. Alan sahibinden rolü incelemesini isteyin.

**Bir öğede Kalıcı olarak sil yok.** Yalnızca **Kendi dosyalarını sil** varsa öğe yüklediğiniz dosya veya oluşturduğunuz klasör olmalıdır. Kilitler ve çöp kutusu kök kuralları da işlemi sınırlayabilir.

**Klasör hâlâ boşaltılıyor diyor.** Silindi içinde bırakıp temizlemeyi sonra sürdürün. Çok büyük klasörler, tek istek süresiz çalışmasın diye sınırlandırılır.

**Bazı dosyalar kaldırıldıktan sonra işlem durdu.** İlerleme sayısını ve hatayı okuyun. Tamamlanan kaldırmalar zaten kalıcıdır. Kalanı denemeden belirtilen kilit, izin veya hizmet sorununu çözün.

**Depolama değişmemiş görünüyor.** Öğenin Silindi içinden kaybolduğunu doğrulayın. Sonra alan seçicisini veya depolama sayfasını yenileyin. Geçici silinen öğe hâlâ depolama tüketir. Bitmemiş klasörde henüz temizlenmemiş veri vardır.

**Yanlış öğeyi kalıcı olarak sildim.** Çalışan toplu veya klasör işlemi varsa durdurun, diğer kopyaları koruyun. Alan, öğe adı ve yaklaşık saatle desteğe ulaşın. Başarıyla tamamlanan kalıcı silmeden sonra kurtarma beklemeyin.

## Sık sorulan sorular

### Sil işlemi hemen depolama alanı açar mı?

Hayır. Normal Sil, öğeyi Silindi içine taşır ve verisini saymaya devam eder. Başarılı **Kalıcı olarak sil** işlemi temizlediği verinin alanını iade eder.

### Kalıcı silme geri alınabilir mi?

Hayır. Emin değilseniz onaylamadan önce öğeyi geri yükleyin.

### Önceki sürümlere ne olur?

Kalıcı dosya silme, güncel dosyayla birlikte kayıtlı sürümleri kaldırır. Sürüm geçmişi yalnızca dosya var olduğu sürece kullanılabilir.

## İlgili rehberler

- [Silinen dosya veya klasörü geri yükleyin](/files/restore-deleted)
- [Depolama alanı kullanımını ve kota denetimi hatalarını anlayın](/uploading/storage-usage)
- [Kopya silmeden birebir yinelenen dosyaları inceleyin](/files/review-duplicates)
- [Önceki dosya sürümünü geri yükleyin](/files/version-history)
