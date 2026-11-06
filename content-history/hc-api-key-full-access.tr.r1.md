---
{
  "articleId": "hc-api-key-full-access",
  "locale": "tr",
  "revision": 1,
  "title": "Tam erişimli API anahtarını güvenle oluşturun",
  "summary": "Erişim, protokol, kaynak, kullanım ve süre kısıtlarıyla Tam erişim anahtarı oluşturun. Gereken değişikliğin çalıştığını ve sınırın korunduğunu doğrulayın.",
  "category": "developers",
  "articleSlug": "api-key-full-access",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-15 tarihinde apps/web/src/components/api-keys/create-key-dialog.tsx, apps/web/src/components/api-keys/api-keys-section.tsx, apps/web/src/lib/api-keys.ts, apps/api/src/pages/api/me/api-keys/s3-credentials.ts, apps/api/src/pages/api/me/api-keys/[id].ts, apps/api/src/lib/access/rest-scope.ts, apps/api/src/lib/kv-cache.ts, apps/api/src/lib/kv-defer.ts ve apps/api/src/middleware.ts üzerinden yerel inceleme yapıldı. Üretim durumu: yenilenen Tam erişim akışı canlı ortamda doğrulanmayı bekliyor.",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes"
  ],
  "keywords": [
    "tam erişim API anahtarı",
    "API anahtarı işlemleri",
    "dosya.dev yardım",
    "bulut depolama API"
  ],
  "sourceRevision": 5,
  "sourceHash": "0a8f282a19dc24e0e504a47534ff19d0a733fe6616060f4f491c41909529f3ee"
}
---
**Tam erişim**, anahtarın diğer koşullarla erişebildiği tüm işlem sınıflarına izin verir. Hesap üyesinin rolü ve ayarlanan tüm kısıtlamalar yine geçerlidir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-full-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-full-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-full-access-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-full-access-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-key-full-access-help-workflow-2026-10-14.webp" alt="Dört panelde Tam erişim seçilir. SFTP için IP kısıtlamasından kaçınılır, ayrı S3 erişim bilgileri açılır. Gereken işlemler sınanır. Ayarlanan sınır doğrulanır." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dört panelde Tam erişim seçilir. SFTP için IP kısıtlamasından kaçınılır, ayrı S3 erişim bilgileri açılır. Gereken işlemler sınanır. Ayarlanan sınır doğrulanır. <a class="workflow-map-full" href="/screenshots/api-key-full-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-full-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-full-access-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Tam erişim gerekip gerekmediğine karar verin

Arayüz bu izni **Hesabınızla yapabildiğiniz her işlem: okuma, yükleme, taşıma ve silme.** diye açıklar. Yeniden adlandırma, taşıma, paylaşım oluşturma veya silme gibi yönetim değişiklikleri gereken istemcide seçin. Okuma/raporlama istemcisi veya yalnız veri alan iş daha dar izin kullanmalıdır.

## Adımlar

1. **Profil → API anahtarları** açıp **Yeni API anahtarı** seçin. **Ne için kullanılacak?** alanına amaca özel ad girin.
2. **Hangi işlemleri yapabilir?** altında **Tam erişim** seçin. Devam etmeden **En geniş izinler** rozetini okuyun.
3. **Kısıtlamalar ve geçerlilik süresi** açın. Yalnız istemcinin kullandığı protokolleri seçin. Tüm hesap gerekmiyorsa tek çalışma alanıyla sınırlayın.
4. İstemciye uygunsa izin verilen IP aralıklarını, etkin saatleri, kullanım sınırlarını ve 30 veya 90 günlük geçerliliği ayarlayın. SFTP gereken anahtara IP aralığı eklemeyin.
5. **Anahtar oluştur** seçip bir kez gösterilen `dos_…` değerini saklayın. S3 için satırı genişletin. **S3 kimlik bilgileri** altında **Etkinleştir** seçin. Sınamadan önce ayrı Erişim anahtarı kimliğini, bir kez gösterilen gizli anahtarı, uç noktayı ve bölgeyi kaydedin.
6. Üretim verisine izin vermeden önce dışlanan protokol veya farklı çalışma alanı gibi bir sınırı zararsız biçimde aşmayı deneyin. Reddedildiğini doğrulayın.

## Gerçek erişim izni

Tam erişim; mevcut üye rolünü, çalışma alanı politikasını, çalışma alanı veya klasör bağını, gizli ve kilitli veriyi, protokol seçimini, IP veya zaman koşullarını, kullanım sınırlarını, plan sınırlarını veya yedek kilitlerini atlatmaz. Geçerli her kural isteği daraltır.

Klasöre bağlama yalnız WebDAV ve S3 için geçerlidir. REST yönetiminde kök klasör seçmeden çalışma alanıyla sınırlayın. IP kısıtlı anahtar SFTP kullanamaz. Ara sunucu kişinin kaynak adresini doğrulayamaz. Anahtar oluşturulduktan sonra düzenlenemez. Kısıtlama değişecekse **Ayarları çoğalt** yeni gizli anahtar oluşturur.

`dos_…` değeri yalnız **hazır** penceresinde gösterilir. S3 gizli anahtarı yalnız erişim bilgileri etkinleştirildiğinde görünür. Geçersiz kılma anahtar satırını geri alınamaz biçimde siler. REST ve S3 önbellek kayıtlarının geçersiz kılınmasını sıraya alır. Önbellekteki doğrulama en fazla beş dakika sürebilir. İstemciyi durdurun. Erişimin kesildiğini kabul etmeden önce tüm eski erişim bilgilerinin reddedildiğini doğrulayın.

## Beklenen sonuç

Anahtar, istemcinin gerektirdiği belirli yönetim değişikliğini ve okumayı tamamlar. Bilerek dışlanan çalışma alanı, protokol, kaynak veya zaman aralığı erişilemez kalır.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Tam erişimli API anahtarı oluşturma başvurusu: Get API Key ve View SDKs bağlantılı dosya.dev REST API genel bakışı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>“Tam erişimli API anahtarını güvenle oluşturun” için başvuru: Get API Key ve View SDKs bağlantılarını gösteren dosya.dev REST API genel bakış sayfası. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## İlgili rehberler

- [API anahtarı oluşturma](/developers/api-key)
- [Anahtar izin kapsamı seçme](/developers/api-key-scopes)
