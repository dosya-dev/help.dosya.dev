---
{
  "articleId": "hc-remote-download-quota-locked",
  "locale": "tr",
  "revision": 1,
  "title": "Uzaktan indirme kota veya kilitli hedef hatalarını giderin",
  "summary": "Depolama alanı sınırı ve kilitli yedek hedefi hatalarını çözün. Tamamlanmadaki kota kontrolünü hesaba katıp yazılabilir klasörde güvenle yeniden deneyin.",
  "category": "integrations",
  "articleSlug": "remote-download-quota-locked",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "“Uzaktan indirme kota veya kilitli hedef hatalarını giderin” için yayımlanan uygulama 2026-10-14 tarihinde yerel olarak incelendi: `apps/web/src/pages/integrations/remote-download.tsx`, `apps/api/src/pages/api/remote-downloads/index.ts`, `apps/api/src/lib/remote-download/durable-object.ts`, `apps/api/src/lib/ingest/register.ts`. Üretim yüzeyi hâlâ `apps/web/src/router.tsx` ve ilgili API işleyicileri üzerinden yönlenir. Yayımlanmamış davranış anlatılmaz.",
  "related": [
    "hc-remote-download-errors",
    "hc-remote-download-start"
  ],
  "keywords": [
    "uzaktan indirme kota kilit",
    "Uzaktan indirme hata ayrıntıları",
    "dosya.dev yardım",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "c65cbcfde3b99dffc9e34324e1bb05e0fd7fe909b86be0e549c1575270e2165c"
}
---
Uzaktan indirme başlamadan ve **Finalizing** aşamasına girince depolama alanını kontrol eder. Dosya kaydında bölünmez tek işlemle yer ayırır. Aktarımda başka işin tükettiği kapasite bu yüzden sonda **Yeterli depolama alanı yok** hatası verebilir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remote-download-quota-locked-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-quota-locked-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-quota-locked-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remote-download-quota-locked-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remote-download-quota-locked-help-workflow-2026-10-14.webp" alt="Kota/kilit akışı: hedef boşluğunu iş boyutuyla karşılaştırıp diğer yüklemeleri hesaba katın. Etkin kilitli yedek ağacı dışını seçin, kilit kaydı reddeder. Kapasite/kilidi düzeltip yeni iş açın, hatalı satır sürmez. Finalizing sonrası Tamamlandı ve tam boyutu doğrulayın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Harita kota/kilit hatalarını izler: “Hedef boşluğunu iş boyutuyla karşılaştırıp diğer yüklemeleri hesaba katın.” Ardından “Etkin kilitli yedek ağacı dışını seçin, kilit kaydı reddeder.” ve “Kapasite/kilidi düzeltip yeni iş açın, hatalı satır sürmez.” Son adım “Finalizing sonrası Tamamlandı ve tam boyutu doğrulayın.” <a class="workflow-map-full" href="/screenshots/remote-download-quota-locked-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-quota-locked-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-quota-locked-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

Ayrı son kontrol WordPress yedek ağaçlarını korur. Seçilen klasör etkin yedek kilidi altındaysa satır **Hedef kilitli bir yedek** bildirir, orada dosya kaydedilmez.

## Başlamadan önce

Hedef alanı, klasörü, kaynak boyutunu ve hatalı satırın tam etiketini kaydedin. Sahibin plan sınırı, alan sınırı, dosya boyutu/uzantı politikası veya yükleme rolü isteği engelleyebilir. Uzaktan indirme tablosu depolama sınırı hatalarını **Yeterli depolama alanı yok** altında toplar.

## Adımlar

1. Hedef alanın depolama görünümünü açıp kullanılabilir kapasiteyi hatalı işin toplam baytıyla karşılaştırın. Diğer etkin yüklemelere yer bırakın.
2. Gereksiz veriyi silin veya ilgili kapasiteyi artırın. Güncel boş alan miktarı görünene kadar yenileyin.
3. Satır **Hedef kilitli bir yedek** derse yedek ağacının dışında klasör seçin veya kilidin bitmesini bekleyin. Aynı kilitli klasöre yeni işler yine hata verir.
4. **Entegrasyonlar → Uzaktan indirme** bölümüne dönün. Etkin alanı ve yazılabilirliği doğrulanmış klasörü yeniden seçin.
5. Doğrudan URL ile yeni iş gönderin. Hatalı iş sürdürülemez veya yöneltilemez. Son X yalnızca listeden kaldırır.
6. **Finalizing** bitip **Tamamlandı** olmasını bekleyin. Hatayı gizlemeden seçilen klasörde dosyanın tam bayt boyutunu doğrulayın.

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="“Uzaktan indirme kota/kilit hatalarını giderin” referansı: dosya.dev Uzaktan indirme genel bakış sayfası." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>“Uzaktan indirme kota/kilit hatalarını giderin” referansı: dosya.dev Uzaktan indirme genel bakış sayfası. <a href="/screenshots/remote-downloads-overview-2026-10-13.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Yeni iş ilk kontrolü, tamamlanma kontrolünü ve son bölünmez yer ayırmayı geçer. Dosya kilitsiz hedefe bir kez kaydedilir. Hatalı iş yalnızca kaldırılabilir geçmiş olarak kalır.

Kapasite hâlâ yeterli görünüyorsa alanın dosya boyutu/uzantı politikalarını ve üyeliğinizin yükleme izni olduğunu kontrol edin. Son satır kısa depolama etiketi kullansa da ilk API mesajı ayrıntılı kota cümlesini korur.

## İlgili rehberler

- [Uzaktan indirme sorunlarını giderin](/integrations/remote-download-errors)
- [Uzaktan indirme başlatın](/integrations/remote-download-start)
