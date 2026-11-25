---
{
  "articleId": "hc-api-key-revoke",
  "locale": "tr",
  "revision": 3,
  "title": "API anahtarını geçersiz kılın ve yenisiyle değiştirin",
  "summary": "API anahtarını adı ve önekiyle belirleyin. Olayın gerektirdiği sırayla yenisini hazırlayıp eskisini geçersiz kılın. Eski gizli anahtarın reddedildiğini doğrulayın.",
  "category": "developers",
  "articleSlug": "revoke-api-key",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/components/api-keys/api-keys-section.tsx, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/api/src/pages/api/me/api-keys/[id].ts, apps/api/src/lib/api-key-limits.ts, apps/api/src/lib/api-key-auth.ts, apps/api/src/lib/kv-cache.ts, apps/api/src/lib/kv-defer.ts kaynakları yerelde incelendi. “API anahtarını geçersiz kılma ve değiştirme” üretim ortamında denenmedi. Bu sürüm yayımlanmayı bekliyor.",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes",
    "hc-suspicious-activity"
  ],
  "keywords": [
    "API anahtarını geçersiz kılma",
    "anahtar yenileme",
    "erişim bilgilerini değiştirme",
    "sızan belirteç",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "5a31bf75dcd441e7a00a5ba1a6d47d1884c4c4350cc4dc495d7a4d115b54c2ae"
}
---
Bir API anahtarını geçersiz kılmak, hesap parolasını, tarayıcı oturumlarını ve diğer anahtarları değiştirmeden o erişim bilgisini geçersiz yapar. Süreklilik veya erişimi hemen durdurma ihtiyacına göre değiştirme sırasını seçin.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/revoke-api-key-workflow-map-2026-10-14.webp" data-light-href="/screenshots/revoke-api-key-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/revoke-api-key-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/revoke-api-key-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/revoke-api-key-workflow-map-2026-10-14.webp" alt="Dört panel: API anahtarını eşleştirme, yenisini hazırlama, geri alınamaz geçersiz kılmayı başlatma ve reddi doğrulamadan önce beş dakika tanıma." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dört panel: API anahtarını eşleştirme, yenisini hazırlama, geri alınamaz geçersiz kılmayı başlatma ve reddi doğrulamadan önce beş dakika tanıma. <a class="workflow-map-full" href="/screenshots/revoke-api-key-workflow-map-2026-10-14.webp" data-light-href="/screenshots/revoke-api-key-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/revoke-api-key-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

1. **Profil → API anahtarları** açın. İstemcinin açıklayıcı adı veya görünen `dos_····` önekiyle arayıp satırı genişletin. İşlemden önce **İzin**, **Protokoller**, **Erişim**, **Oluşturulma tarihi**, **Sona erme** ve **Son kullanım** değerlerini karşılaştırın.
2. Anahtarı kullanan istemciyi veya zamanlanmış işi durdurun. WordPress dışındaki anahtarda **Ayarları çoğalt** seçip dar izinli yeni anahtar oluşturun. Bir kez gösterilen gizli anahtarı kopyalayıp istemciyi güncelleyin. Eskiyi geçersiz kılmadan önce izin verilen ve reddedilen birer işlemle doğrulayın. `wp_site` satırında **Ayarları çoğalt** yoktur. Siteyi WordPress eklentisinden yeniden bağlayın.
3. Sızıntı şüphesinde iki anahtarı birlikte kullanmayın. Önce sızan anahtarı geçersiz kılın ve geçici kesintiyi kabul edin. Yeni anahtarda **Salt okunur**, **Yalnızca yükleme** veya **Tam erişim**, seçili protokoller, çalışma alanı/klasör erişimi, IP aralıkları, etkin saatler ve geçerlilik süresi belirlenebilir.
4. Doğru satırda **Geçersiz kıl** seçin. **_name_ geçersiz kılınsın mı?** iletişim kutusunda `Anything still using it stops working immediately. This can't be undone.` uyarısını okuyup **Geçersiz kıl** seçin. Satır kalıcı olarak silinir. Önbellekteki yetkilendirme arayüz onayından sonra kısa süre geçerli kalabilir.
5. **Anahtar geçersiz kılındı** ve `Anything still using them will be refused from now on.` mesajlarını kontrol edin. dosya.dev API anahtarı ve bağlı S3 erişim anahtarı önbelleklerini geçersiz kılmayı başlatır. Başka bir yalıtılmış çalışma örneği veya uç önbellek, kayıt süresi dolana kadar yetkilendirmeyi kullanabilir.
6. En uzun API anahtarı önbelleği için beş dakikaya kadar süre tanıyarak eski gizli anahtarla zararsız istekler gönderin. Kimlik doğrulama reddedilene kadar doğrulayın. Bu sırada eski istemci kapalı kalsın. Ardından yalnızca denenmiş yeni anahtarla sürdürün.

Ücretsiz hesapta üç API anahtarı bulunabilir. Kişi başına mutlak sınır 20’dir. Oluşturulan anahtar düzenlenemez. `wp_site` anahtarını geçersiz kılmak, tek erişim bilgisi olduğu için o WordPress sitesinin bağlantısını da keser.

<figure class="help-screenshot"><a href="/screenshots/api-key-listed-2026-10-10.webp"><img src="/screenshots/api-key-listed-2026-10-10.webp" alt="Geçersiz kılınacak anahtarı belirlemek için adlandırılmış erişim bilgileri ve yönetim kontrolleriyle dosya.dev API anahtarı listesi." width="1160" height="750" loading="lazy" decoding="async" /></a><figcaption>Sızan veya kullanım dışı istemciyi tam olarak belirleyip geçersiz kılabilmek için açıklayıcı adlar kullanın. <a href="/screenshots/api-key-listed-2026-10-10.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Eski satır **API anahtarları** listesinden çıkar. Önbellek geçersiz kılma başlar ve eski gizli anahtar beş dakika içinde reddedilir. Olağan değiştirmede yeni anahtar yalnızca kopyalanan kısıtlamaları taşır ve sınır testini geçer. Acil yenilemede, ret doğrulanana kadar eski istemci kapalı kalır.

**Geçersiz kılınamadı.** sonucu belirsiz bırakır. Listeyi yenileyin. Satır duruyorsa istemciyi durdurup yeniden deneyin. Yoksa gereksiz yeni anahtarlar oluşturmak yerine eski gizli anahtarı test edin.

**Yeni anahtar oluşturulamıyor.** dosya.dev `The free plan allows 3 API keys. Delete one or upgrade for more.` bildirirse kullanılmayan anahtarı kaldırın veya planı yükseltin. Genel sınır hatası `Maximum of 20 API keys reached` şeklindedir.

## İlgili kılavuzlar

- [API anahtarı oluşturma ve yönetme](/developers/api-key)
- [Anahtar izni seçme](/developers/api-key-scopes)
- [Şüpheli etkinliğe müdahale etme](/account/suspicious-activity)
