---
{
  "articleId": "hc-n8n-create-credential",
  "locale": "tr",
  "revision": 1,
  "title": "n8n’de dosya.dev erişim bilgisi oluşturun",
  "summary": "Tam erişimli ayrı bir REST anahtarı oluşturun, tek sefer gösterilen gizli değerini n8n’e kaydedin ve parolanızı açığa çıkarmadan erişim bilgisi hatalarını giderin.",
  "category": "integrations",
  "articleSlug": "n8n-create-credential",
  "status": "published",
  "lastReviewed": "2026-10-14",
  "verification": "2026-10-14 tarihinde apps/n8n/credentials/DosyaApi.credentials.ts; apps/n8n/nodes/Dosya/transport.ts; apps/n8n/test/package.test.mts; apps/n8n/test/transport.test.mts; apps/n8n/README.md; apps/web/src/components/api-keys/create-key-dialog.tsx; apps/web/src/components/api-keys/api-keys-section.tsx; apps/api/src/pages/api/me/api-keys/index.ts; apps/api/src/pages/api/me/api-keys/[id].ts; apps/api/src/pages/api/me/api-keys/index.refusal.unit.test.ts; apps/api/src/lib/api-key-limits.ts ve apps/api/src/lib/kv-cache.ts kaynakları yerel olarak incelendi. Taklit paket testleri, erişim bilgisi sözleşmeleri ve geçersiz kılma önbelleğinin davranışı kontrol edildi. Anahtar oluşturulmadı ve üretim API çağrılmadı.",
  "related": [
    "hc-zapier-connect",
    "hc-n8n-connect"
  ],
  "keywords": [
    "n8n erişim bilgisi oluşturma",
    "Zapier ve n8n otomasyonu",
    "dosya.dev yardım",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "2fc96c4d0239d32c1e9e72775f082d00afc00e288f48fc955a0f0368c60c4bef"
}
---
dosya.dev düğümünün tek zorunlu erişim bilgisi alanı **API Key** alanıdır. Alan, `dos_…` belirtecini parola değeri olarak saklar, `Authorization: Bearer` olarak yalnızca `https://api.dosya.dev` adresine gönderir ve `GET /api/me` ile sınar.

<figure class="help-screenshot"><a href="/screenshots/n8n-create-credential-help-workflow-2026-10-14.webp"><img src="/screenshots/n8n-create-credential-help-workflow-2026-10-14.webp" alt="Ayrı bir dosya.dev REST anahtarının oluşturulmasından n8n’de dosya.dev API erişim bilgisi olarak kaydedilip sınanmasına uzanan iş akışı." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Anahtarı dosya.dev üzerinde oluşturun, yalnızca bir kez gösterilen değerini alın ve n8n erişim bilgisindeki tek gizli değer alanına yapıştırın. <a href="/screenshots/n8n-create-credential-help-workflow-2026-10-14.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Erişim bilgisini oluşturmadan önce

- Önce `n8n-nodes-dosya` topluluk düğümünü kurun veya seçin. Depodaki paket sürümü **0.1.1**, n8n **2.42** (`n8n-workflow` 2.42.4) ve Node.js **22** ile derlenip test edilmiştir.
- Anahtarı değiştirdiğinizde başka bir aracın çalışmasının kesilmemesi için n8n adına ayrı bir anahtar kullanın. Ücretsiz plan kullanıcı başına **3** API anahtarına izin verir. Genel üst sınır **20** anahtardır. Süresi dolan anahtarlar, geçersiz kılınana kadar bu sayıya dahildir.
- Belirteci oluşturmadan önce n8n’in şifreli erişim bilgisi deposunu hazırlayın. dosya.dev, API anahtarının tamamını yalnızca bir kez gösterir.
- Mevcut düğüm, tüm işlemleri için **Tam erişim** gerektirir. Salt okunur anahtarla kimlik doğrulanabilir ancak erişim bilgisi denetiminden geçilemez. Yalnızca yüklemeye izin veren anahtar ise hesap denemesini geçemez ve okuma işlemi yapamaz.

## Adımlar

1. dosya.dev hesap menüsünde **Profil**, ardından **API anahtarları** ve **Yeni API anahtarı** seçin.
2. **Ne için kullanılacak?** alanına `n8n production uploads` gibi bir ad girin. Anahtar adı en fazla **64 karakter** olabilir.
3. **Hangi işlemleri yapabilir?** altında **Tam erişim** seçin. **Kısıtlamalar ve geçerlilik süresi** altında **Protokoller** ayarını **Yalnızca seçtiklerim** olarak belirleyip **REST API** işaretleyin.
4. İsterseniz erişim bilgisini tek bir **Çalışma alanı** ile sınırlandırın. Klasör sınırını boş bırakın. Klasörle sınırlandırılmış anahtarlar yalnızca WebDAV ve S3 üzerinden kabul edilir. n8n bunları reddeder.
5. Geçerlilik süresini ve n8n sunucusunun karşılayabileceği IP, etkin saat veya kullanım denetimlerini belirleyin. Çalışma alanı sınırı anahtarı kısıtlar. Sahibine o çalışma alanındaki rolünü aşan bir izin vermez.
6. **Anahtar oluştur** seçeneğini seçin, **is ready** iletişim kutusundaki belirtecin tamamını kopyalayın ve **Tamam** seçeneğini seçmeden önce güvenli bir yerde saklayın.
7. n8n’de **dosya.dev API** türünde erişim bilgisi oluşturun. Belirteci **API Key** alanına yapıştırın. Bu alana dosya.dev hesap parolanızı asla girmeyin.
8. Erişim bilgisini kaydedip doğrulama denemesini çalıştırın. Deneme hemen `https://api.dosya.dev/api/me` çağrısı yapar ve düğüm sürümünü `User-Agent` içinde gönderir.

<figure class="help-screenshot"><a href="/screenshots/zapier-integration-overview-2026-10-13.webp"><img src="/screenshots/zapier-integration-overview-2026-10-13.webp" alt="n8n topluluk düğümünün gerektirdiği dosya.dev API erişim bilgisini Zapier kurulumundan ayırt etmek için gösterilen dosya.dev Zapier genel bakışı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Bu Zapier ekranı n8n için gizli değer oluşturmaz. n8n için REST anahtarını Profil bölümünde oluşturup **dosya.dev API** erişim bilgisine kaydedin. <a href="/screenshots/zapier-integration-overview-2026-10-13.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

n8n, erişim bilgisi denemesinin başarılı olduğunu bildirir. Kaydedilen erişim bilgisi dosya.dev düğümlerinde kullanılabilir. Deneme, anahtarın kabul edildiğini ve tam erişimi olduğunu gösterir. Seçilen her çalışma alanı, klasör, plan sınırı veya üye rolünün sonraki bir işleme izin vereceğini göstermez.

dosya.dev üzerindeki anahtar satırı adı, **Tam erişim**, **REST API**, erişim kapsamı, geçerlilik süresi ve son kullanım bilgilerini gösterir. Gizli değeri n8n saklar. dosya.dev kısmi kimlik tutar ve belirtecin tamamını yeniden gösteremez.

## Hata mesajları ve çözüm yolları

| Sonuç | Değiştirmeniz gereken |
| --- | --- |
| **This key is read-only. Uploads, folders and share links need a key with Full access scope.** | Tam erişimli yeni bir anahtar oluşturun. n8n’deki değişiklikler anahtarın kapsamını genişletmez. |
| **dosya.dev did not accept the API key** | Belirtecin eksik, geçersiz kılınmış veya süresi dolmuş olup olmadığını kontrol edin. Yalnızca bir kez gösterilen değeri kaybettiyseniz yeni anahtar oluşturun. |
| **This API key is anchored at a folder and can only be used over WebDAV or the S3 gateway** | Klasör sınırı olmadan yeniden oluşturun. Anahtarı bir çalışma alanıyla sınırlandırmak bu düğümle uyumludur. |
| **The free plan allows 3 API keys. Delete one or upgrade for more.** | Başka anahtar oluşturmadan önce kullanılmayan veya süresi dolmuş bir anahtarı geçersiz kılın. |
| **Maximum of 20 API keys reached** | Kullanılmayan erişim bilgisini hesap düzeyindeki listeden kaldırın. |
| **Name must be 64 characters or less** | **Ne için kullanılacak?** alanını kısaltıp yeniden gönderin. |

Anahtarı geçersiz kılmak geri alınamaz. Başarılı bir API anahtarı sorgusu, izolat içindeki **30 saniyelik** bellek katmanı dahil en fazla **5 dakika** önbellekte kalabilir. Önce yeni anahtarı oluşturup doğrulayın, etkilenen iş akışlarını güncelleyin, eski satırı geçersiz kılın ve beş dakika sonra yeniden deneyin. Bir belirteç günlük kayıtlarında, ekran görüntülerinde veya iş akışı verilerinde görünürse açığa çıkan kopyasını silmekle yetinmeyin. Anahtarı değiştirin.

## İlgili rehberler

- [Zapier bağlantısını kurun](/integrations/zapier)
- [n8n bağlantısını kurun](/integrations/n8n-connect)
