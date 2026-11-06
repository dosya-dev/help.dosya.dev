---
{
  "articleId": "hc-webhook-log-safe-diagnostics",
  "locale": "tr",
  "revision": 1,
  "title": "Web kancası tanılama bilgilerini gizli değer olmadan kaydedin",
  "summary": "İmzalama verisini, özel yükü ve alıcı anahtarlarını dışarıda tutarak web kancası olay, teslimat, tür, saat ve durum alanlarını kaydedin.",
  "category": "developers",
  "articleSlug": "webhook-log-safe-diagnostics",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/api/src/lib/webhooks/deliver.ts, apps/api/src/lib/webhooks/sign.ts, apps/web/src/pages/integrations/webhooks.tsx, apps/api/src/pages/api/share/[token].ts, apps/api/src/pages/api/share/[token]/download.ts, apps/api/src/pages/api/share/[token]/download-all.ts kaynaklarıyla yerel olarak incelendi. “Web kancası tanılama bilgilerini gizli değer olmadan kaydedin” üretimde denenmedi; bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-webhook-signature",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "güvenli web kancası tanılama bilgileri günlükleri",
    "Web kancası alıcı güvenilirliği",
    "dosya.dev yardım",
    "bulut depolama API"
  ],
  "sourceRevision": 5,
  "sourceHash": "ff1575297296b09a451d64121b95caa9676b1e3382882ea4ee16b923e6a7c6d6"
}
---
Web kancası tanılama bilgileri erişim bilgilerini veya özel veriyi kopyalamadan denemeyi açıklamalıdır. Güncel yükü etkin paylaşım belirteci içeren `share.accessed` için bu özellikle önemlidir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-log-safe-diagnostics-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-log-safe-diagnostics-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-log-safe-diagnostics-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-log-safe-diagnostics-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-log-safe-diagnostics-help-workflow-2026-10-14.webp" alt="Dört panel: güvenli web kancası kimliklerini seçme, yük/imza bilgilerini gizleme, arındırılmış yanıt döndürme ve dosya.dev teslimatını izleme." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dört panel: güvenli kimlikleri seçin, yük/imza verilerini gizleyin, arındırılmış yanıt döndürüp dosya.dev teslimatını izleyin. <a class="workflow-map-full" href="/screenshots/webhook-log-safe-diagnostics-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-log-safe-diagnostics-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-log-safe-diagnostics-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. İmzayı doğruladıktan sonra `X-Dosya-Event-Id`, `X-Dosya-Delivery-Id`, `X-Dosya-Event-Type`, alıcı saati, doğrulama sonucu ve iç ilişkilendirme/kuyruk kimliğiyle yapılandırılmış günlük kaydı oluşturun.
2. Uç nokta imzalama anahtarını, ham `X-Dosya-Signature` üstbilgisini, yetkilendirme verisini ve tam istek gövdesini eklemeyin. Yükleme/silme verisi dosya kimliği ve adı içerir. Paylaşım erişimi `share_id` ve taşıyıcı `token` içerir.
3. Operatör yük bağlamına ihtiyaç duyarsa olay türüne göre gizli olmayan alanlara izin verip değerleri kaydetmeden gizleyin. Gelecekteki alanları otomatik günlüğe sokabilecek genel JSON serileştiricisine güvenmeyin.
4. Kalıcı kabulden sonra boş veya arındırılmış 2xx onayı döndürün. dosya.dev yanıtın ilk 500 karakterini saklar. Uygulama günlüğü temiz olsa bile gövde **Son teslimatlar** bölümünde veri açığa çıkarabilir.
5. Hatada yük yerine yerel istisna sınıfını ve iç izleme kimliğini kaydedin. dosya.dev ayrı olarak HTTP durumu, kırpılmış yanıt veya yanıt gelmediyse iletim hatasını kaydeder.
6. **Entegrasyonlar → Web kancaları → Teslimatlar** bölümünü açın. Kontrollü testi tür, oluşturma saati, durum, deneme sayısı ve sonraki denemeyle ilişkilendirin. Alıcı günlüğü ve dosya.dev yanıt ipucunun gizli değer göstermediğini doğrulayın.

Her giden istek `Content-Type: application/json` ve `User-Agent: dosya-webhooks/1` de taşır. Bunlar yararlı iletim bilgileridir ama teslimatın özgünlüğünü doğrulamaz.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Güvenli tanılama bilgileri için Get API Key ve View SDKs bağlantılı dosya.dev REST API genel bakış sayfası." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>“Web kancası tanılama bilgilerini gizli değer olmadan kaydedin” başvurusu: Get API Key ve View SDKs bağlantılı dosya.dev REST API genel bakış sayfası. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Operatörler olay, teslimat ve iç iş kimlikleriyle web kancasını dosya.dev üzerinden alıcıya kadar izleyebilir. Günlükler ve kayıtlı yanıt parçaları imzalama anahtarı, paylaşım belirteci, dosya yükü veya diğer gizli içerikleri içermez.

**Yanıt altında özel metin görünüyor.** Bu metni alıcının yanıt gövdesinden kaldırıp değişikliği dağıtın. Mevcut parçayı destek talebine veya sohbete kopyalamayın.

**Hatada HTTP durumu yok.** Kayıtlı hatayı DNS, TLS, ağ veya zaman aşımı yolu olarak ele alıp alıcı platformunun izleme kimliğiyle ilişkilendirin.

## İlgili rehberler

- [Web kancası imzalarını doğrulayın](/developers/webhook-signatures)
- [Teslimatları inceleyin](/developers/webhook-deliveries)
