---
{
  "articleId": "hc-api-resume-upload-session",
  "locale": "tr",
  "revision": 1,
  "title": "Kesilen API yüklemesini sürdürün",
  "summary": "Çok parçalı API yüklemesini kayıtlı parça numaralarından sürdürün. Eksikleri güvenle yeniden deneyin. Beklenen tüm 10 MiB parçalar ulaşınca tamamlayın.",
  "category": "developers",
  "articleSlug": "api-resume-upload-session",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-15 tarihinde apps/api/src/pages/api/upload/init.ts, apps/api/src/pages/api/upload/[sessionId]/status.ts, apps/api/src/pages/api/upload/[sessionId]/part/[partNumber].ts, apps/api/src/pages/api/upload/[sessionId]/complete.ts, apps/api/src/lib/upload/session-id.ts, apps/api/src/lib/upload/stale-multiparts.ts, apps/api/src/pages/api/billing/cron.ts ve apps/api/src/middleware.ts üzerinden yerel inceleme yapıldı. Üretim ortamı denenmedi.",
  "related": [
    "hc-api-upload-file",
    "hc-rest-api-connect"
  ],
  "keywords": [
    "API yükleme oturumu sürdürme",
    "REST API yükleme oturumları",
    "dosya.dev yardım",
    "bulut depolama API"
  ],
  "sourceRevision": 5,
  "sourceHash": "777de161380dbd335869eb669a81f937c8acbe93b1faa7b2e882b985891e9179"
}
---
dosya.dev, 50 MiB üzerinde çok parçalı yükleme seçer. İstemci boş olmayan küçük dosyada `force_multipart: true` ile bunu isteyebilir. Oturumlar 10 MiB parça kullanır. Ham bayt konumuyla değil yüklenen parça numarasıyla sürdürülür.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-resume-upload-session-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-resume-upload-session-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-resume-upload-session-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-resume-upload-session-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-resume-upload-session-help-workflow-2026-10-14.webp" alt="Dört panelde oturum durumu yüklenir. Eksik parça numaraları yüklenir. Tekrarlanan parça güvenle kabul edilir. Beklenen tüm parçalardan sonra tamamlanır." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Şema oturum durumunu yüklemeyi, eksik parça numaralarını göndermeyi, tekrarlanan parçayı güvenle kabul etmeyi ve tüm beklenen parçalardan sonra tamamlamayı gösterir. <a class="workflow-map-full" href="/screenshots/api-resume-upload-session-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-resume-upload-session-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-resume-upload-session-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

- Tamamlama başarılı olana kadar `session_id`, kaynak dosya, bildirilen `file_size` ve varsa içerik özetini saklayın.
- Aynı dosya.dev kullanıcısıyla aynı çalışma alanında, ilk oturum ve değişmemiş dosyayla sürdürün. Yetkili yeni API anahtarı kullanılabilir. Oturumu başlatan anahtar olması gerekmez.
- Başlamamış bekleyen oturum 10 dakika sonra temizlenebilir. 24 saat parça ulaşmayan çok parçalı iş kaldırılabilir. Depolama kovasının yedi günlük yaşam döngüsü yalnız son güvencedir. Tamamlanan veya başarısız oturum satırları yedi gün sonra silinebilir. Esas olan vaat edilen süre değil durum yanıtıdır.

## Adımlar

1. `GET /api/upload/session_id/status` çağırın. `status`, `size_bytes`, `part_size`, `total_parts`, `bytes_uploaded`, `uploaded_parts`, `has_multipart` ve varsa tamamlamanın ürettiği `file_id` değerini okuyun.
2. Durum tamamlanmışsa ve `file_id` varsa daha fazla yüklemek yerine o dosyayı doğrulayın. Etkin oturumda 1 ile `total_parts` arasındaki eksik tam sayıları hesaplayın.
3. Yerel kaynakta `(partNumber - 1) × part_size` konumuna gidin. Yalnız eksik parçaları `PUT /api/upload/session_id/part/partNumber` adresine yükleyin. Son parça 10 MiB değerinden kısa olabilir.
4. `already_uploaded: true` içeren başarılı tekrarlı parça yanıtını çoğalma değil onay sayın. Aktarım hatasından sonra durumu yeniden okuyun. Sunucu bağlantı kopmadan parçayı saklamış olabilir.
5. Yalnız durum tüm beklenen parçaları listeliyorsa `POST /api/upload/session_id/complete` gönderin. `Only N of M parts uploaded. Upload remaining parts before completing.` yazıyorsa eksik parça hesabına dönün.
6. Tamamlama yanıtındaki dosya kimliğini doğrulayın. Üstveriyi alıp son ölçülen boyutu veya ayarlanmış özeti karşılaştırın. Yerel sürdürme kaydını ancak bu doğrulamadan sonra silin.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Kesilen API yüklemesini sürdürmede API ve SDK başlangıç noktaları sunan dosya.dev geliştirici genel bakışı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Geliştirici genel bakışı “Kesilen API yüklemesini sürdürün” rehberinin API ve SDK başlangıç noktalarını sunar. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Beklenen her parça numarası durum yanıtında görünür. Tamamlama saklanan dosyanın yanıtını döndürür. Üstveri okuması bitmiş nesneyi gösterir. Kayıtlı parçayı yeniden göndermek ikinci parça eklemez.

## Sorun giderme

**Durum yok veya süresi dolmuş.** Yalnız eski oturumun artık sürdürülemediğini doğruladıktan sonra yenisini başlatın.

**Kaynak dosya yerelde değişti.** Sürdürmeyi durdurun. Bir bayt dizisinin parça numaraları başka diziyi güvenle tamamlayamaz.

**Tamamlama eksik parça bildiriyor.** `uploaded_parts` değerine güvenin. Yalnız eksik numaraları yükleyip tamamlamayı yeniden çağırın. `bytes_uploaded` değerini bayt konumundan sürdürmeye çevirmeyin.

## İlgili rehberler

- [API ile yükleme](/developers/api-upload-file)
- [REST API hızlı başlangıç](/developers/rest-api-quickstart)
