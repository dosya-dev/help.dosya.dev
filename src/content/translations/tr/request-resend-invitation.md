---
{
  "articleId": "hc-request-resend-invitation",
  "locale": "tr",
  "revision": 3,
  "title": "Dosya isteği daveti ulaşmadıysa sorunu giderin",
  "summary": "Bekleyen isteğin davetini yeniden gönderin. Gönderim zamanını kontrol edin, teslim edilen hatırlatmayı kutu veya adres sorunundan ayırın.",
  "category": "sharing",
  "articleSlug": "request-resend-invitation",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde güncel kaynak davranışı yerel olarak incelendi. Üretim dağıtımı doğrulanmadı. Kaynaklar: apps/web/src/pages/file-requests.tsx, apps/api/src/pages/api/file-requests/[id]/resend.ts, apps/api/src/pages/api/file-requests/[id]/recipients.ts. Hatırlatma zamanı ve istisna davranışı 2026-10-22 tarihinde apps/api/src/lib/email/send.ts, apps/api/src/pages/api/file-requests/[id]/resend.ts, apps/api/src/pages/api/file-requests/[id]/resend.repo.unit.test.ts, apps/api/src/lib/email/send.unit.test.ts ve apps/api/src/lib/email/send.retry.unit.test.ts kaynaklarıyla kontrol edildi. Baskılanan veya işlenen hatalı gönderim sent_at kaydından önce tamamlanabilir. Kayıt sağlayıcı kabulünü veya kutuya teslimi kanıtlamaz.",
  "related": [
    "hc-file-request",
    "hc-request-manage"
  ],
  "keywords": [
    "istek daveti yeniden gönderme",
    "Dosya isteği sahip denetimleri",
    "dosya.dev yardım",
    "dosya paylaşımı"
  ],
  "sourceRevision": 7,
  "sourceHash": "beb70c9be9206cca1491426ff62482b792efd5d24e31eec64f6f808d07812286"
}
---
**Yeniden gönder** yalnızca satırı hâlâ **Bekliyor** durumundaki alıcı için kullanılır. Başarılı hatırlatma aynı isteği ve alıcı URL adresini tutar, yinelenen istek oluşturmaz.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/request-resend-invitation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/request-resend-invitation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/request-resend-invitation-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/request-resend-invitation-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/request-resend-invitation-help-workflow-2026-10-14.webp" alt="Alıcılar açma, Bekliyor adresi bulma, mevcut daveti yeniden gönderme ve gönderim zamanı/kutu teslimini kontrol etme haritası." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Yalnızca Bekliyor davetini yeniden gönderin. Güncel dosya.dev gönderim kaydını ve alıcının en yeni mesajını doğrulayın. <a class="workflow-map-full" href="/screenshots/request-resend-invitation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/request-resend-invitation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/request-resend-invitation-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

1. Web uygulamasında **Dosya istekleri** içinde etkin isteği bulup **Alıcılar** seçin. Alıcı kaldırmadaki paylaşım yönetimi ve klasör kapsamı kuralları geçerlidir.
2. İlgili e-posta satırını bulun. **Yeniden gönder** yalnızca **Bekliyor** durumunda görünür, **Yüklendi** sonrasında sunulmaz.
3. Göndermeden adresi doğrulayın. Yanlışsa satırı kaldırıp **E-posta adresi ekleyin…** ve **Ekle ve gönder** kullanın. Tekrar adres **This email is already a recipient** döndürür.
4. Tek adres için **Yeniden gönder**, bekleyen tüm adresleri sırayla denemek için **Tümünü yeniden gönder** seçin. Aynı kişisel istek URL adresi ve güncel süre kullanılır.
5. **Alıcılar** yeniden açıp satırda yakın zamanda gönderildiğini belirten göreli bir zamanla **Gönderilme:** göründüğünü kontrol edin. Sunucu, e-posta yardımcısı tamamlanınca yazar. Baskılanan adres ve işlenen sağlayıcı/ağ hatası dahildir. Kayıt sağlayıcı kabulünü veya kutu teslimini kanıtlamaz.
6. Alıcıdan istenmeyen posta klasörünü kontrol edip en yeni mesajı açmasını isteyin. **Tümünü yeniden gönder** başarı bildirse de tekil satırı ve kutuyu doğrulayın. Toplu denetim hatalı gönderimi atlar; mesaj, denenen gönderim sayısını bildirir.

<figure class="help-screenshot"><a href="/screenshots/file-request-overview-2026-10-13.webp"><img src="/screenshots/file-request-overview-2026-10-13.webp" alt="Etkin istekte Alıcılar penceresinin açıldığı Dosya istekleri genel bakışı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Genel bakıştan **Alıcılar** açın. Bekleyen satırda **Yeniden gönder** vardır, **Tümünü yeniden gönder** tüm bekleyen daveti dener. <a href="/screenshots/file-request-overview-2026-10-13.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Bekleyen alıcı mevcut istek için başka hatırlatma alır. Başarılı gönderim yeni istek oluşturmadan satırın gönderim zamanını günceller.

API tek gönderimde **Failed to send email** döndürebilir.
Geçersiz istek **Request not found or revoked** döndürür, hatırlatma gönderilemez.

## İlgili rehberler

- [Dosya isteği oluşturun](/sharing/file-request)
- [İsteği yönetin](/sharing/manage-file-request)
