---
{
  "articleId": "hc-api-key-protocols",
  "locale": "tr",
  "revision": 1,
  "title": "API anahtarını seçilen protokollerle sınırlayın",
  "summary": "API anahtarını seçilen REST, WebDAV, SFTP veya S3 protokolleriyle sınırlayın. İzinli ve reddedilen erişimi sınayın. Sunucunun uygulayamadığı birleşimlerden kaçının.",
  "category": "developers",
  "articleSlug": "api-key-protocols",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-15 tarihinde apps/web/src/lib/api-keys.ts, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/web/src/components/api-keys/api-keys-section.tsx, apps/api/src/pages/api/me/api-keys/s3-credentials.ts, apps/api/src/pages/webdav/[...path].ts, apps/api/src/pages/s3/[...path].ts, apps/api/src/lib/access/gate.ts, apps/api/src/lib/access/credential.ts, apps/api/src/middleware.ts, apps/ftp-server/src/access.ts ve apps/ftp-server/src/sftp.ts üzerinden yerel inceleme yapıldı. Üretim durumu: protokol uyumluluk tablosu canlı hizmette doğrulanmayı bekliyor.",
  "related": [
    "hc-api-key",
    "hc-webdav-connect",
    "hc-rclone-copy"
  ],
  "keywords": [
    "protokol kısıtlı anahtar",
    "WebDAV anahtarı",
    "S3 anahtarı",
    "SFTP anahtarı",
    "REST API anahtarı",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "a528b89d1ae7935e55e12000baaa152927711e80fad42efaf82102aff5273a89"
}
---
Protokol denetimleri, gizli anahtarın hangi ağ arayüzlerinde kabul edileceğini belirler. İzin, çalışma alanı sınırı, rol, kaynak koşulları ve kullanım sınırlarıyla birlikte uygulanır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-protocols-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-key-protocols-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-key-protocols-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-protocols-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-key-protocols-workflow-map-2026-10-14.webp" alt="Dört panelde gerekli protokoller seçilir. Ayrı S3 erişim bilgileri ve rol izni hazırlanır. İzinli protokol sınanır. Seçilmeyen protokolde JSON, DAV, S3 veya istemci reddi kontrol edilir." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dört panelde gerekli protokoller seçilir. Ayrı S3 erişim bilgileri ve rol izni hazırlanır. İzinli protokol sınanır. Seçilmeyen protokolde JSON, DAV, S3 veya istemci reddi kontrol edilir. <a class="workflow-map-full" href="/screenshots/api-key-protocols-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-key-protocols-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-key-protocols-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Kullanılabilir protokoller

**Kısıtlamalar ve geçerlilik süresi** → **Nelere erişebilsin?** altında **Tüm protokoller** veya **Yalnızca seçtiklerim** seçin. Seçilebilen protokoller **WebDAV**, **SFTP**, **S3 ağ geçidi** ve **REST API** olarak sunulur.

Protokolleri tek tek seçiyorsanız en az birini işaretleyin. Oluşturma modeli, seçim boşsa kısıtlama göndermez. Sunucu bunu tüm protokollere sınırsız erişim olarak kaydeder.

## Adımlar

1. İstemcinin kullandığı gerçek protokolü belirleyin. Ürün adından yola çıkmayın.
2. **Yeni API anahtarı** açıp en dar işlem iznini seçin. **Kısıtlamalar ve geçerlilik süresi** bölümünü genişletin.
3. **Yalnızca seçtiklerim** seçip gereken her protokolü işaretleyin. İlgisiz olanları boş bırakın.
4. Çalışma alanı sınırını inceleyin. Klasör sınırını REST veya SFTP ile birleştirmeyin. Diğer kutular seçili olsa da klasöre bağlı erişim bilgisi yalnızca WebDAV ve S3 ile kullanılabilir.
5. Anahtarı oluşturup kaydedin. S3 için ayrıca **S3 kimlik bilgileri** altında **Etkinleştir** seçin. Bir kez gösterilen Erişim anahtarı kimliği ve gizli anahtarı, uç nokta ve bölgeyle birlikte kopyalayın.
6. İşaretli bir protokolle zararsız istek yapın. Ardından işaretsiz bir protokolü sınayıp işlemin başarıyla tamamlanmadığını, o protokole özgü ret döndüğünü doğrulayın.

## Uyumluluk kuralları

Protokol seçmek okuma veya yazma izni vermez. **Salt okunur** anahtar, etkin protokolle de değişiklik yapamaz. **Yalnızca yükleme** listeleme izni kazanmaz. Mevcut rol, bu ağ geçitleri için ayrıca `access_webdav`, `access_sftp` veya `access_s3` gerektirir. REST yolları kendi rol izinlerini uygular.

Klasör sınırı yalnızca WebDAV ve S3 üzerinde uygulanır. REST veya SFTP eklemek bu birleşimi kullanılabilir hâle getirmez. S3, gösterilen `dos_…` değeriyle kimlik doğrulamaz. Ayrıca etkinleştirilen Erişim anahtarı kimliği ve Gizli erişim anahtarı gerekir. **İzin verilen IP aralıkları** olan anahtar SFTP kullanamaz. SFTP sunucusu hesap sahibi adına bağlanır. Ret mesajı kaynak adresin doğrulanamadığını açıklar. Başka protokole veya IP kısıtlamasını kaldırmaya yönlendirir.

Ret yanıtı protokole göre değişir. REST, `This API key is not permitted to use the api surface` gibi JSON döndürür. WebDAV mesaj metnini içeren DAV XML hatası döndürür. S3, XML `AccessDenied` döndürür. SFTP, REST JSON yerine istemcide kimlik doğrulama veya işlem sorunu gösterir.

Kaydedilen erişim bilgileri değiştirilemez. Protokol erişimini değiştirmek için yeni anahtar gerekir. Eski satırı geri alınamaz şekilde geçersiz kılmadan önce yeni protokolü doğrulayın.

## Beklenen sonuç

İstemcinin ihtiyaç duyduğu seçili protokollerde kimlik doğrulama çalışır. Dışlanan protokol, kendine özgü 403 yanıtı veya istemci hatası döndürür. Hiçbir seçim anahtarın işlem iznini genişletmez.

<figure class="help-screenshot"><a href="/screenshots/api-key-restrictions-2026-10-10.webp"><img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="Seçilebilir protokoller ve erişim konumu denetimleri içeren dosya.dev API anahtarı kısıtlama paneli." width="582" height="867" loading="lazy" decoding="async" /></a><figcaption>Protokolü sınırlandırmak, anahtarın yanlışlıkla başka yerde kullanılmasının etkisini azaltır. <a href="/screenshots/api-key-restrictions-2026-10-10.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## İlgili rehberler

- [API anahtarı oluşturma ve yönetme](/developers/api-key)
- [WebDAV ile bağlanma](/integrations/webdav)
- [rclone kullanma](/integrations/rclone)
