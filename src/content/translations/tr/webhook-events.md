---
{
  "articleId": "hc-webhook-events",
  "locale": "tr",
  "revision": 1,
  "title": "Web kancası olay aboneliklerini seçin",
  "summary": "Dosya yükleme, silme veya paylaşıma erişme olaylarını seçin. Her yükü anlayın ve alıcınızın işlemesi gereken değişiklikleri tek tek deneyin.",
  "category": "developers",
  "articleSlug": "webhook-events",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 kaynak incelemesi. Kabul edilen adlar, seçim etiketleri, yük alanları, güncelleme davranışı ve teslimat üstbilgileri apps/api/src/lib/webhooks/events.ts; apps/api/src/lib/webhooks/emit.ts; apps/api/src/lib/webhooks/is-new-version-contract.unit.test.ts; apps/api/src/lib/webhooks/share-accessed-timestamp-contract.unit.test.ts; apps/api/src/pages/api/share/[token].ts; apps/api/src/pages/api/share/[token]/download.ts; apps/api/src/pages/api/share/[token]/download-all.ts; apps/api/src/pages/api/webhooks/[id]/index.ts; apps/web/src/pages/integrations/webhooks.tsx; src/pages/developer/api.astro ile doğrulandı. Yalnızca yerel kaynak kanıtı kullanıldı; üretim isteği yapılmadı.",
  "related": [
    "hc-webhook-create",
    "hc-webhook-deliveries",
    "hc-webhook-signature"
  ],
  "keywords": [
    "web kancası olayları",
    "dosya yüklendi web kancası",
    "dosya silindi web kancası",
    "paylaşıma erişildi web kancası",
    "web kancası yükü"
  ],
  "sourceRevision": 6,
  "sourceHash": "6ca4d4fb060cbf874876c76d207a27b49971ada26fe65b07663be65020b020b2"
}
---
dosya.dev bir uç noktaya üç olay türünü bildirebilir: `file.uploaded`, `file.deleted`, `share.accessed`. Yalnızca alıcının özgünlüğünü doğrulayıp işleyebildiği değişikliklere abone olun. Seçim o uç noktanın sonraki bildirimlerini süzer. Abonelik kaydedilmeden önceki etkinliği tekrar oynatmaz.

## Olayların anlamı

| Olay | Tetiklenme | `data` alanları |
| --- | --- | --- |
| `file.uploaded` | Web, CLI, WebDAV, SFTP veya S3 ağ geçidi dâhil yeni dosyanın ya da mevcut dosyayı değiştiren yeni sürümün yüklemesi biter. | `file_id`, `name`, bayt olarak `size`, boş olabilen `folder_id`, sayısal `version`, `is_new_version` |
| `file.deleted` | Dosya çöp kutusuna taşınır veya kalıcı silinir. Klasör silmek her alt dosya için olay üretir. | `file_id`, `name`, mantıksal `permanent` |
| `share.accessed` | Herkese açık paylaşım görüntülenir, paylaşılan dosya veya klasör arşivi indirilir. | `share_id`, `token`, `access_type`, `accessed_at`, ilgili `file_id` veya `folder_id` |

`file.uploaded` hem “yeni dosya” hem “yeni sürüm” demektir. `data.is_new_version` değerine göre ayırın; olay adından çıkarmayın. Silmede `permanent: false` çöp kutusuna taşınmayı, `permanent: true` geri yüklenemeyen kalıcı silmeyi belirtir. Paylaşım erişiminde `access_type`, `view`, `download`, `download_all` gibi değerler alır. Görüntüleme dosya, klasör veya dosya grubunu tanımlayabilir.

