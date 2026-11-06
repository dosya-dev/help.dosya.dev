---
{
  "articleId": "hc-copy-file",
  "locale": "tr",
  "revision": 1,
  "title": "Dosyayı başka klasöre kopyalayın",
  "summary": "dosya.dev dosyasını başka klasöre kopyalayın. Tam kopya boyutunda depolamayı hesaba katın; ad, izin, kilit, kota veya Live Photo hatalarını çözün.",
  "category": "files",
  "articleSlug": "copy-file",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/pages/files.tsx, apps/mobile/app/pick-destination.tsx, apps/mobile/src/files/mutations.ts, apps/desktop/src/renderer/pages/FileBrowserPage.tsx, apps/api/src/pages/api/files/[id]/copy.ts ve çakışma, kota, hedef, üstveri testleriyle yerelde incelendi. Bu belge güncellemesinde üretim davranışı test edilmedi.",
  "related": [
    "hc-preview-files",
    "hc-organize-files"
  ],
  "keywords": [
    "dosya kopyalama",
    "dosya ayrıntıları ve kopyalama",
    "dosya.dev yardım",
    "bulut depolama",
    "dosya yönetimi"
  ],
  "sourceRevision": 6,
  "sourceHash": "4572b08a139be1e58006cfb0d21c60a44ae55868f4b24647ac6afc4510af8e13"
}
---
Kopyalama aynı çalışma alanında yeni dosya kimliği ve ikinci kayıtlı nesne oluşturur. Kaynak değişmez; depolama kullanımı tam kaynak bayt boyutu kadar artar.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/copy-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/copy-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/copy-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/copy-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/copy-file-workflow-map-2026-10-14.webp" alt="Kaynak dosya, hedef seçimi, depolama ayırma ve iki bağımsız dosya satırıyla dosya.dev kopyalama akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Başarılı kopya bağımsız hedef satırını eklemeden tam bir dosya daha depolama alanı ayırır. <a class="workflow-map-full" href="/screenshots/copy-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/copy-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/copy-file-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

- Kopyalamak `upload_files`, kaynak çalışma alanı üyeliği ve klasör kısıtı içinde kaynak/hedef erişimi gerektirir.
- Kendi kilidi olan dosya kopyalanamaz. Üst klasörün tam kilidi de kaynaktan kopyalamayı engelleyebilir. Kilitli WordPress yedeğinden dışarı kopyalanabilir; korunan yedeğin içine kopyalanamaz.
- Kotayı ve erişim bilgisine özel en büyük dosya boyutunu kontrol edin. Kopya yeni dosya oluşturma sayılır; baytlar taşınmadan reddedilebilir.
- Belirlenen kopya adının bulunmadığı hedef seçin. Mevcut dosyanın üzerine asla yazılmaz.

## Adımlar

1. Platform yolunu seçin:
   - Mobilde dosya işlemlerinden **Kopyasını yap**, ardından **Kopyala…** içinde hedefi seçip **Buraya kopyala** düğmesine basın.
   - Masaüstünde **Kopyalama hedefi seç…**, **Kopyalama: “filename”** içinde klasörü seçip **Buraya kopyala** düğmesine basın.
   - Web’de **Kopyala** açık klasöre hemen kopya ekler. Başka yere koymak için önce kopyalayıp yeni satırda **Taşıma hedefi seç…** kullanın.
2. Başka hedefte klasörün mevcut ve aynı çalışma alanında olduğunu doğrulayın.
3. Bir kez gönderip **Kopyalandı**, **Kopyalandı** veya **Bu klasöre bir kopya eklendi.** bildirimini bekleyin.
4. Hedefte ad, boyut ve içeriği kaynakla karşılaştırın.
5. Kaynağın kaldığını doğrulayın. İki satır artık bağımsız adlandırılabilir, taşınabilir, paylaşılabilir, sürümlendirilebilir veya silinebilir.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Kaynak ayrıntılarını yeni hedef kopyayla karşılaştırmak için dosya.dev dosya önizlemesi." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>İçerik ve bayt boyutunu eşleştirin. Sonra ayrı kimlik ve konumlarla kaynağı kopyadan ayırın. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Hedefte başka dosya satırı ve nesne vardır. Başka klasöre kopya kaynak adını korur. Ad belirtilmeden aynı yere kopya **Copy of filename** olur. İçerik özeti ve kaynak zamanları korunur; paylaşımlar ve sonraki değişiklikler iki dosyayı bağlamaz.

## Sorun giderme

- **“You don’t have permission to copy files.”** Rolde `upload_files` yoktur.
- **“A file with this name already exists in the target folder.”** Mevcut öğeyi adlandırın/taşıyın veya başka hedef seçin. Aynı yere tekrar kopya, mevcut **Copy of …** satırıyla çakışabilir.
- **“Target folder not found.”** Seçiciyi yenileyin. Klasör silinmiş, gizli, eski veya çalışma alanı dışında olabilir.
- **Depolama veya en büyük dosya boyutu reddi.** Alan açın, izin varsa çalışma alanı tahsisini artırın veya tek dosya sınırı kaynak boyutuna uyan erişim bilgisi kullanın.
- **Live Photo uyarısı yalnızca fotoğrafın kopyalandığını söylüyor.** Web/masaüstü video için ikinci istek gönderir. Bu ikinci istek hata verdiğinde fotoğraf zaten kopyalanmıştır. Yeniden denemeden eksik kopyayı silin veya videoyu ayrı kopyalayın.
- **“Source file not found in storage.”** Üstveri vardır ama kayıtlı nesne okunamamıştır. Tekrar denemek eksik baytları onarmaz. Sağlam sürümü geri yükleyin veya destekle görüşün.

## İlgili kılavuzlar

- [Dosyaları önizleyin](/files/preview-files)
- [Dosyaları düzenleyin](/files/organize-files)
