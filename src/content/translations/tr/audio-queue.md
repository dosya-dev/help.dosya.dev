---
{
  "articleId": "hc-audio-queue",
  "locale": "tr",
  "revision": 1,
  "title": "Ses oynatma kuyruğunu yönetin",
  "summary": "dosya.dev web ve mobil ses kuyruklarını, sıralarını ve mobildeki 500 parça sınırını öğrenin. Parça çözülemediğinde veya yüklenemediğinde oynatmayı düzeltin.",
  "category": "files",
  "articleSlug": "audio-queue",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/components/audio/audio-player.tsx, apps/web/src/components/audio/queue-panel.tsx, apps/mobile/src/player/queue.ts ve apps/mobile/src/player/controller.ts üzerinden yerel doğrulama yapıldı. Üretim ortamında oynatma denenmedi ve işlem yapılmadı.",
  "related": [
    "hc-media-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "ses kuyruğu",
    "medya ve belge önizlemeleri",
    "dosya.dev yardım",
    "bulut depolama",
    "dosya yönetimi"
  ],
  "sourceRevision": 6,
  "sourceHash": "b63a223d0885d06aff148ec93e8551f5669c31b4c62733a314c50abc106ac9de"
}
---
Web görüntüleyicisi **Sıradakiler** listesini, yüklediği dosya listesinde zaten bulunan ses dosyalarından oluşturur. Mobil uygulama aynı klasör, filtre ve sıralamayla kalan sayfaları alabilir. Ancak oynatılabilir 500 parçada durur.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-queue-workflow-map-2026-10-14.webp" data-light-href="/screenshots/audio-queue-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/audio-queue-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-queue-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-queue-workflow-map-2026-10-14.webp" alt="Sıradakiler sırasını, etkin parça göstergesini, doğrudan satır seçimini, parça atlama kontrollerini ve mobil kuyruk sınırını gösteren ses kuyruğu akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Önce görünen sırayı inceleyin. Ardından bir satır seçin veya Önceki parça ve Sonraki parça ile kuyrukta ilerlemeyi deneyin. <a class="workflow-map-full" href="/screenshots/audio-queue-workflow-map-2026-10-14.webp" data-light-href="/screenshots/audio-queue-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/audio-queue-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

- Amaçlanan klasörden kısıtlanmamış bir ses dosyası açın. Mobil uygulama kilit modu **none** olmayan dosyaları kuyruğa almaz. Kilitli ses dosyaları, kilit açıldıktan sonra ayrı bir satır içi oynatıcıyla açılabilir.
- Mobil uygulamada mevcut Dosyalar sıralamasını ve filtresini denetleyin. Kuyruk, sonraki sayfaları alırken bu sırayı korur.
- Web uygulaması **Sıradakiler** için henüz görülmeyen liste sayfalarını almaz. Mevcut görüntüleyici dosya kümesinde bulunmayan parça, klasörün başka yerinde bulunduğu için kendiliğinden eklenmez.

## Adımlar

1. Ses önizlemesini başlatıp **Sıradakiler** bölümünü bulun. Sayı, mevcut görüntüleyicide aynı listedeki kullanılabilir ses dosyalarının sayısıdır.
2. Etkin satırı bulun. Sıra numarasının yerinde üç çubuk görünür. Oynatırken çubuklar hareket eder, duraklatıldığında sabit kalır.
3. Doğrudan o parçaya gitmek için başka satır seçin. Oynatıcı kaynağı, etiketler, dalga biçimi, döngü durumu ve etkin sıra seçilen dosyaya göre güncellenir.
4. Bir sonraki satıra geçmek için **Sonraki parça** kullanın. Parça normal biçimde bittiğinde web uygulaması da sonraki satıra geçer. Son kayıtta kontrol devre dışıdır.
5. **Önceki parça** kullanın. Oynatma mevcut parçada 3 saniyeyi geçtiyse 0 konumundan yeniden başlar. 3 saniye veya daha azsa önceki satır seçilir. Kuyruğun başında kontrol devre dışıdır.
6. Mobilde **Karıştır** yalnız mevcut parçadan sonraki parçaları karıştırır ve özgün sırayı geri getirebilir. **Tekrarla** kapalı, kuyruk, parça sırasıyla değişir. Klasörde uygun 500 parçadan fazlası varsa **Kuyruk 500 parçayla sınırlandı.** mesajı görünür.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Web ses kuyruğunun aynı listedeki parçaları aldığı dosya listesini temsil eden dosya.dev medya görüntüleyicisi." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Web kuyruğu, açık görüntüleyicide tutulan aynı listedeki ses dosyalarını izler. Buluttaki nesneleri taşımaz veya çoğaltmaz. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Web uygulamasının mevcut sınırları ve düzeltme

Web **Sıradakiler** listesi salt okunurdur. Satır seçmek oynatmayı değiştirir. Ancak sürükleyerek sıralama veya kaldırma komutu yoktur. Görünen **Kuyruğu karıştır** ve **Kuyruğu tekrarla** düğmelerinin web oynatıcısında şu anda değişiklik işleyicisi yoktur. Bu iki düğmenin sırayı değiştirdiğini varsaymak yerine satırları ve atlama kontrollerini kullanarak sırayı doğrulayın.

Web uygulaması **Bu tarayıcı bu ses biçimini çözümleyemiyor. Dosyayı indirip başka bir uygulamada oynatın.** mesajını gösterirse kuyruk korunur. Ancak o parça tarayıcıda oynatılamaz. İndirmek ayrı bir yerel kopya oluşturur. Kuyruk işlemleri bulut dosyalarını taşımaz, kopyalamaz, yeniden adlandırmaz veya silmez. Web kuyruğu oynatma listesi olarak saklanmaz, yeniden oluşturulur.

## Beklenen sonuç

Vurgulanan satır duyulan parçayla eşleşir. Doğrudan seçim ve atlama kontrolleri görünen sırayı izler. Mobil kuyruklar 500 öğede durur. Bulut dosyaları özgün klasörlerinde kalır.

## İlgili kılavuzlar

- [Medya önizleme kontrolleri](/files/media-preview-controls)
- [Dosyaları önizleyin](/files/preview-files)