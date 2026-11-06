---
{
  "articleId": "hc-remote-download-destination",
  "locale": "tr",
  "revision": 1,
  "title": "Uzaktan indirme için klasör seçin",
  "summary": "Etkin alanda Ana klasör veya izinli klasör seçin. İndirmeden önce seçici sonucunu doğrulayın, biten dosyayı o hedefte bulun.",
  "category": "integrations",
  "articleSlug": "remote-download-destination",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "“Uzaktan indirme için klasör seçin” için yayımlanan uygulama 2026-10-14 tarihinde yerel olarak incelendi: `apps/web/src/pages/integrations/remote-download.tsx`, `apps/api/src/pages/api/remote-downloads/index.ts`, `apps/api/src/lib/ingest/register.ts`. Üretim yüzeyi hâlâ `apps/web/src/router.tsx` ve ilgili API işleyicileri üzerinden yönlenir. Yayımlanmamış davranış anlatılmaz.",
  "related": [
    "hc-remote-download",
    "hc-storage-usage"
  ],
  "keywords": [
    "uzaktan indirme hedefi",
    "Uzaktan indirme işlemleri",
    "dosya.dev yardım",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "36589b3ee2acbc6108763cd63edecb70cd6b32fbd2f3245ffa28baa8f5367a46"
}
---
Uzaktan indirme etkin alana, **Ana klasör** veya **Klasöre indir** üzerinden seçilen mevcut tek klasöre gönderilir. **Dosyayı getir** başarılı olunca hedef işe sabitlenir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remote-download-destination-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-destination-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-destination-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remote-download-destination-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remote-download-destination-help-workflow-2026-10-14.webp" alt="Klasör seçme akışı: girmeden önce alıcı alana geçin, baytların sahibi olmasını doğrulayın. Hedef klasörü seçip URL yanındaki adı doğrulayın. Alanla klasörü karşılaştırın, ikisi doğruysa gönderin. Tamamlandı sonrası hedefi açıp bayt boyutunu kaynakla karşılaştırın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Harita uzaktan indirmeye klasör seçmeyi izler: “Girmeden önce alıcı alana geçin, baytların sahibi olmasını doğrulayın.” Ardından “Hedef klasörü seçip URL yanındaki adı doğrulayın.” ve “Alanla klasörü karşılaştırın, ikisi doğruysa gönderin.” Son adım “Tamamlandı sonrası hedefi açıp bayt boyutunu kaynakla karşılaştırın.” <a class="workflow-map-full" href="/screenshots/remote-download-destination-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-destination-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-destination-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

Alan rolünüz dosya yüklemeye izin vermelidir. Klasörle sınırlı üye otomatik o alt ağaçla sınırlanır. Bu üyelikte Ana klasör seçmek gerçek alan kökü yerine üyenin sabitlendiği klasöre yönlenir.

Klasör seçtikten sonra alan değiştirmek formda eski klasör adını bırakabilir. API bunu **Folder not found in this workspace** ile reddeder. Her alan değişiminden sonra hedefi yeniden seçin.

## Adımlar

1. **Entegrasyonlar → Uzaktan indirme** açmadan indirilen baytların sahibi olacak alana geçin.
2. Başlangıç etiketi **Ana klasör** olan klasör düğmesini seçin. **Klasöre indir** penceresinde yalnızca izinli ağaca göz atın.
3. Amaçlanan klasörü vurgulayıp **Seç** seçin. URL yanındaki **Ana klasör** yerine adının geldiğini doğrulayın.
4. Doğrudan HTTPS dosya URL adresini yapıştırın. Etkin alanla görünen klasörü birlikte yeniden kontrol edip **Dosyayı getir** seçin.
5. **İndirme başlatıldı** görünsün. Kuyruk satırının adını ve toplam baytını not edin. Sunucu indirirken sayfa kapanabilir.
6. Rozet **Tamamlandı** olunca seçili klasörü açıp kayıtlı bayt boyutunu doğrulayın. Ad varsa `report (2).pdf` gibi sayısal ek arayın.

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="“Uzaktan indirme için klasör seçin” referansı: dosya.dev Uzaktan indirme genel bakış sayfası." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>“Uzaktan indirme için klasör seçin” referansı: dosya.dev Uzaktan indirme genel bakış sayfası. <a href="/screenshots/remote-downloads-overview-2026-10-13.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Bitmiş dosya gönderimde kaydedilen klasöre eklenir. Aynı adlı dosya korunur. İçe aktarılan dosya yeni sürüm oluşturmaz; adına sayısal ek eklenir. Yükleme politikası, depolama alanı kotası ve yedek kilitleri sunucu tarafı alımda geçerlidir.

Klasör taşındıysa, çöpe gittiyse veya başka alandaysa geçerli hedef seçip yeni iş oluşturun. Mevcut iş gönderimden sonra başka hedefe yöneltilemez.

## İlgili rehberler

- [Uzak URL adresinden indirin](/integrations/remote-download)
- [Depolama alanı sınırlarını anlayın](/uploading/storage-usage)
