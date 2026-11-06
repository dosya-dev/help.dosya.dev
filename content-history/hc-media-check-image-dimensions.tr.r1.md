---
{
  "articleId": "hc-media-check-image-dimensions",
  "locale": "tr",
  "revision": 1,
  "title": "dosya.dev’de görsel boyutlarını kontrol edin",
  "summary": "Görsel boyutlarını mobil görüntüleyiciden okuyun. Çözümlenen boyutu sunucu üstverisinden ayırın. HEIC için türetilmiş görseli asıl pikseller saymayın.",
  "category": "files",
  "articleSlug": "media-check-image-dimensions",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/mobile/src/viewer/stages/ImageStage.tsx, apps/mobile/src/viewer/viewerModel.ts ve apps/mobile/src/viewer/imageSource.ts üzerinden yerel kaynaklar incelendi. Üretim davranışı denenmedi. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-preview-files",
    "hc-file-details"
  ],
  "keywords": [
    "medya görsel boyutlarını kontrol etme",
    "Medya üstverisi inceleme ayrıntıları",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "85954e39fac94848b819dddf4366e835e330475a5e1e826e74dba6de06b46938"
}
---
dosya.dev mobil görüntüleyici, görsel yüklendikten sonra boyutları platformun görsel çözücüsünden öğrenir. Dosyalar API’si bu gösterim için genişlik ve yükseklik saklamaz veya döndürmez.

<figure class="help-screenshot"><a href="/screenshots/media-check-image-dimensions-help-workflow-2026-10-14.webp"><img src="/screenshots/media-check-image-dimensions-help-workflow-2026-10-14.webp" alt="Dosyalar, görsel önizlemesi, gösterilen boyutlar ve yenilemeyle doğrulamayı gösteren koyu dört adımlı akış." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Akış görseli medya dosyasını açmaya, önizleme ve ayrıntıları karşılaştırmaya, gösterilen boyutları doğrulamaya ve görünümü yeniden açmaya yönlendirir. <a href="/screenshots/media-check-image-dimensions-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Güvenilir test dosyası seçin**

Asıl piksel boyutunu doğrulamanız gerekiyorsa JPEG veya PNG kullanın. Mobil görüntüleyici HEIC için üretilmiş küçük resmi gösterebilir. Bildirilen HEIC genişliği ve yüksekliği dokunulmamış asıl dosyayı değil çözümlenen türevi anlatabilir. Değeri baskı, tasarım veya adli incelemede kullanmadan önce kaynak dosyayla karşılaştırın.

## Adımlar

1. dosya.dev mobil uygulamasında **Dosyalar** bölümünü açıp amaçlanan görseli seçin. Benzer adlı türevi asıl dosya sanmamak için önce adı ve klasörü doğrulayın.
2. Görselin yüklenmesi tamamlanana kadar bekleyin. Görüntüleyici görseli ekrana sığdırır. Fotoğraf ekranı doldurmak için kırpılmaz, bütünü görünür kalır.
3. Dosya adının altındaki üstveri satırını okuyun. Çözücü doğal boyutu bildirirse dosya.dev boyut, tür ve oluşturulma tarihinin yanına **4032 x 3024** gibi değer ekler.
4. Yararlıysa cihazı döndürün veya önizlemeyi yakınlaştırın. Ekranda çizilen boyutu yeni piksel sayısı olarak yorumlamayın. Bu görünüm işlemleri dosyayı değiştirmez.
5. Kritik ölçüm için asıl dosyayı izinli istemciden indirip boyutlarını görüntüleyici sonucuyla karşılaştırın.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Campaign overview.png açık, Ayrıntılar paneli gösterilen tarayıcı görsel önizlemesi." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Bu görsel ortak önizleme çerçevesi ve Ayrıntılar panelini gösterir. Bu işte çözümlenen görsel boyutları dosya.dev mobil görüntüleyiciden okunur. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Boyutlar görünmüyorsa**

Boyut etiketi dinamiktir. Platformun görsel yükleyicisi sıfır olmayan iki değeri de verene kadar gösterilmez. Ağ, çözümleme, erişim veya desteklenmeyen biçim hatası yalnızca sunucudan gelen üstveriyi bırakabilir. Yeniden bağlanıp deneyin, dosyanın üyeden gizli veya kilitli olmadığını doğrulayın ve bilinen JPEG ya da PNG ile test edin.

Görseldeki tarayıcı görüntüleyici ortak dosya önizlemesini ve **Ayrıntılar** düzenini gösterir. Yan panel çözümlenen görsel boyutlarını değil kimlik ve depolama alanı bilgisini içerir. Bu iş için mobil görüntüleyicinin üstveri satırını kullanın.

## Beklenen sonuç

Desteklenen görsel çözümlenince mobil görüntüleyici genişliğini ve yüksekliğini piksel olarak gösterir. Görüntüleme, döndürme veya yakınlaştırma kayıtlı baytları ve sürümü değiştirmez.

## İlgili kılavuzlar

- [Dosyaları önizleyin](/files/preview-files)
- [Dosya ayrıntılarını görüntüleyin](/files/file-details)
