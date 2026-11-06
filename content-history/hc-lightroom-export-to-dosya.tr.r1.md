---
{
  "articleId": "hc-lightroom-export-to-dosya",
  "locale": "tr",
  "revision": 1,
  "title": "Lightroom fotoğraflarını doğrudan dosya.dev’e aktarın",
  "summary": "Lightroom fotoğraf çıktılarını seçili dosya.dev klasörüne yükleyin. Eşzamanlılığı ve paylaşımı belirleyip sonuç kaydını ve bulut dosyalarını doğrulayın.",
  "category": "integrations",
  "articleSlug": "lightroom-export-to-dosya",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua ve apps/lightroom/dosya.lrdevplugin/DosyaUploader.lua ile karşılaştırıldı. Üretim davranışı sorgulanmadı. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-lightroom-configure-publish-service",
    "hc-upload-states"
  ],
  "keywords": [
    "Lightroom’dan dosya.dev’e dışa aktar",
    "Lightroom dışa aktarma ve arşivleme",
    "dosya.dev yardımı",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "864e01bcd51401e93bc35a26cb7fcd6632ed9ef1581db760a6fe6a96bd16b6ca"
}
---
**dosya.dev** dışa aktarma hizmeti, kalıcı Lightroom yayımlama koleksiyonu oluşturmadan JPEG çıktılarını bulut klasörüne yükler. Müşteri galerisi oluşturma kapalıyken isterseniz klasör paylaşım bağlantısı isteyebilirsiniz.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-export-to-dosya-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-export-to-dosya-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-export-to-dosya-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-export-to-dosya-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-export-to-dosya-help-workflow-2026-10-14.webp" alt="Lightroom dışa aktarmada dört adım: dosya.dev ile Export açıp bağlı alanı doğrulayın. Düz klasör yüklemesi seçin; yalnızca gerekirse paylaşım bağlantısı isteyin. Uploading X of N sayısını izleyin; Lightroom’u bitene kadar açık tutun. Sonuç kaydıyla buluttaki ad ve boyutları doğrulayın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Harita, “dosya.dev ile Export açıp bağlı çalışma alanını doğrulayın” ile başlar. “Yükleme sonuç kaydını, bulut dosyalarının adlarını ve boyutlarını karşılaştırın” ile biter. <a class="workflow-map-full" href="/screenshots/lightroom-export-to-dosya-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-export-to-dosya-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-export-to-dosya-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Lightroom’da fotoğrafları seçip **dosya.dev** hizmetiyle Export penceresini açın. Dosya çıktıları oluşturulmadan önce bağlı hesabı ve çalışma alanını doğrulayın.
2. **dosya options** altında **Upload to folder** ayarını belirleyin. Varsayılan `Lightroom Exports/<date>`, dışa aktarma başlarken tarih yer tutucusunu genişletir.
3. Düz klasör yüklemesi için **Create a client gallery from this export** kapalı kalsın. **Otherwise, create a share link for the folder** ayarını yalnızca alıcılara bağlantı gerekiyorsa açın.
4. JPEG, sRGB, boyutlandırma ve üstveri çıktısını inceleyin. **Uploads at once** için 1–4 seçin. Hizmetin varsayılanı 3’tür.
5. **Export** seçeneğini seçip `Uploading X of N (Y in flight)` durumunu izleyin. İlgisiz aynı adlı dosyaya sessizce sürüm eklenmemesi için mevcut hedef adları kontrol edilir.
6. `Uploaded N, failed N, not attempted N.` sonuç kaydını okuyun. dosya.dev hedef klasöründe adları, boyutları ve öğe sayısını dışa aktarma seçimiyle karşılaştırın.

**Ad güvenliği.** Hedef listesi alınamaz ama hata grubu durdurmazsa Lightroom, adları yalnızca geçerli grup ve bilinen galeri fotoğraflarıyla kontrol edebildiğini bildirir. Aynı adlı bulut dosyasına yeni sürüm eklenmiş olabilir.

**Yeniden deneme.** Düz dışa aktarmada **New Photos to Publish** kuyruğu yoktur. Başarısız veya denenmeyen öğelerin nedenini düzeltin. Önce bulut klasörünü kontrol edip aynı içeriği gereksiz tekrar göndermeden o asılları yeniden dışa aktarın.

## Beklenen sonuç

Başarılı her çıktı, çözümlenen dosya.dev klasöründe görünür. İstenmişse paylaşım bağlantısı oluşur. Tamamlanma sayıları, ayrıca yeniden denenecek öğeleri açıklar.

## İlgili rehberler

- [Lightroom yayımlamayı ayarlama](/integrations/lightroom-configure-publish-service)
- [Kesilen yüklemeye devam etme](/uploading/progress-and-states)
