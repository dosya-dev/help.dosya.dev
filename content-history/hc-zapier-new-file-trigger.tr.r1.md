---
{
  "articleId": "hc-zapier-new-file-trigger",
  "locale": "tr",
  "revision": 1,
  "title": "Zapier dosya.dev yeni dosya tetikleyicisini kullanın",
  "summary": "Zapier New File tetikleyicisini gereken anahtar ve çalışma alanıyla ayarlayın. Güncel bir örnek deneyin, olağan sürüm yüklemelerini hariç tutun.",
  "category": "integrations",
  "articleSlug": "zapier-new-file-trigger",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/zapier/src/authentication.js, apps/zapier/src/triggers/new-file.js, apps/zapier/src/lib/hooks.js, apps/zapier/src/lib/file-row.js ve apps/zapier/test/acceptance.dedupe.test.js üzerinde yerel kaynak incelemesi yapıldı. “Zapier dosya.dev yeni dosya tetikleyicisini kullanma” üretimde denenmedi. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-zapier-connect",
    "hc-n8n-connect"
  ],
  "keywords": [
    "zapier yeni dosya tetikleyicisi",
    "Zapier ve n8n otomasyonu",
    "dosya.dev yardım",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "8d1b509642f8e3327b71d72f60230554c72d29506b298bd8d8a972265df4678e"
}
---
**New File**, zorunlu çalışma alanının `file.uploaded` olayına bir Zap web kancasını abone eder. Yalnızca yeni dosya kayıtlarını döndürür. Mevcut dosyanın yeni sürümünü oluşturan yükleme bilerek yok sayılır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/zapier-new-file-trigger-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-new-file-trigger-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-new-file-trigger-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/zapier-new-file-trigger-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/zapier-new-file-trigger-help-workflow-2026-10-14.webp" alt="Tam kapsamlı, klasöre bağlı olmayan anahtar, alan web kancası, yeni dosya yükleme ve yayımlama öncesi alan kontrolü." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dört panel: tam kapsamlı, klasöre bağlı olmayan anahtarla bağlantı, alan web kancası, yeni dosya yükleme ve yayımlama öncesi alan kontrolü. <a class="workflow-map-full" href="/screenshots/zapier-new-file-trigger-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-new-file-trigger-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-new-file-trigger-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. `https://app.dosya.dev/profile/api` adresinde **full** kapsamlı dosya.dev API anahtarı oluşturun. Klasöre bağlamayın. REST, klasöre bağlı anahtarları reddeder. Daha dar erişim gerekiyorsa anahtarı tek alana sabitleyin.
2. Zapier içinde dosya.dev **New File** tetikleyicisini ekleyip anahtarla bağlanın. Bağlantı testi güncel hesap adresini çağırır. Zap açılmadan önce `full` dışındaki tüm kapsamları reddeder.
3. **Workspace** değerini seçin. Abonelik, bu Zap ve olay için tek web kancası adresi oluşturur. Zapier kimliği sağladığında `Zapier (Zap <id>)` etiketi kullanılır.
4. Seçili alana hassas bilgi içermeyen yeni bir dosya yükleyin. Mevcut dosyanın üzerine yazmayın. `is_new_version: true` içeren teslimatlar tetikleyici öğesi döndürmez.
5. Örnek yüklemek için Zapier tetikleyici testini kullanın. Örnekleme önce alan kökünü, ardından yaklaşık 25 güncel satır bulana kadar en fazla 12 klasörü listeler. Çok büyük bir alan bilerek eksiksiz taranmaz.
6. **File ID**, **File name**, **Size in bytes**, **Folder ID** ve **Version** değerlerini doğrulayıp Zap’i yayımlayın. Zapier kayıtlı web kancası adresini silebilsin diye Zap kapatılırken normal kapatma akışını kullanın.

Abonelikten çıkarken **Cannot unsubscribe: no dosya webhook endpoint id was stored for this Zap** bildirilirse uygulama temizliğin başarılı olduğunu varsaymaz. Web kancası sınırından gereksiz yer tüketen adres kalmaması için eski bağlantıyı düzeltin.

<figure class="help-screenshot"><a href="/screenshots/zapier-integration-overview-2026-10-13.webp"><img src="/screenshots/zapier-integration-overview-2026-10-13.webp" alt="Zapier dosya.dev yeni dosya tetikleyicisini kullanma: dosya.dev Zapier entegrasyonu genel bakış sayfası." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Zapier dosya.dev yeni dosya tetikleyicisini kullanma: dosya.dev Zapier entegrasyonu genel bakış sayfası. <a href="/screenshots/zapier-integration-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Seçili alanda yeni oluşturulan tek dosya, `id` ve `file_id` değerleri sabit dosya kimliği olan bir tetikleyici öğesi üretir. Yeni sürümler yok sayılır. Aynı olay tekrar teslim edilirse aynı `id` kullanılır. Zapier böylece yinelenenleri ayıklar.

## İlgili kılavuzlar

- [Zapier bağlantısı](/integrations/zapier)
- [n8n bağlantısı](/integrations/n8n-connect)