Her yükte üst düzey olay `id`, `type`, Unix saniyesiyle `created` zamanı, `workspace_id`, `data` vardır. Üstbilgiler olay kimliğini `X-Dosya-Event-Id`, seçili adı `X-Dosya-Event-Type` olarak tekrarlar. Kalıcı tekrar engelleme anahtarı olarak üst düzey `id` kullanın.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-events-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-events-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-events-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-events-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-events-workflow-map-2026-10-14.webp" alt="dosya.dev web kancası olaylarını seçip abone olunan her olayın örnek yükünü doğrulamak için karar haritası." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Sonraki her işi belgelenmiş tek olayla eşleştirin. Üretim etkilerini açmadan temsili yükü deneyin. <a class="workflow-map-full" href="/screenshots/webhook-events-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-events-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-events-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Uç noktanın alanı etkinken [Entegrasyonlar → Web kancaları](https://app.dosya.dev/integrations/webhooks) açın.
2. URL’yi bulup **Düzenle** seçeneğini seçin.
3. **Olaylar** altında **Dosya yüklendi**, **Dosya silindi** veya **Paylaşıma erişildi** seçeneklerini işaretleyin. En az biri seçili kalmalıdır; yoksa `Select at least one event type.` gösterilir.
4. Pencere açıkken **Uç nokta URL'si**, **Açıklama** ve **Etkin** ayarlarını kontrol edin. Ardından **Değişiklikleri kaydet** seçeneğini seçin.
5. Kartta istediğiniz olay adlarının rozet olarak göründüğünü doğrulayın.

Web kancası yönetimi alan üyeliği ve `manage_settings` izni gerektirir. Kısıtlı REST erişim bilgisi yönetim için **Tam erişim** taşımalıdır. API desteklenmeyen dizeye `unknown event type: VALUE`, boş listeye `events must be a non-empty array` döndürür.

REST karşılığı `PATCH /api/webhooks/{endpoint_id}`. Tam yeni listeyi gönderin. `events`, eski listeye eklenecek öğeyi değil kayıtlı aboneliği tanımlar:

```bash
curl --fail-with-body --silent --show-error --request PATCH \
  "https://api.dosya.dev/api/webhooks/$DOSYA_WEBHOOK_ID" \
  -H "Authorization: Bearer $DOSYA_API_KEY" \
  -H 'Content-Type: application/json' \
  --data-binary '{"events":["file.uploaded","file.deleted"]}'
```

`share.created`, `folder.created` veya `member.joined` kullanmayın. Mevcut API bunları web kancası olay türü olarak kabul etmez.

## Aboneliği gerçek işlemlerle doğrulayın

**Deneme olayı gönder**, uç nokta yalnızca başka olaya abone olsa da her zaman yapay `file.uploaded` yükünü `data.test: true` ile gönderir. URL erişimini ve imza işlemeyi bununla doğrulayın. Sonra seçilen her tür için hassas olmayan gerçek işlem yapın:

- Küçük deneme dosyası yükleyip `is_new_version: false` değerini kontrol edin.
- Yeni sürümünü yükleyip artmış sürüm numarasıyla `is_new_version: true` değerini kontrol edin.
- Dosyayı çöp kutusuna taşıyıp `permanent: false` değerini doğrulayın. Yalnızca veri gözden çıkarılabilir ise kalıcı silin.
- Deneme paylaşımını açıp indirin. Alıcının `view` ile `download` ayrımını doğrulayın.

Kartta **Teslimatlar** bölümünü açın. `event_type`, oluşturma saati, durum ve olay kimliğini alıcı günlüğüyle eşleştirin. Başarılı alıcı ham gövdeyi doğrular, olay kimliğini saklar ve yalnızca kalıcı kabulden sonra 2xx döndürür. Olayı iki kez almak dış etkiyi tekrarlamamalıdır.

<figure class="help-screenshot"><a href="/screenshots/zapier-setup-2026-10-10.webp"><img src="/screenshots/zapier-setup-2026-10-10.webp" alt="Entegrasyonlar ve Web kancaları altındaki özel olay seçicisinden ayrı dosya.dev Zapier kurulum sayfası." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>Zapier kurulumu Zapier erişim bilgilerini ve davetlerini yönetir. Özel giden abonelikleri **Entegrasyonlar → Web kancaları** üzerinden seçin. <a href="/screenshots/zapier-setup-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Kart yalnızca gerekli olay adlarını listeler. Her kontrollü ürün işlemi eşleşen imzalı teslimat üretir. Alıcı belgelenen yük alanlarıyla olayı bir kez kaydeder. Seçilmeyen türler o uç noktaya teslimat oluşturmaz.

## İlgili rehberler

- [Web kancası uç noktası oluşturun](/developers/webhook-create)
- [Teslimat denemelerini inceleyin](/developers/webhook-deliveries)
- [Web kancası imzasını doğrulayın](/developers/webhook-signatures)
