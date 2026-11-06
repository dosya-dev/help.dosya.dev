---
{
  "articleId": "hc-n8n-create-share-link-node",
  "locale": "tr",
  "revision": 1,
  "title": "n8n’de dosya.dev paylaşım bağlantısı oluşturun",
  "summary": "dosya.dev Share Link Create işlemini dosya veya klasör için ayarlayın, geçerlilik ve erişim seçeneklerini belirleyip dönen herkese açık bağlantı alanlarını doğrulayın.",
  "category": "integrations",
  "articleSlug": "n8n-create-share-link-node",
  "status": "published",
  "lastReviewed": "2026-10-14",
  "verification": "2026-10-14 tarihinde apps/n8n/nodes/Dosya/Dosya.node.ts, apps/n8n/nodes/Dosya/actions.ts, apps/n8n/nodes/Dosya/transport.ts, apps/n8n/test/actions.test.mts ve apps/api/src/lib/share/create.ts kaynakları yerel olarak incelendi. Üretimde bağlantı veya n8n çalıştırması oluşturulmadı.",
  "related": [
    "hc-n8n-connect",
    "hc-n8n-workflow"
  ],
  "keywords": [
    "n8n paylaşım bağlantısı oluşturma düğümü",
    "n8n iş akışı işlem ayrıntıları",
    "dosya.dev yardım",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "473211d190316f5661a7d03d856e0a72cdadb75a7e7766e601cc32769d4e43e3"
}
---
**dosya.dev** topluluk düğümünde **Resource: Share Link** ve **Operation: Create** kullanın. Her başarılı çalıştırma yeni bir herkese açık bağlantı oluşturur. Bu nedenle kontrollü tek bir öğeyle deneyin ve yeniden denemeleri açmadan önce dönen kaydı inceleyin.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/n8n-create-share-link-node-help-workflow-2026-10-14.webp" data-light-href="/screenshots/n8n-create-share-link-node-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/n8n-create-share-link-node-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/n8n-create-share-link-node-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/n8n-create-share-link-node-help-workflow-2026-10-14.webp" alt="Share Link Create ekleme, sabit öğe kimliğini eşleme, geçerlilik ve View Only ayarları, dönen URL’yi oturum kapalıyken deneme için dört aşamalı iş akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Share Link Create ekleme, sabit öğe kimliğini eşleme, geçerlilik ve View Only ayarlarını belirleme, dönen URL’yi oturum kapalıyken deneme adımlarını gösteren dört aşamalı iş akışı. <a class="workflow-map-full" href="/screenshots/n8n-create-share-link-node-help-workflow-2026-10-14.webp" data-light-href="/screenshots/n8n-create-share-link-node-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/n8n-create-share-link-node-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

1. **Share Link → Create** işlemi için bir **dosya.dev** düğümü ekleyip doğruladığınız bir **dosya.dev API** erişim bilgisini seçin.
2. **Share** altında **File** veya **Folder** seçin. Önceki bir düğümden gelen `file_…` veya `fld_…` kimliğini eşleyin. Kimlik doğrudan girildiğinde **Workspace** isteğe bağlıdır ve yalnızca liste seçicilerini sınırlandırır.
3. **Options** bölümünü açın. Gerektiğinde **Access Code** için en az 8 karakter belirleyin. Alıcının kullanacağı bu kod, dosya.dev hesap parolası değildir.
4. **Expires In Days** değerini belirleyin. `0` girildiğinde değer gönderilmez ve çalışma alanının varsayılanı kullanılır. Ücretsiz plan, bağlantıları 7 günle sınırlar. İndirmeye izin vermeden önizleme sunmak için **View Only** seçeneğini etkinleştirin.
5. Düğümü bir kez çalıştırıp `id`, `url`, `target_type`, `target_id`, `expires_at`, `view_only`, `access_code_required`, `access_mode` ve `created_at` değerlerini inceleyin.
6. `url` adresini oturum açılmamış bir tarayıcıda açın. Kod ayarlanmışsa girin. URL’yi başka bir düğüme aktarmadan önce beklediğiniz dosya veya klasörü doğrulayın.

Rolünüz paylaşım bağlantısı oluşturmaya izin vermeli, anahtar tam erişimli olmalıdır. Klasörle sınırlı anahtarlar REST ile kullanılamaz; yalnızca WebDAV veya S3 ile çalışır. Ücretsiz hesapta sınır beş etkin bağlantıdır. API `share_free_link_limit` döndürürse önce birini geçersiz kılın veya süresinin dolmasını bekleyin.


<figure class="help-screenshot"><a href="/screenshots/n8n-integration-overview-2026-10-13.webp"><img src="/screenshots/n8n-integration-overview-2026-10-13.webp" alt="n8n’de dosya.dev paylaşım bağlantısı oluşturma için başvuru görseli: n8n entegrasyonuna genel bakış." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>“n8n’de dosya.dev paylaşım bağlantısı oluşturun” rehberi için başvuru görseli: dosya.dev n8n entegrasyonuna genel bakış sayfası. <a href="/screenshots/n8n-integration-overview-2026-10-13.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Düğüm, hedeflediğiniz öğe için sunucuda oluşturulmuş tek bir bağlantı kaydı döndürür. Kayıt, geçerli süre ve erişim alanlarını içerir. Herkese açık bağlantı denemesi yalnızca bu dosya veya klasöre ulaşır. İş akışı, normal çıktısında API anahtarı veya erişim kodunu açığa çıkarmaz.

**The access code is shorter than 8 characters** denetimi istekten önce yapılır. **No folder selected**, Folder hedefinin kök veya boş değer olarak çözümlendiğini belirtir. **Could not reach dosya.dev** mesajından sonra önce mevcut bağlantıları inceleyin. Belirsiz yanıt, bağlantı oluşturulduktan sonra gelmiş olabilir.

## İlgili rehberler

- [dosya.dev hesabınızı n8n’e bağlayın](/integrations/n8n-connect)
- [n8n iş akışı oluşturun](/integrations/n8n-workflow)
