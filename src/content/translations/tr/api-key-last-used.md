---
{
  "articleId": "hc-api-key-last-used",
  "locale": "tr",
  "revision": 1,
  "title": "dosya.dev API anahtarının son kullanımını inceleyin",
  "summary": "API anahtarı tablosundaki Son kullanım değerini yaklaşık etkinlik ipucu olarak istemci kanıtlarıyla karşılaştırın. Kullanılmadığı doğrulanınca geçersiz kılın.",
  "category": "developers",
  "articleSlug": "api-key-last-used",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-15 tarihinde apps/web/src/components/api-keys/api-keys-section.tsx, apps/web/src/lib/api-keys.ts, apps/api/src/middleware.ts, apps/api/src/pages/webdav/[...path].ts, apps/api/src/pages/s3/[...path].ts, apps/api/src/lib/usage-throttle.ts ve apps/api/src/lib/usage-throttle.unit.test.ts üzerinden yerel inceleme yapıldı. Üretim durumu: bu revizyonda Son kullanım gösteriminin canlı zamanlaması henüz örneklenmedi.",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes"
  ],
  "keywords": [
    "API anahtarı son kullanım",
    "API anahtarı işlemleri",
    "dosya.dev yardım",
    "bulut depolama API"
  ],
  "sourceRevision": 5,
  "sourceHash": "7c97946f6aeb8e9c69e6097af6f57aaeffb802807d6c82ac915f5128ce3ba9a7"
}
---
**Son kullanım** sütunu erişim bilgilerini düzenli gözden geçirmek içindir. Gecikmeli etkinlik ipucudur. Her isteğin denetim kaydı değildir. İstemcinin kullanımdan kalktığını kanıtlamaz.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-last-used-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-last-used-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-last-used-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-last-used-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-key-last-used-help-workflow-2026-10-14.webp" alt="Dört panelde doğru anahtar satırı bulunup ayarları genişletilir. Yaklaşık Son kullanım değeri istemci kanıtlarıyla karşılaştırılır. Yalnızca etkinlik görülmeyen gözlem süresinden sonra geçersiz kılınır." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dört panelde doğru anahtar satırı bulunup ayarları genişletilir. Yaklaşık Son kullanım değeri istemci kanıtlarıyla karşılaştırılır. Yalnız sessiz gözlem süresinden sonra geçersiz kılınır. <a class="workflow-map-full" href="/screenshots/api-key-last-used-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-last-used-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-last-used-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Tabloda ne görünür?

**Profil → API anahtarları** açın. Satırda **Ad**, **İzin**, **Protokoller**, **Erişim** ve **Son kullanım** görünür. Satırı genişletince **Oluşturulma tarihi**, **Sona erme**, **İzin verilen IP'ler**, **Etkin saatler** ve maskeli anahtar parmak izi de görünür.

`Never`, sunucuda `last_used_at` değeri olmadığını belirtir. Son kayıtlı kullanım 90 günden eskiyse özet anahtarı **En az 90 gündür kullanılmayan** diye işaretler. Hiç kullanılmamış anahtarda bunun yerine `created_at` ile karşılaştırılır.

## Adımlar

1. Ada veya maskelenmiş ön eke göre arayıp eşleşen satırı genişletin. Benzer adlı anahtarı değerlendirmeyin.
2. **İzin**, **Protokoller**, **Erişim**, **Oluşturulma tarihi**, **Sona erme** ve kısıtlama ayrıntılarını sorumlusunun tuttuğu istemci envanteriyle karşılaştırın.
3. **Son kullanım** değerini yaklaşık zaman damgası olarak okuyun. 90 günlük eskime işaretini not edin.
4. Beklenen son çağrılar için entegrasyonun kendi günlüklerini ve dosya.dev API anahtarı **Analizler** bölümünü kontrol edin. Gizli anahtarı tanılama bilgilerine kopyalamayın.
5. Önce istemcide erişim bilgisini devre dışı bırakın veya değiştirin. Sonra zamanlanmış ya da seyrek işler için uygun bir süre gözlemleyip etkinlik olmadığını doğrulayın.
6. Sorumlusu belirlendikten sonra **Geçersiz kıl** seçin. Geri alınamazlık uyarısını onaylayın. İstemcide beklenmeyen ret olup olmadığını izleyin.

## Değer neden gecikebilir?

REST, SFTP, WebDAV ve S3, `last_used_at` değerini arka planda mümkün olduğunca günceller. SFTP sınıflandırılmış ağ geçidi isteğiyle REST ara katmanına ulaşır. Kabul edilen trafik aynı anahtar alanını günceller. Her çalışan sunucu örneğinde, her anahtar için yazma en fazla 15 dakikada birdir. Bu yüzden istek başarılı olsa da gösterilen değer hemen değişmeyebilir. Ayrı örnekler kendi zaman aralıklarında yazabilir.

Tam istek geçmişi önemliyse Analizler veya uygulama kanıtlarını kullanın. Son kullanım alanı, incelenecek adayları bulmak içindir. Kullanımın olmadığını kanıtlamaz.

## Beklenen sonuç

Eski veya beklenmeyen her anahtarın sorumlusu belirlenmiştir. İstemci kanıtları vardır. Geçersiz kılınan satırlar yalnız etkin olmadığı doğrulanan veya yeni erişim bilgisine taşınan entegrasyonlara aittir.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="API anahtarı son kullanım başvurusu: Get API Key ve View SDKs bağlantılı dosya.dev REST API genel bakışı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>“dosya.dev API anahtarının son kullanımını inceleyin” için başvuru: Get API Key ve View SDKs bağlantılarını gösteren dosya.dev REST API genel bakış sayfası. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## İlgili rehberler

- [API anahtarı oluşturma](/developers/api-key)
- [Anahtar izin kapsamı seçme](/developers/api-key-scopes)
