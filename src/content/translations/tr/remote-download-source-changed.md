---
{
  "articleId": "hc-remote-download-source-changed",
  "locale": "tr",
  "revision": 1,
  "title": "Uzak kaynak dosyası değiştiğinde yeniden deneyin",
  "summary": "dosya.dev uzunluk veya doğrulayıcı değişimini algılayınca değişken kaynak URL adresini değiştirin. Yeni iş başlatıp dosyayı sıfırdan doğrulayın.",
  "category": "integrations",
  "articleSlug": "remote-download-source-changed",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "“Uzak kaynak dosyası değiştiğinde yeniden deneyin” için yayımlanan uygulama 2026-10-14 tarihinde yerel olarak incelendi: `apps/web/src/pages/integrations/remote-download.tsx`, `apps/api/src/lib/remote-download/chunks.ts`, `apps/api/src/lib/remote-download/durable-object.ts`. Üretim yüzeyi hâlâ `apps/web/src/router.tsx` ve ilgili API işleyicileri üzerinden yönlenir. Yayımlanmamış davranış anlatılmaz.",
  "related": [
    "hc-remote-download-errors",
    "hc-remote-download-start"
  ],
  "keywords": [
    "uzaktan indirme kaynak değişti",
    "Uzaktan indirme hata ayrıntıları",
    "dosya.dev yardım",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "4655b68664fc2589958d315d03eb0868d03d65fe8c8bb493955f2e2d965cd455"
}
---
dosya.dev aktarımdan önce kaynağı sınar, bitene kadar aynı nesneyi bekler. Aralık işi güçlü ETag değerini `If-Range` ile gönderir. `206` beklenirken `200` yanıtı, doğrulayıcının artık eşleşmediğini kanıtlar. Akış kipi de alınan bayt sayısını sınanan boyutla karşılaştırır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remote-download-source-changed-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-source-changed-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-source-changed-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remote-download-source-changed-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remote-download-source-changed-help-workflow-2026-10-14.webp" alt="Kaynak değişimi akışı: beklenen boyut/ilerlemeyi kaydedip hatalı satırı kanıt tutun. Değişken son dosya yerine sabit sürüm URL alın. Değişmiş kısım sürmez, sıfırıncı bayttan yeni aktarım başlatın. Boyutu son kaynakla karşılaştırıp ancak bayt eşleşince temizleyin." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Harita kaynak değişiminden sonra yeniden denemeyi izler: “Beklenen boyut/ilerlemeyi kaydedip hatalı satırı kanıt tutun.” Ardından “Değişken son dosya yerine sabit sürüm URL alın.” ve “Değişmiş kısım sürmez, sıfırıncı bayttan yeni aktarım başlatın.” Son adım “Boyutu son kaynakla karşılaştırıp ancak bayt eşleşince temizleyin.” <a class="workflow-map-full" href="/screenshots/remote-download-source-changed-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-source-changed-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-source-changed-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

**Kaynak sunucudaki dosya değişti** son durumdur. dosya.dev kısmi nesneyi temizler. İki sürümün baytlarını karıştırarak devam etmez.

Sağlayıcı aynı adresin arkasında içeriği yeniden üretirse imzalı URL de değişken olabilir. Sabit sürüm URL adresini veya içeriği tüm aktarım boyunca değişmeyecek yeni dışa aktarımı seçin.

## Adımlar

1. Hatalı satırın adını, beklenen toplamı ve ilerlemeyi kaydedin. Kaynağı kontrol ederken görünür tutun.
2. Kaynak sahibine, dosya.dev işi başladıktan sonra nesnenin değiştirilip değiştirilmediğini, yeniden üretilip üretilmediğini, kesilip kesilmediğini veya hâlâ yüklenip yüklenmediğini sorun.
3. Kaynak dosyayı oluşturmayı bitirin. Değişken uç noktayı kullanmak yerine son sürüme bağlı yeni genel HTTPS URL alın.
4. URL adresini özel olarak deneyin. İki istekte bildirilen toplam aynı kalsın. Aralık destekli kaynak toplam ve güçlü ETag ile `206` döndürmelidir.
5. Amaçlanan klasöre yeni Uzaktan indirme işi başlatın. Hatalı satırda kısmi veriden yeniden başlatma denetimi yoktur.
6. **Tamamlandı** görünsün. Kayıtlı bayt boyutunu son kaynakla karşılaştırın. Ancak sonra son X ile eski satırı kaldırın.

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="“Uzak kaynak dosyası değiştiğinde yeniden deneyin” referansı: dosya.dev Uzaktan indirme genel bakış sayfası." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>“Uzak kaynak dosyası değiştiğinde yeniden deneyin” referansı: dosya.dev Uzaktan indirme genel bakış sayfası. <a href="/screenshots/remote-downloads-overview-2026-10-13.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Yeni aktarım sıfırıncı bayttan başlar, tek kaynak sürümünden tamamlanır. Değişen işin kısmi baytları dosya.dev dosyası olmaz.

Sağlayıcı aynı URL içeriğini sürekli değiştiriyorsa bitmiş nesneyi yerele indirip dosya.dev üzerinden yükleyin. Kararsız adresle başlatılan yeni uzak iş aynı hatayla sonuçlanabilir.

## İlgili rehberler

- [Uzaktan indirme sorunlarını giderin](/integrations/remote-download-errors)
- [Uzaktan indirme başlatın](/integrations/remote-download-start)
