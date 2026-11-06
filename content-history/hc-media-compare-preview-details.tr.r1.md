---
{
  "articleId": "hc-media-compare-preview-details",
  "locale": "tr",
  "revision": 1,
  "title": "Önizleme üstverisini Dosya ayrıntılarıyla karşılaştırın",
  "summary": "Ad, boyut, tür ve sürümle önizlemeyi Dosya ayrıntılarıyla karşılaştırın. Çözümlenen görsel boyutunu veya süreyi yalnızca görüntüleyicinin verisi sayın.",
  "category": "files",
  "articleSlug": "media-compare-preview-details",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/mobile/src/viewer/viewerModel.ts, apps/mobile/src/viewer/stages/ImageStage.tsx, apps/mobile/src/viewer/stages/VideoStage.tsx ve apps/web/src/components/file-detail-panel.tsx üzerinden yerel kaynaklar incelendi. Üretim davranışı denenmedi. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-preview-files",
    "hc-file-details"
  ],
  "keywords": [
    "medya önizleme ayrıntılarını karşılaştırma",
    "Medya üstverisi inceleme ayrıntıları",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "da0945897711937d5402d855537db6d0bea402ada425988332ff45080909ec95"
}
---
Önizleme üstverisi ve **Dosya ayrıntıları** farklı soruları yanıtlar. Önce ortak kimlik alanlarını karşılaştırın. Ardından görselin genişlik/yüksekliğini ve süreyi etkin görüntüleyicinin çözümlediği değerler sayın.

<figure class="help-screenshot"><a href="/screenshots/media-compare-preview-details-help-workflow-2026-10-14.webp"><img src="/screenshots/media-compare-preview-details-help-workflow-2026-10-14.webp" alt="Dosyalar, önizleme üstverisi karşılaştırması, Dosya ayrıntıları doğrulaması ve yenilemeyi gösteren koyu dört adımlı akış." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Kartlar medya dosyasını açmayı, ad, kimlik, boyut, tür ve zamanı karşılaştırmayı, iki görünümü kontrol edip sonucu yeniden açmayı gösterir. <a href="/screenshots/media-compare-preview-details-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Her arayüz hangi bilgiyi sağlar?**

Dosya kaydı adı, bayt boyutunu, türü, zamanları ve sürüm bilgisini sağlar. Mobil görsel alanı, çözümlemeden sonra görselin doğal boyutlarını gösterebilir. Mobil video alanı oynatma durumu yüklenince süre ekleyebilir. Medyaya özel bu değerler dosyalar API’sinin genel alanları değildir. Tarayıcının Ayrıntılar paneli bunları garanti etmez.

## Adımlar

1. **Dosyalar** içinde doğru öğeyi seçip açmadan adını, klasörünü ve güncel sürümünü kaydedin.
2. Önizlemeyi açın. Adını, okunabilir türünü, boyutunu ve oluşturulma tarihini liste kaydıyla karşılaştırın. Eksik görsel boyutunu veya süreyi değerlendirmeden medyanın yüklenmesini bekleyin.
3. Kullanılabilir istemcide **Dosya ayrıntıları** bölümünü açın. Dosya kimliği, depolanan boyut, zamanlar ve sürümü önizlenen öğeyle karşılaştırın.
4. Görsel boyutu veya video süresini çözücü sonucu sayın. Biçim, ağ veya platform çözücüsü sağlayamazsa bulunmayabilir. Bu, tek başına dosya kaydının bozuk olduğunu kanıtlamaz.
5. Ortak alanlar uyuşmuyorsa dosya listesini yenileyip güncel sürümü yeniden açın. Yeniden adlandırma, değiştirme veya sürüm değişimi sonrası eski görünüm önceki üstveriyi gösterebilir.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Sağda Ayrıntılar paneliyle tarayıcı önizlemesinde açık Campaign overview.png." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Görsel, dosya kimliği ve depolama üstverisini karşılaştırmak için kullanılan gerçek tarayıcı önizlemesini ve Ayrıntılar düzenini gösterir. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Yaygın uyuşmazlıkları çözün**

Boyut, görselin genişlik/yüksekliği veya videonun süresi değil kayıtlı bayt sayısıdır. Oluşturulma ve değiştirilme tarihleri de farklı soruları yanıtlar. HEIC için mobil görüntüleyici üretilmiş türevi çözümleyebilir. Gösterilen boyutları asıl piksel düzeninin kanıtı saymayın.

Önizleme dosyayı yeniden yazmaz. Yanlış sürüm açıksa dosya kaydına dönüp amaçlanan sürümü bilinçli seçin. Sırf yenilemeye zorlamak için yinelenen yükleme yapmayın.

## Beklenen sonuç

Önizleme ve ayrıntılar ortak alanlarıyla aynı dosya ve güncel sürümü belirler. Görsel boyutları veya süre yalnızca ilgili görüntüleyici çözümlediğinde görünür.

## İlgili kılavuzlar

- [Dosyaları önizleyin](/files/preview-files)
- [Dosya ayrıntılarını görüntüleyin](/files/file-details)
