---
{
  "articleId": "hc-api-stream-download",
  "locale": "tr",
  "revision": 1,
  "title": "API indirmesini veri akışıyla diske kaydedin",
  "summary": "API anahtarını iletmeden dosya.dev indirme yönlendirmesini izleyin. Depolama baytlarını akışla diske yazın. Dosyayı üstveriyle doğrulayın.",
  "category": "developers",
  "articleSlug": "api-stream-download",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-15 tarihinde apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/pages/api/files/[id]/download.ts, apps/api/src/pages/api/files/[id]/download-url.ts, apps/api/src/pages/api/files/[id]/raw.ts ve apps/api/src/lib/download-ttl.ts üzerinden yerel inceleme yapıldı. Üretim ortamından indirme yapılmadı.",
  "related": [
    "hc-api-list-files",
    "hc-api-errors-pagination"
  ],
  "keywords": [
    "API veri akışıyla indirme",
    "REST API okuma akışları",
    "dosya.dev yardım",
    "bulut depolama API"
  ],
  "sourceRevision": 5,
  "sourceHash": "95d99f815c9dac9ded90c7251be6e135ec444f65be10a3e511bcd0ce67e8d2af"
}
---
Standart indirme yolu isteğe izin verip beş dakikalık imzalı depolama URL adresine HTTP 302 döndürür. Ham yol dosya.dev üzerinde kalır, bayt aralıklarını destekler. Kuralları farklıdır. 302 yanıtı kendi başına dosya akışı değildir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-stream-download-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-stream-download-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-stream-download-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-stream-download-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-stream-download-help-workflow-2026-10-14.webp" alt="Dört panelde dosya üstverisi kaydedilir. Erişim denetimli 302 URL adresi alınır. dosya.dev erişim bilgisi olmadan akış indirilir. Bayt sayısı doğrulanır." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Şema dosya üstverisini kaydetmeyi, erişim denetimli 302 adresini almayı, dosya.dev erişim bilgisi olmadan akış indirmeyi ve bayt sayısını doğrulamayı gösterir. <a class="workflow-map-full" href="/screenshots/api-stream-download-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-stream-download-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-stream-download-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

- Okuma kapsamlı API anahtarı yeterlidir. Çalışma alanı rolü dosya sayfasını açabilmeli, `download_files` içermelidir.
- Dosya kimliğini bilin. Eski sürüm için `version=N` ekleyin. `ut=token` yalnız akışınız kilit açma belirteci aldıysa eklenir.
- Geçici yerel yola yazın. Kesilen yanıt sağlam dosyanın yerine geçmesin.

## Adımlar

1. Önce üstveriyi alıp beklenen ad ve boyutu kaydedin. Seçilen sürüm veya kilit açma bağlamı istenenden farklıysa işi reddedin.
2. Otomatik yönlendirme izlemeden `GET /api/files/file_id/download` isteyin. 302 doğrulayıp `Location` okuyun. İmzalı URL normalde 300 saniye sonra sona erer.
3. `Location` adresini `Authorization` veya dosya.dev API anahtarı olmadan ayrı istekte açın. Nesnenin tamamını arabelleğe almak yerine yanıt parçalarını geçici dosyaya yazın.
4. Alternatif olarak `GET /api/files/file_id/download-url` çağırın. JSON yanıtı `url`, `size`, `name` ve `region` içerir. İstenen TTL varsayılanı 300 saniye, üst sınırı 3600 olur.
5. Sürdürülebilir bayt aktarımı için `Range: bytes=start-` ile `GET /api/files/file_id/raw` kullanın. 206 ve `Accept-Ranges` bekleyin. Nesne dışındaki aralık 416 döndürür.
6. Akış kapanınca yazılan baytları üstveri veya download-url `size` değeriyle karşılaştırın. Geçici dosyayı yalnız doğruladıktan sonra hedef ada taşıyın.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="API veri akışını diske yazmak için API ve SDK başlangıç noktaları sunan dosya.dev geliştirici genel bakışı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Geliştirici genel bakışı “API indirmesini akışla diske kaydedin” rehberinin API ve SDK başlangıç noktalarını sunar. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

İstemci tam nesneyi API erişim bilgisini depolama sunucusuna açıklamadan saklar. Tam indirme beklenen bayt sayısıyla eşleşir. Sürdürülen ham istek doğru kalan aralığı döndürür.

## Sorun giderme

**İlk yanıt 302.** Standart yolun başarı yanıtıdır. `Location` adresini erişim bilgisi içermeyen istekle izleyin.

**İmzalı URL süresi doldu.** Yeniden yetkilendirdikten sonra yeni URL isteyin. Sorgu metnini düzenlemeyin.

**Ham istek 416 döndürüyor.** Yerel kısmi dosyanın boyutunu güncel uzak dosya boyutuyla karşılaştırın. Kısmi dosya boyutu aşıyorsa veya başka sürüme aitse baştan başlayın.

## İlgili rehberler

- [API ile dosya listeleme](/developers/api-list-files)
- [API hatalarını yönetme](/developers/api-errors-pagination)
