---
{
  "articleId": "hc-cloud-import-progress",
  "locale": "tr",
  "revision": 1,
  "title": "Buluttan içe aktarmayı izleyip doğrulayın",
  "summary": "Keşfi, bayt ilerlemesini, hızı, kalan süreyi ve son bildirimleri doğru okuyun. Etkin kartlar geçmişe dönüşmediği için hedefi doğrulayın.",
  "category": "integrations",
  "articleSlug": "import-progress",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/components/cloud-import/import-progress-card.tsx, apps/web/src/stores/cloud-imports.ts, apps/web/src/components/layout/cloud-import-indicator.tsx, apps/web/src/lib/cloud-import-toasts.ts ve apps/web/src/lib/import-rate.ts üzerinden yerel koddan incelendi. “Buluttan içe aktarmayı izleyip doğrulayın” canlı davranışı denenmedi; bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-cloud-import-destination",
    "hc-cloud-import-troubleshoot",
    "hc-review-duplicates",
    "hc-storage-usage"
  ],
  "keywords": [
    "içe aktarma ilerlemesi",
    "buluttan içe aktarma işi",
    "içe aktarmayı doğrulama",
    "aktarılamayan öğe",
    "içe aktarma tamamlandı",
    "yinelenen içe aktarma",
    "dosya aktarımı"
  ],
  "sourceRevision": 6,
  "sourceHash": "9901adc85651c515f0435588a2c25fd6707fd135788b9402958f188abd04b85d"
}
---
dosya.dev, en az bir iş etkinken buluttan içe aktarma işlerini 5 saniyede bir sorgular. Ana Dosyalar sayfası tüm etkin sağlayıcıları gösterir; sağlayıcı kurulum sayfası yalnızca o sağlayıcının kartını gösterir. Kenar çubuğu halkası sayfalar arasında içe aktarmaları izler.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/import-progress-workflow-map-2026-10-14.webp" data-light-href="/screenshots/import-progress-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/import-progress-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/import-progress-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/import-progress-workflow-map-2026-10-14.webp" alt="İçe aktarmayı izleme haritası: kartı sağlayıcı ve e-postayla bulun. Keşifte hazırlık ve bulunan dosyaları, aktarımda sayıları, baytları, hızı ve kalan süreyi izleyin. Son bildirimde tamamlanan, atlanan ve tamamlanamayan sayıları saklayın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Harita, ilerleme kartını sağlayıcı ve kaynak e-postayla bulmayla başlar; son bildirimi okuyup tamamlanan, atlanan ve tamamlanamayan sayılarını saklamayla biter. <a class="workflow-map-full" href="/screenshots/import-progress-workflow-map-2026-10-14.webp" data-light-href="/screenshots/import-progress-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/import-progress-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Sayıları yorumlamadan kartı sağlayıcı etiketi ve **Kaynak: account@example.com** satırıyla bulun.
2. Keşifte **İçe aktarma hazırlanıyor. Şimdiye kadar N dosya bulundu.** mesajını ve belirsiz çubuğu okuyun; toplam ve yüzdeler henüz kesin değildir.
3. Aktarımda baytlarla birlikte **İçe aktarılıyor: X/Y dosya** bilgisini izleyin. Hız ve kalan süre tahmini iki geçerli örnek gerektirir; ilerleme durunca kaybolur.
4. 5 saniyelik sorgular için dosya.dev açık kalsın. Entegrasyonlar kenar çubuğu, boyutu bilinen etkin işlerin yüzdelerini birleştirir.
5. Son bildirimi okuyun: **İçe aktarma tamamlandı** tamamlanan, atlanan ve tamamlanamayan sayıları içerir; **İçe aktarılamadı** iş hatasını taşır, iptal bildirimi hesabı belirtir.
6. Bildirimden hemen sonra çalışma alanı kökünü açıp örnek klasör ve dosyaları doğrulayın; son durumda etkin kart kaybolur.

Yayımlanan web arayüzünde kalıcı içe aktarma geçmişi ekranı veya API’nin öğe bazında sorun listesi yoktur. Keşif baytları “şimdiye kadar bulunan” miktardır; kesin toplam değildir. Tamamlanma Dosyalar ve Fotoğraflar önbelleklerini geçersiz kılar; sağlayıcı verisini silmeden önce kaynakla hedefi yine karşılaştırmalısınız.

## Beklenen sonuç

Keşif ve aktarımı ayırt edebilir, erken sayımı kesin toplam saymaz ve son bildirimdeki sayıları kaydedebilirsiniz. Hedefteki örnekler açılır ve kaynak ağacıyla uyuşur.

## İlgili kılavuzlar

- [İçe aktarma hedefi seçin](/integrations/import-destination)
- [Buluttan içe aktarma sorunlarını giderin](/troubleshooting/cloud-imports)
- [Birebir yinelenenleri inceleyin](/files/review-duplicates)
- [Depolama kullanımını öğrenin](/uploading/storage-usage)
