---
{
  "articleId": "hc-api-key-folder",
  "locale": "tr",
  "revision": 3,
  "title": "API anahtarını çalışma alanındaki bir klasörle sınırlayın",
  "summary": "WebDAV veya S3 erişimini tek klasöre bağlayıp görünen alt ağacı doğrulayın. Kök klasörü çöpe taşımanın veya kalıcı olarak silmenin etkisini öğrenin.",
  "category": "developers",
  "articleSlug": "api-key-folder-access",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-15 tarihinde apps/api/src/pages/webdav/[...path].ts, apps/api/src/pages/webdav/[...path].anchor-homes.unit.test.ts, apps/api/src/pages/s3/[...path].ts, apps/api/src/pages/s3/[...path].unit.test.ts, apps/api/src/pages/api/me/api-keys/s3-credentials.ts, apps/api/src/lib/access/gate.ts, apps/api/src/middleware.ts, apps/api/src/lib/access/folder-scoped-keys.ts, apps/ftp-server/src/sftp.ts ve apps/web/src/components/api-keys/api-keys-section.tsx üzerinden yerel inceleme yapıldı. Üretim durumu: kök klasör davranışı yayımdan sonra canlı ortamda yeniden kontrol edilmeli.",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes",
    "hc-workspace-folder-access"
  ],
  "keywords": [
    "klasör kapsamlı API anahtarı",
    "çalışma alanı anahtarı",
    "kök klasör",
    "kısıtlı erişim bilgisi",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "ec9e9d1aaa4740e5769171a4bfb75305bc80a2b3cc5a8cec62661e2a179c6404"
}
---
Kök klasör seçmek, o klasör ve alt öğelerini erişim bilgisinin görünür kökü yapar. Bu kısıtlama WebDAV ve S3 ağ geçitlerinde uygulanır. REST veya SFTP üzerinde uygulanmaz.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-folder-access-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-key-folder-access-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-key-folder-access-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-folder-access-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-key-folder-access-workflow-map-2026-10-14.webp" alt="Dört panelde kök klasör seçilir. WebDAV veya bir kez gösterilen S3 erişim bilgileri hazırlanır. Protokolün rol izni kontrol edilir. Kardeş klasör yolu reddedilir." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dört panelde kök klasör seçilir. WebDAV veya bir kez gösterilen S3 erişim bilgileri hazırlanır. Protokolün rol izni kontrol edilir. Kardeş klasör yolu reddedilir. <a class="workflow-map-full" href="/screenshots/api-key-folder-access-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-key-folder-access-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-key-folder-access-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Desteklenen birleşim

**Profil → API anahtarları** açıp **Yeni API anahtarı** seçin. **Kısıtlamalar ve geçerlilik süresi** bölümünü genişletin. **Nelere erişebilsin?** altında çalışma alanını seçip **Klasör seç…** kullanın. Seçicinin başlığı **Anahtarı bir klasörle sınırla**, onay seçeneği **Klasör seç** olarak görünür.

Protokoller altında **WebDAV** veya **S3 ağ geçidi** seçin. Çalışma alanı rolü WebDAV için `access_webdav`, S3 için `access_s3` içermelidir. Normal REST, `This API key is anchored at a folder and can only be used over WebDAV or the S3 gateway` içeren JSON döndürür. SFTP istemcisi ise ağ geçidi kimlik doğrulama veya istek hatasını bildirir.

## Adımlar

1. Geçici bir çalışma alanı ağacı hazırlayın. Hedef kök klasöre bir dosya, kardeş klasöre başka dosya koyun.
2. Anahtar penceresinde gereken işlem iznini seçin. Çalışma alanıyla sınırlayın. **Klasör seç…** ile kök klasörü seçip WebDAV veya S3 izni verin.
3. WebDAV için `dos_…` gizli anahtarını oluşturun. S3 için kaydedilen anahtarı genişletin. **S3 kimlik bilgileri** altında **Etkinleştir** seçin. Bir kez gösterilen **Erişim anahtarı kimliği**, **Gizli erişim anahtarı**, **Uç nokta** ve **Bölge** bilgilerini kopyalayın.
4. Üye rolünde ilgili protokol izni olduğunu doğrulayın. WebDAV sürücüsünü bağlayın veya S3 çalışma alanına erişin. Görünen kökün seçilen klasörden başlamasını doğrulayın.
5. Seçilen anahtar iznine göre o alt ağaçtaki izinli test öğesini okuyun veya yazın.
6. Kardeş klasör yolunu isteyip reddedildiğini doğrulayın. Sınırı kaydettikten sonra geçici anahtarı geçersiz kılın.

## Kök klasörün yaşam döngüsü

Kapsam, protokol, mevcut üye rolü, kilitler ve diğer anahtar koşulları uygulanmaya devam eder. WebDAV `This API key is not permitted to use WebDAV` veya `This role is not permitted to use WebDAV` gibi metin döndürür. S3 eşdeğer ağ geçidi veya rol mesajını içeren XML `AccessDenied` döndürür. Üyenin kendi klasör sınırı erişim bilgisini daha da daraltabilir. Uyumsuz birleşim `This API key is anchored outside your permitted folder` döndürür.

Kök klasör çöpe taşındığında WebDAV ve S3, `This API key's anchor folder is no longer available` yanıtını verir. Klasörü geri yüklemek kimliğini yeniden kullanılabilir yapabilir. Kök klasörü veya onu içeren alt ağacı kalıcı olarak silmek oraya bağlı tüm anahtarları siler. REST/S3 kimlik doğrulama önbelleklerini temizler. Anahtarların kaldırılması geri alınamaz.

Mevcut kök klasörü taşımak veya yeniden adlandırmak saklanan klasör kimliğini korur. İstemciler yeni kapsamlı anahtar almak yerine aynı alt ağacı yeni yerinde veya adıyla görür.

## Beklenen sonuç

Protokol kökü seçilen klasörü ve alt öğelerini gösterir. Kardeş klasör verisine erişilemez. Kök klasör çöpe taşındığında veya kalıcı olarak silindiğinde erişim genişlemez; erişim isteği reddedilir.

<figure class="help-screenshot"><a href="/screenshots/api-key-restrictions-2026-10-10.webp"><img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="Çalışma alanı, klasör ve protokol sınırları için dosya.dev API anahtarı kısıtlamaları." width="582" height="867" loading="lazy" decoding="async" /></a><figcaption>Kök klasörü uygun işlem izniyle birlikte kullanın. <a href="/screenshots/api-key-restrictions-2026-10-10.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## İlgili rehberler

- [API anahtarı oluşturun ve yönetin](/developers/api-key)
- [Anahtar izni seçme](/developers/api-key-scopes)
- [Üyeyi bir klasörle sınırlama](/workspaces/folder-access)
