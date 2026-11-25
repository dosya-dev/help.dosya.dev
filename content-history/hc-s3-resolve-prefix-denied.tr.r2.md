---
{
  "articleId": "hc-s3-resolve-prefix-denied",
  "locale": "tr",
  "revision": 2,
  "title": "S3 önekine erişim reddediliyorsa sorunu giderin",
  "summary": "Erişimi genişletmeden kova ve göreli öneki API anahtarının çalışma alanı/kök klasörü, rol izinleri ve okuma kapsamıyla eşleştirin.",
  "category": "integrations",
  "articleSlug": "s3-resolve-prefix-denied",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "“S3 öneki için reddedilen erişimi çözme”, 2026-10-14 tarihinde yayımlanmış uygulamayla yerelde incelendi: `apps/web/src/components/api-keys/create-key-dialog.tsx`, `apps/api/src/pages/s3/[...path].ts`, `apps/api/src/lib/s3/operations/list-objects.ts`, `apps/api/src/lib/s3/operations/put-object.ts`. Üretim arayüzü `apps/web/src/router.tsx` ve ilgili API işleyicileriyle yönlendirilir. Yayımlanmamış davranış anlatılmaz.",
  "related": [
    "hc-s3-connect",
    "hc-s3-troubleshoot"
  ],
  "keywords": [
    "S3 önek erişim reddini çözme",
    "S3 uyumlu bağlantı güvenilirliği ayrıntıları",
    "dosya.dev yardımı",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "ac84db25ed4e4d886d07b3c3a16e0b189cfbc17c667201f3f4a6f15e2b76c103"
}
---
S3 erişimi; API anahtarının protokolü, izin kapsamı, çalışma alanı ve kök klasörü, kullanıcının üyelik rolü, IP/etkin saat koşulları ve kullanım sınırlarının kesişimidir. Mevcut anahtar bu kesişimi genişletmek için düzenlenemez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-resolve-prefix-denied-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-resolve-prefix-denied-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-resolve-prefix-denied-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-resolve-prefix-denied-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-resolve-prefix-denied-help-workflow-2026-10-14.webp" alt="S3 öneki erişim akışı: Kovayı anahtarın bağlı çalışma alanıyla tam wks_… kimliği üzerinden eşleştirin. İstenen anahtarı kök klasöre göre çözün. Listelemede okuma veya tam kapsam kullanın; üye rolü de okumaya izin vermeli. Geniş erişim için ayarları çoğaltın, eski anahtarı yerinde genişletmeyin." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>S3 öneki erişim reddini çözme akışı: Kovayı anahtarın bağlı çalışma alanıyla tam wks_… kimliği üzerinden eşleştirin. İstenen anahtarı kök klasöre göre çözün. Listeleme için okuma veya tam izin kapsamı kullanın. Üye rolü de okumaya izin vermeli. Daha geniş erişim için ayarları çoğaltın. Eski anahtarı yerinde genişletmeyin. <a class="workflow-map-full" href="/screenshots/s3-resolve-prefix-denied-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-resolve-prefix-denied-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-resolve-prefix-denied-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

**Profil → API anahtarları** altında anahtarı genişletin. **Protokoller**, **Çalışma alanı** ve varsa **Klasör** değerlerini okuyun. Kök klasör S3 kökü olarak sunulur. Nesne anahtarları ona görelidir.

Sık görülen retler: **This API key is pinned to a different workspace**, **This API key’s anchor folder is no longer available**, **This role cannot list files** ve **API key scope 'upload' cannot list files**.

## Adımlar

1. Ayarlı kovayı anahtarın bağlı çalışma alanı kimliğiyle karşılaştırın. Başka alan veya görünen ad kullanıyorsa istemciyi düzeltin.
2. İstenen önekten kökün üst yolunu çıkarın. Kök `Projects` ise `Projects/2026/report.pdf` değil `2026/report.pdf` isteyin.
3. Kök klasörün mevcut ve çöp dışında olduğunu doğrulayın. Üyenin güncel klasör sınırı, anahtarın kökünü hâlâ içermeli.
4. İşlemi anahtarın izin kapsamıyla eşleştirin. Listelemek için okuma/tam erişim, yeni nesne için yükleme/tam erişim kullanın.
5. Üye rolünde S3 erişimini, listelemede dosya erişimini, yazmada yükleme iznini ve eksik önek bölümlerinde klasör oluşturma iznini kontrol edin.
6. Daha geniş erişim gerekliyse **Ayarları çoğalt** kullanın. Gereken en dar yeni çalışma alanı veya klasör sınırını seçin. S3 erişim bilgisi oluşturup etkinleştirin. Eski anahtarı geçersiz kılmadan yeniden deneyin.

<figure class="help-screenshot"><a href="/screenshots/developer-s3-overview-2026-10-13.webp"><img src="/screenshots/developer-s3-overview-2026-10-13.webp" alt="S3 öneki erişim reddi örneği: dosya.dev S3 uyumlu erişim genel görünümü." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>S3 öneki erişim reddi örneği: dosya.dev S3 uyumlu erişim genel görünümü. <a href="/screenshots/developer-s3-overview-2026-10-13.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

İstemci izinli çalışma alanı alt ağacında çalışır, üstüne erişim kazanmaz. Farklı kök için yeni anahtar gerekir. dosya.dev anahtarları düzenlenebilir erişim yerine oluşturma ve geçersiz kılma mantığıyla çalışır.

Yalnızca yazma gerekiyorsa listeleme reddedilse de yalnızca yükleme anahtarı doğru olabilir. Sırf doğrulamak için anahtarı genişletmeyin. Oluşan nesneyi web uygulamasından veya okuma izni olan başka kimlikle doğrulayın.

## İlgili kılavuzlar

- [S3 uyumlu araçlarla bağlanma](/integrations/s3-connect)
- [S3 erişim sorunlarını giderme](/troubleshooting/s3)
