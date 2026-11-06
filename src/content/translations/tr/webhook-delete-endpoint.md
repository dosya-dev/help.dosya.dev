---
{
  "articleId": "hc-webhook-delete-endpoint",
  "locale": "tr",
  "revision": 1,
  "title": "Kullanılmayan web kancası uç noktasını silin",
  "summary": "Gerekli teslimat kanıtını dışa aktarın, seçili web kancası uç noktasını silin. Geçmişiyle bekleyen denemelerinin kalıcı olarak kaldırıldığını bilin.",
  "category": "developers",
  "articleSlug": "webhook-delete-endpoint",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/integrations/webhooks.tsx, apps/api/src/pages/api/webhooks/index.ts, apps/api/src/pages/api/webhooks/[id]/index.ts, apps/api/src/pages/api/internal/webhooks/retry.ts, apps/api/src/lib/webhooks/guard.ts, apps/api/src/lib/notifications/integrations.ts kaynaklarıyla yerel olarak incelendi. “Kullanılmayan web kancası uç noktasını silin” üretimde denenmedi; bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-webhook-create",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "web kancası uç noktası silme",
    "Web kancası uç noktası yönetimi",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "1e03ee7cbed1a2f8c4efa498a5174f6bd60a14e948a490f0c5e2b8a2c6a16bc5"
}
---
Web kancası uç noktasını silmek yeni olayları durdurur, teslimat geçmişini ve bekleyen denemelerini kaldırır. dosya.dev geri yükleme sunmadığından önce gereken kanıtı dışa aktarın.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-delete-endpoint-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-delete-endpoint-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-delete-endpoint-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-delete-endpoint-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-delete-endpoint-workflow-map-2026-10-14.webp" alt="Dört panel: doğru uç noktayı açma, gerekli teslimat kanıtını aktarma, geri alınamayan Web kancasını sil uyarısını inceleme ve kaldırmayı doğrulama." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dört panel: doğru uç noktayı açın, gerekli teslimat kanıtını aktarın, geri alınamayan Web kancasını sil uyarısını inceleyip kaldırmayı doğrulayın. <a class="workflow-map-full" href="/screenshots/webhook-delete-endpoint-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-delete-endpoint-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-delete-endpoint-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Etkileşimli oturum açıp alanı seçin ve **Entegrasyonlar → Web kancaları** bölümünü açın. Rolünüzde `manage_settings` olmalıdır. Kısıtlı anahtarlı API isteği **Tam erişim** gerektirir.
2. Uç noktayı tam HTTPS URL’si, açıklama, olay rozetleri ve **Etkin**/**Devre dışı** durumuyla eşleştirin. En yeniler önce listelendiğinden sıraya güvenmeyin.
3. **Teslimatlar** bölümünde denetiminizin gerektirdiği olay kimliği, yanıt durumu, deneme sayısı ve hata kanıtını kaydedin. Silme, uç noktanın tüm teslimat satırlarını kaldırır.
4. Kartta **Sil** seçeneğini seçin. **Web kancasını sil** içinde URL’yi doğrulayıp `This can’t be undone and its delivery history will be lost.` uyarısını okuyun.
5. Yıkıcı **Sil** düğmesini seçin. API teslimat satırlarını ve uç nokta kaydını birlikte siler. Yeni olay oluşturmayı ve yeniden deneme seçimini önler. İşçinin seçmiş veya başlatmış olduğu denemeyi iptal edemez; alıcı devam eden son bir istek görebilir.
6. **Web kancası silindi** bildirimini doğrulayın, sayfayı yükleyin ve yalnızca güvenliyse abone olunan kontrollü bir olay üretin. Silinen uç nokta için yeni satır oluşmamalıdır. Devam eden son isteği hesaba katın. Aynı URL’yi başka etkin uç nokta kullanıyorsa alıcıya yine istek gelebilir.

Kullanılmayan uç nokta silinince sınırlardan birinde yer açılabilir: alan başına 16, Ücretsiz plandaki kişi için tüm alanlarında toplam üç uç nokta. Diğer alan yöneticileri kaldırma hakkında uygulama içi bildirim alır.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Uç nokta silme için Get API Key ve View SDKs bağlantılarıyla dosya.dev REST API genel bakış sayfası." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>“Kullanılmayan web kancası uç noktasını silin” başvurusu: Get API Key ve View SDKs bağlantılarıyla dosya.dev REST API genel bakış sayfası. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Kart ve kayıtlı teslimat geçmişi kaybolur. dosya.dev bu uç nokta için yeni satır oluşturmaz veya denemelerini seçmez. Ancak zaten devam eden deneme alıcıya bir kez ulaşabilir.

**Silinemedi.**, uç noktanın hâlâ var olabileceğini belirtir. Geciken yanıt yanlış satırda işlem yaptırmasın diye yeniden denemeden sayfayı yükleyin.

**Kontrol kullanılamıyor.** Seçili alanı doğrulayıp `manage_settings` izinli rol isteyin. Özel rol de bu izni taşıyabildiğinden yalnızca sahip/yönetici adları geçerli değildir.

## İlgili rehberler

- [Web kancası oluşturun](/developers/webhook-create)
- [Teslimatları inceleyin](/developers/webhook-deliveries)
