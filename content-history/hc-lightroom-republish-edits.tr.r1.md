---
{
  "articleId": "hc-lightroom-republish-edits",
  "locale": "tr",
  "revision": 1,
  "title": "Lightroom düzenlemelerini yinelenen galeri öğesi olmadan yayımlayın",
  "summary": "Değişen Lightroom fotoğrafını mevcut dosya.dev dosyasının yeni sürümü olarak yayımlayın. Galerideki yerini koruyup yinelenen öğe oluşmadığını doğrulayın.",
  "category": "integrations",
  "articleSlug": "lightroom-republish-edits",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/lightroom/dosya.lrdevplugin/DosyaUploader.lua ve apps/lightroom/tests/publish_test.lua üzerinden yerel kaynak incelemesi yapıldı. Yeniden yayımlama kaynak kod testlerinde doğrulandı. Üretimde yayımlama yapılmadı.",
  "related": [
    "hc-lightroom-connect-catalog",
    "hc-create-link"
  ],
  "keywords": [
    "Lightroom düzenlemelerini yeniden yayımla",
    "Lightroom galeri yayımlama",
    "dosya.dev yardımı",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "373b43e4e0cc2d760d49df796b2cc519d01d5b182dddb97628fdd6dcd5cc62ae"
}
---
Lightroom’da yeniden yayımlama, düzenlenmiş çıktıyı mevcut dosya.dev `file_id` değerine gönderir. dosya.dev o dosyaya yeni sürüm kaydeder. Sunucudaki adını koruyup yinelenen öğe eklemek yerine galeri öğesini yerinde bırakır.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-republish-edits-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-republish-edits-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-republish-edits-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-republish-edits-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-republish-edits-help-workflow-2026-10-14.webp" alt="Koleksiyonu açan, değişen fotoğrafı yayımlayan, galeride tek öğe olduğunu kontrol eden ve yayımlama özetini okuyan dört adım." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Koleksiyonu açan, değişen fotoğrafı yayımlayan, galeride tek öğe olduğunu kontrol eden ve yayımlama özetini okuyan dört adım. <a class="workflow-map-full" href="/screenshots/lightroom-republish-edits-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-republish-edits-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-republish-edits-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Lightroom Classic’te yayımlama koleksiyonunu açın. Düzenlenmiş fotoğrafın **Modified Photos to Re-Publish** altında göründüğünü doğrulayın.
2. Koleksiyonun uzak galeri kimliğinin ve fotoğrafın yayımlanmış uzak dosya bağlantısının hâlâ bulunduğunu kontrol edin. Eksik veya taşınmış uzak dosyada yeni yüklemeyle kurtarma yolu izlenir.
3. Değişen fotoğrafı seçip **Publish** komutunu kullanın. **Publishing … photos to dosya** oluşturulan ve süren işleri bildirirken Lightroom’u açık tutun.
4. Fotoğrafın **Modified Photos to Re-Publish** bölümünden çıkmasını bekleyin. Ağ denemeleri tükenen art arda üç fotoğraf, sonrakileri durdurup kalanların denenmediğini bildirir.
5. Galeride fotoğrafın önceki yerinde bir kez göründüğünü doğrulayın. dosya.dev’de aynı dosya kimliği için **Sürümler** bölümünü inceleyin. En yeni baytların düzenlemeyi içerdiğini doğrulayın.
6. **dosya** özetini okuyun. Başarısız veya denenmeyen fotoğraflar **Modified Photos to Re-Publish** veya **New Photos to Publish** altında kalır. Tekrar Publish ile denenebilir.

Yeniden yayımlama, geçmişi silerek dosyanın üzerine yazmaz. Mevcut dosya yeni sürüm alır. Dışa aktarma adlandırma şablonu artık başka ad önerse bile kayıtlı ad korunur. Asıl dosya.dev dosyası silinmiş veya galeri klasörü dışına taşınmışsa eklenti galeriye yeni dosya yükleyip eski öğe referansını değiştirir.


<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="Yinelenen öğe olmadan Lightroom düzenlemelerini yeniden yayımlama referansı: kamera diyaframı çizimli Lightroom Classic entegrasyonu başlık kartı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Yinelenen galeri öğesi olmadan Lightroom düzenlemelerini yeniden yayımlama referansı: kamera diyaframı çizimli Lightroom Classic entegrasyonu başlık kartı. <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Lightroom fotoğrafını tek galeri öğesi temsil eder. dosya.dev dosyası hâlâ mevcutsa aynı kimliği korur. Güncel sürüm yeni çıktıyı içerir. Önceki saklanan sürümler, çalışma alanı geçmiş ilkesine tabidir ve depolama alanı kullanmaya devam eder.

**A file with this name already exists in this folder** için adı başka görünür veya gizli dosyanın kullanıp kullanmadığını inceleyin. Eklenti, yeni fotoğrafı ilgisiz dosyanın sürümüne dönüştürmez. Yalnızca gerçekten yeni yüklemede ad eki kullanabilir.

## İlgili rehberler

- [Lightroom kataloğunu bağlama](/integrations/lightroom-connect-catalog)
- [Paylaşım bağlantısı oluşturma](/sharing/create-link)
