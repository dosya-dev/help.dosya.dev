---
{
  "articleId": "hc-pdf-preview",
  "locale": "tr",
  "revision": 1,
  "title": "dosya.dev üzerinde PDF önizleyin",
  "summary": "PDF’yi parçalar hâlinde yükleyin, sayfalarda gezinin, yakınlaştırın, arayın ve yazdırın. Bozuk veya desteklenmeyen belgeyi dosyayı düzenlemeden ele alın.",
  "category": "files",
  "articleSlug": "pdf-preview",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/components/pdf-viewer/pdf-viewer.tsx, apps/web/src/components/pdf-viewer/pdf-toolbar.tsx, apps/web/src/lib/use-pdf-find.ts ve apps/web/src/components/pdf-viewer/pdf-viewer.test.tsx kaynakları yerel olarak doğrulandı. Üretimde PDF iletimi sınanmadı veya işlem yapılmadı.",
  "related": [
    "hc-media-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "PDF önizleme",
    "medya ve belge önizlemeleri",
    "dosya.dev yardım",
    "bulut depolama",
    "dosya yönetimi"
  ],
  "sourceRevision": 6,
  "sourceHash": "2816d9a27e8ce4e171b909a34d17706a9a1fb764a533a54c4e2e9fd1ec74248d"
}
---
dosya.dev web PDF görüntüleyicisi, kayıtlı PDF’yi kimliği doğrulanmış aralık istekleriyle okur. 1 MiB parçalar ister ve tüm dosyayı önceden almayı kapatır. Büyük belgenin ilk sayfası, her bayt indirilmeden görünebilir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/pdf-preview-workflow-map-2026-10-14.webp" data-light-href="/screenshots/pdf-preview-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/pdf-preview-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/pdf-preview-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/pdf-preview-workflow-map-2026-10-14.webp" alt="Küçük resim kenar çubuğu, sayfa alanı, yakınlaştırma menüsü, arama, yazdırma ve indirmeyle kurtarmayı gösteren web PDF önizleme akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Belgenin kapaktan ötesinin yüklendiğini doğrulamak için sayfa toplamını ve sonraki sayfalardan birini kontrol edin. <a class="workflow-map-full" href="/screenshots/pdf-preview-workflow-map-2026-10-14.webp" data-light-href="/screenshots/pdf-preview-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/pdf-preview-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

- **Dosyalar** içinden PDF açıp adını, boyutunu ve seçilen sürümü doğrulayın. PDF bileşeni dosya veya sürüm değişince sayfa ve yakınlaştırmayı sıfırlar.
- Veri istemeden tam kilitli dosyanın kilidini açın. Çalışma alanı üyeliği, klasör kapsamı, gizli dosya kuralları ve okuma erişimi geçerlidir.
- Etkileşimli form, betik, imza ve tam yazdırma rengi özel PDF uygulamasından farklı davranabilir. Bunlar belirleyiciyse özgün dosyayı indirin.

## Adımlar

1. Yükleme simgesinin kaybolmasını bekleyip araç çubuğunda **1 / _toplam_** sayfasını doğrulayın.
2. **Sayfa numarası** alanına sayı girip Enter tuşuna basın veya alandan çıkın. dosya.dev baştaki tam sayıyı okur. `2.9` sayfa 2’ye gider. Sonuç 1 ile son sayfa arasına sınırlandırılır. Başında tam sayı olmayan girdi mevcut sayfaya döner.
3. Küçük resimler için **Kenar çubuğunu aç/kapat** seçin. Tarayıcı bu tercihi sonraki PDF’ler için **dosya:pdf-sidebar** altında saklar.
4. **Uzaklaştır**, **Büyütme ayarları** veya **Yakınlaştır** kullanın. Menüde **Genişliğe sığdır**, **Sayfaya sığdır**, %50, %75, %100, %125, %150 ve %200 bulunur. Adımlar %300’e kadar sürebilir.
5. Metin için **Ara** seçip eşleşmelerde ilerleyin. Kaydırmak sayfa alanını günceller. Belleği sınırlamak için yalnızca mevcut sayfa ve her iki yanındaki ikişer sayfanın çizim yüzeyi etkin tutulur.
6. Diğer işlerinizi kaydettikten sonra **Yazdır** seçin. dosya.dev tarayıcı yazdırma kutusunu açmadan her sayfayı 2 ölçeğinde geçici görsele işler. Uzun belgelerde zaman ve bellek gerektirebilir.
7. Önizleme yeterince doğru değilse özgün PDF’yi kaydetmek için başlıktaki **İndir** kullanın.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Belgeyi incelerken PDF dosyasının kimliğinin ve bilgi panelinin nerede görünür kaldığını gösteren dosya.dev görüntüleyici düzeni." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Ortak görüntüleyici, PDF denetimlerinin çevresinde dosya adını, sürüm bilgisini ve indirme erişimini korur. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Sorun giderme

**Bu PDF görüntülenemedi** ardından **Dosya bozuk olabilir veya desteklenmeyen özellikler içerebilir.**, PDF.js’in belgeyi açamadığını belirtir. **İndir** seçip değişmemiş özgün dosyayı başka okuyucuda sınayın. Sonraki parçalar gerektiğinde alındığından yavaş ilk sayfa bozulma değil ağ gecikmesi olabilir.

Yazdırma istemcide işleme yapar, buluttaki dosyayı güncellemez. Arama, sayfa atlama, kenar çubuğu ve yakınlaştırma da kayıtlı PDF ve sürüm geçmişini değiştirmez.

## Beklenen sonuç

Araç çubuğu doğru sayfa sayısını gösterir, gezinme istenen sayfaya ulaşır. Yakınlaştırma veya arama yalnızca görüntüleyiciyi günceller. Hatalarda bulutta veri oluşturmadan veya değiştirmeden özgün dosyayı indirme seçeneği sunulur.

## İlgili rehberler

- [Medya önizleme denetimleri](/files/media-preview-controls)
- [Dosya önizleyin](/files/preview-files)
