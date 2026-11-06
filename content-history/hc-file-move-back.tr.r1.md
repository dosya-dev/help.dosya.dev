---
{
  "articleId": "hc-file-move-back",
  "locale": "tr",
  "revision": 1,
  "title": "Yanlış klasöre taşınan dosyayı geri taşıyın",
  "summary": "İlk klasör hâlâ varsa, erişim kurallarına uyuyor ve aynı adla çakışma yoksa dosyayı geri taşıyın. Sonra tek öğeyi doğrulayın.",
  "category": "files",
  "articleSlug": "file-move-back",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/files.tsx, apps/web/src/components/folder-picker-dialog.tsx ve apps/api/src/pages/api/files/[id]/move.ts ile incelendi. Üretimde taşıma yapılmadı.",
  "related": [
    "hc-move-rename",
    "hc-copy-file"
  ],
  "keywords": [
    "dosyayı geri taşıma",
    "Dosya taşıma ve kopyalama önlemleri",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "c70099ddaf7687a826631d6e416f8fa4be03e6d8829a9430f3449e801693ddf9"
}
---
dosya.dev’de otomatik geri alma veya taşıma geçmişi denetimi yoktur. Yalnızca eski klasörü biliyorsanız ve bu klasör hâlâ geçerli bir hedefse geri taşıyabilirsiniz.

<figure class="help-screenshot"><a href="/screenshots/file-move-back-help-workflow-2026-10-14.webp"><img src="/screenshots/file-move-back-help-workflow-2026-10-14.webp" alt="Mevcut konumu kontrol etme, Taşı’yı seçme, ilk klasörü seçme ve kopya oluşmadan geri döndüğünü doğrulamanın dört adımlı haritası." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Harita, dosya taşımasını tersine çevirmek için elle kurtarma yolunu gösterir. <a href="/screenshots/file-move-back-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Geri taşıma neyi korur?** Kimlik, baytlar, sürümler ve depolama kullanımı korunur. Klasör referansı tekrar değişir. Kimlikle çözülen yorum ve bağlantılar aynı öğeye ait kalır.

## Adımlar

1. Güvenilir kayıt veya iş arkadaşından ilk klasörü öğrenin. **Bilgileri göster**, gezinti yolu ve ayrıntılar geçmiş yolu değil mevcut konumu gösterir.
2. **Dosyalar** bölümünde taşınmış öğenin menüsünden **Taşıma hedefi seç…** seçeneğini seçin.
3. **Klasöre taşı** içinde **Klasör arayın…**, genişleyen ağaç veya **Kök** ile eski klasörü seçin. Arama, yazdıktan sonra yaklaşık 250 ms bekler.
4. Adını ve üst yolunu doğrulayıp **Taşı** düğmesine basın. Başarı bildirimi **Taşındı — Dosya taşındı.** olur.
5. İlk klasörde beklenen ad/kimlikle yalnızca bir dosya olduğunu doğrulayın. Ara klasöre dönüp orada olmadığını kontrol edin.

<figure class="help-screenshot"><a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="Kök, klasör ağacı, Klasör arayın, Projects içinde yeni klasör, İptal ve Taşı seçenekli Klasöre taşı seçicisi." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Görsel, elle geri taşırken eski klasörü seçme denetimlerini gösterir. <a href="/screenshots/move-file-picker-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Geri taşıma reddedilirse.** Hedef aynı çalışma alanında mevcut, görünür ve kilitsiz olmalıdır. `upload_files` gerekir. Sınırlandırılmış üyede kaynak ve hedef atanmış kök klasörün alt ağacında olmalıdır. Aynı ad `A file with this name already exists in the target folder`, mevcut klasörü seçmek `File is already in this folder` döndürür. Web bunları **Taşınamadı. — Dosya taşınamadı.** olarak özetler.

**Korunan içerik.** Kilitli kaynak veya üst klasör engeller. Mevcut kilitli WordPress yedeği, koruma bitene kadar taşımanın iki tarafında da kullanılamaz. İkinci dosya ve ek depolama kabul edilmiyorsa **Kopyala** işlemini sessizce alternatif olarak kullanmayın.

## Beklenen sonuç

Mevcut kimlik ilk klasörde bir kez görünür; ara klasörde görünmez. Baytlar, sürümler, yorumlar ve depolama kullanımı korunur.

## İlgili kılavuzlar

- [Genel taşıma ve adlandırma denetimlerini kullanın](/files/move-and-rename)
- [İki bağımsız öğe gerekiyorsa kopyalayın](/files/copy-file)
