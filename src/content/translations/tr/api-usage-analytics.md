---
{
  "articleId": "hc-api-usage-analytics",
  "locale": "tr",
  "revision": 1,
  "title": "dosya.dev API kullanım analizini inceleyin",
  "summary": "Hesap API analizini anahtar ve zaman aralığıyla süzün. İstek ve hata toplamlarını inceleyin. REST ve S3 etkinlik günlüklerini 50 satırlık sayfalarda izleyin.",
  "category": "developers",
  "articleSlug": "api-usage-analytics",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-15 tarihinde apps/web/src/pages/api-analytics.tsx, apps/api/src/pages/api/me/api-analytics/series.ts, apps/api/src/pages/api/me/api-analytics/logs.ts ve apps/api/src/lib/api-analytics.ts üzerinden yerel inceleme yapıldı. Üretim analizleri açılmadı.",
  "related": [
    "hc-rest-api-connect",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "API kullanım analizi",
    "geliştirici işlemleri",
    "dosya.dev yardım",
    "bulut depolama API"
  ],
  "sourceRevision": 5,
  "sourceHash": "339b2dfc32758b730c5c8875a7410c25cfb5a295e33b5d8beeb4e2081eca1898"
}
---
API analizi hesap düzeyindedir. Etkin çalışma alanıyla sınırlı değildir. Profildeki API anahtarı kartında Analizler açın. Hesabınıza ait tüm anahtarları veya birini seçin.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-usage-analytics-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-usage-analytics-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-usage-analytics-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-usage-analytics-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-usage-analytics-help-workflow-2026-10-14.webp" alt="Dört panelde API analizi açılır. Hesaba ait anahtar seçilir. Zaman aralığı ve toplamlar belirlenir. Son isteklerin sayfaları izlenir." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Şema API analizi açmayı, hesaba ait anahtar seçmeyi, zaman aralığını ve toplamları belirlemeyi, son isteklerde sayfalamayı gösterir. <a class="workflow-map-full" href="/screenshots/api-usage-analytics-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-usage-analytics-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-usage-analytics-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

- Tarayıcıda oturum açın. Bu sayfa istekte API anahtarı yerine web oturumunu kullanır.
- Son etkinliğin görünmesi için bir iki dakika bekleyin.
- İnceleme aralığını seçin. 24 saat, bir saatlik gruplar kullanır. 7 gün altı saatlik, 30 gün bir günlük gruplar kullanır.

## Adımlar

1. **Profil** açıp ilgili API anahtarı kartını bulun. **Analizler** seçin. Tek anahtardan açılırsa yolda `?key=` bulunur.
2. Hesap geneli için **Tüm anahtarlar** veya hesabınıza ait tek anahtar seçin. Çalışma alanını değiştirmek hesap sahipliği filtresini değiştirmez.
3. **24sa**, **7 gün** veya **30 gün** seçin. **İstekler** ve **Hatalar** okuyun. Hatalar 400 veya üzeri durumları sayar.
4. **Zamana göre istekler** grafiğini aralığın grup boyutuyla inceleyin. Artışı tek yola bağlamadan önce yeni sürümün yayına alınma zamanıyla karşılaştırın.
5. **Son istekler** inceleyin. Satırlar **Saat**, varsa **Anahtar**, **İşlem**, **Kaynak**, **Durum**, **IP adresi**, **Ülke** ve **İstemci** gösterir. IP ayrıntılarını herkese açık destek taleplerine kopyalamayın.
6. **Devamını yükle** ile günlükten 50 satır daha alın. Seçilen anahtarı, aralığı, zaman damgalarını, durumları ve işlemleri inceleme kanıtı olarak kaydedin.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="dosya.dev API kullanım analizi için API ve SDK girişleri sunan geliştirici genel bakışı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Geliştirici genel bakışı “dosya.dev API kullanım analizini inceleyin” rehberinin API ve SDK başlangıç noktalarını sunar. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Toplamlar, zaman serisi ve sayfalı istek satırları seçilen hesap anahtarı filtresini ve aralığı yansıtır. Yeni çağrı normal bir iki dakikalık işleme gecikmesinden sonra görünebilir.

## Sorun giderme

**Sayfa `Analytics temporarily unavailable` diyor.** Arkadaki istek 502 döndürmüştür. Çalışan anahtarı yenilemeden daha sonra tekrar deneyin.

**Bir istek eksik.** İki dakika bekleyin. Anahtarın hesaba ait olduğunu doğrulayın. Aralığı genişletip daha çok satır yükleyin.

**Sayılar tek çalışma alanından farklı.** Genel bakış çalışma alanları genelinde hesaba ait anahtarları izler. O çalışma alanının kullandığı anahtarla süzün.

## İlgili rehberler

- [REST API hızlı başlangıç](/developers/rest-api-quickstart)
- [Web kancası teslimatlarını inceleme](/developers/webhook-deliveries)
