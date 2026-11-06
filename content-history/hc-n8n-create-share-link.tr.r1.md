---
{
  "articleId": "hc-n8n-create-share-link",
  "locale": "tr",
  "revision": 1,
  "title": "dosya.dev paylaşım bağlantısı oluşturan n8n iş akışı kurun",
  "summary": "Önceki adımdan gelen dosya.dev öğe kimliğiyle n8n paylaşım akışı kurun, kontrollü tek girdiyle deneyin ve belirsiz ağ sonucundan sonra yinelenen bağlantıları önleyin.",
  "category": "integrations",
  "articleSlug": "n8n-create-share-link",
  "status": "published",
  "lastReviewed": "2026-10-14",
  "verification": "2026-10-14 tarihinde apps/n8n/examples/02-store-and-share-pdf.json, apps/n8n/nodes/Dosya/actions.ts, apps/n8n/nodes/Dosya/transport.ts, apps/n8n/test/actions.test.mts ve apps/api/src/lib/share/create.ts kaynakları yerel olarak incelendi. “dosya.dev paylaşım bağlantısı oluşturan n8n iş akışı kurun” işlemi üretimde denenmedi. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-n8n-create-share-link-node",
    "hc-n8n-connect"
  ],
  "keywords": [
    "n8n paylaşım bağlantısı oluşturma",
    "n8n paylaşım bağlantısı iş akışı",
    "dosya.dev n8n entegrasyonu",
    "n8n bulut dosya paylaşımı"
  ],
  "sourceRevision": 5,
  "sourceHash": "d1c6c329f9f8f6a7873ad0fca204977cc98acf0675272dbc9acf83887f58b32d"
}
---
Eksiksiz bir n8n paylaşım akışı, dosya.dev öğesini almalı veya oluşturmalı, sabit kimliğini **Share Link → Create** işlemine aktarmalı ve dönen URL’yi kullanmalıdır. Paylaşım adımı erişim oluşturur. Tek başına dosya verisi yüklemez veya alıcıya bildirim göndermez.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/n8n-create-share-link-help-workflow-2026-10-14.webp" data-light-href="/screenshots/n8n-create-share-link-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/n8n-create-share-link-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/n8n-create-share-link-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/n8n-create-share-link-help-workflow-2026-10-14.webp" alt="Önceki dosya.dev kimliğini eşleme, bağlantı seçeneklerini ayarlama, elle tek deneme ve sonucu oturum kapalıyken doğrulama için dört aşamalı iş akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Önceki dosya.dev kimliğini eşleme, bağlantı seçeneklerini ayarlama, elle tek deneme yapma ve sonucu oturum kapalıyken doğrulama adımlarını gösteren dört aşamalı iş akışı. <a class="workflow-map-full" href="/screenshots/n8n-create-share-link-help-workflow-2026-10-14.webp" data-light-href="/screenshots/n8n-create-share-link-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/n8n-create-share-link-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

1. Gizli olmayan tek bir öğeyle başlayın. Yüklenen dosya için önceki dosya.dev düğümünün `id` değerini kullanın. Klasör için `fld_…` çıktısını saklayın.
2. **Create Share Link** ekleyin, **Share Link → Create** seçin ve güncelliğini yitirmiş bir düzenleyici örneğini seçmek yerine hedefi kimliğiyle eşleyin.
3. **Access Code**, **Expires In Days** ve **View Only** ayarlarını gerçek alıcıya göre belirleyin. En az 8 karakterli erişim kodu kullanın. `0` gün değerini çalışma alanının varsayılanı olarak kabul edin.
4. Sonraki iletim adımını yalnızca dönen `url` değerine bağlayın. Daha sonra bağlantıyı yönetmek için `id` değerini, alıcıların geçerlilik süresini bilmesi gerekiyorsa `expires_at` değerini saklayın.
5. Elle tek bir deneme yapın. Başarılı deneme, gerçek ve etkin bir bağlantı oluşturur. Bu nedenle denemeyi tekrar tekrar çalıştırmayın. İş akışını devre dışı bırakmanın bağlantıyı kaldıracağını varsaymayın.
6. Bağlantıyı oturum kapalıyken doğrulayın, ardından iş akışını etkinleştirin. İlk gerçek çalıştırmayı izleyin. İşlem hacmini artırmadan önce tek girdinin beklediğiniz tek bağlantıyı oluşturduğunu doğrulayın.

Paketle gelen **Store and share a PDF** örneği, Upload düğümünü izleyen Create Share Link işleminden `file_id`, `name`, `share_url` ve `expires_at` değerlerini döndürür. URL’nin birine iletilmesi gerekiyorsa ayrıca e-posta veya web kancası yanıtı ekleyin.


## Beklenen sonuç

Kabul edilen her girdi, hedeflenen dosya.dev kaynağıyla eşleşir ve belirlediğiniz erişim ayarlarına uyan, doğrulanmış tek bir herkese açık URL üretir. İş akışının iletim adımı, bu URL’yi yalnızca oluşturma işlemi başarılı olduktan sonra alır.

Bekleme süresi 30 saniye veya daha az olduğunda düğüm, 429 için toplamda en fazla üç deneme yapar. Zaman aşımı, 502, 503 veya 504 sonrasında paylaşım oluşturma işlemini bilerek tekrarlamaz. İlk istek zaten bağlantı oluşturmuş olabilir. Elle yeniden denemeden önce dosya.dev üzerinde kontrol edin.

## İlgili rehberler

- [n8n paylaşım bağlantısı düğümünü ayarlayın](/integrations/n8n-create-share-link-node)
- [n8n bağlantısını kurun](/integrations/n8n-connect)
