---
{
  "articleId": "hc-workspace-invite-resend-existing",
  "locale": "tr",
  "revision": 3,
  "title": "Bekleyen çalışma alanı davetini yeniden gönderin",
  "summary": "Etkin yedi günlük daveti belirteç, rol ve geçerlilik süresini değiştirmeden yeniden gönderin. Beş dakikalık bekleme süresine uyup bekleyen satırı doğrulayın.",
  "category": "workspaces",
  "articleSlug": "workspace-invite-resend-existing",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/teams.tsx, apps/api/src/pages/api/team/invites/[id]/resend.ts, apps/api/src/pages/api/team.ts ve packages/test-harness/tests/team.int.test.ts temel alınarak yerel ortamda incelendi. Canlı ortamda e-posta gönderilmedi.",
  "related": [
    "hc-workspace-pending-invites",
    "hc-workspace-invite-correct-email",
    "hc-workspace-invite-links"
  ],
  "keywords": [
    "çalışma alanı davetini yeniden gönderme",
    "bekleyen ekip daveti e-postası",
    "dosya.dev daveti ulaşmadı",
    "yinelenen daveti önleme",
    "çalışma alanı üye daveti",
    "ekip bulut depolama",
    "dosya.dev yardım"
  ],
  "sourceRevision": 6,
  "sourceHash": "a9fa268d7503a47a25d27171a96c7dd4d78edd7c9c591b8a8e4ae7f1bed6876c"
}
---
Yeniden gönderme aynı e-postaya bağlı daveti ve kalan geçerlilik süresini kullanır. Yeni ileti gönderir; ikinci bekleyen satır oluşturmaz, yedi günlük süreyi uzatmaz ve atanan rolü değiştirmez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-invite-resend-existing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-invite-resend-existing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-invite-resend-existing-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-invite-resend-existing-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-invite-resend-existing-help-workflow-2026-10-14.webp" alt="Bekleyen tam e-posta adresini, etkin davet durumunu, Invite resent onayını ve en yeni iletiden kabulü gösteren dört adımlı yeniden gönderme şeması." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Mevcut etkin satırı bir kez yeniden gönderin; rol ve geçerlilik süresi korunsun. Alıcıdan eşleşen hesapla en yeni e-postayı kullanmasını isteyin. <a class="workflow-map-full" href="/screenshots/workspace-invite-resend-existing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-invite-resend-existing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-invite-resend-existing-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

- Rolünüzde **Üye davet et** izni gerekir; giden e-posta da ayarlanmış olmalıdır.
- **Bekleyen davetler** altında alıcıyı, davet edeni, rolü ve kalan geçerlilik süresini tam olarak doğrulayın.
- Yeniden göndermeden önce alıcıdan istenmeyen posta, karantina ve filtreleri kontrol etmesini isteyin.

## Adımlar

1. **Ekip** bölümünü açıp **Bekleyen davetler** altında tam e-posta adresini bulun.
2. Rolü ve **Kalan süre** değerini okuyun. Kabul edilmiş, geçersiz kılınmış veya süresi dolmuş davet yeniden gönderilemez.
3. Yeni davet oluşturmak yerine o satırda bir kez **Yeniden gönder** seçin.
4. **Davet yeniden gönderildi — Davet e-postası yeniden gönderildi. Alıcı: _adres_.** onayını bekleyin.
5. Sayfada ilk rol ve geçerlilik süresini taşıyan tek bekleyen satır kaldığını doğrulayın.
6. Alıcıdan en yeni iletiyi kullanmasını ve kabul etmeden önce aynı e-posta adresiyle oturum açmasını isteyin.

<figure class="help-screenshot"><a href="/screenshots/workspace-pending-2026-10-10.webp"><img src="/screenshots/workspace-pending-2026-10-10.webp" alt="dosya.dev Ekip sayfasının Pending invites listesinde alıcı, rol ve Copy link, Resend, Revoke denetimleri." width="1440" height="820" loading="lazy" decoding="async" /></a><figcaption>Doğrulanmış mevcut satırda <strong>Yeniden gönder</strong> kullanın. Yeni davet gereksizdir ve erişim incelemesini zorlaştırabilir. <a href="/screenshots/workspace-pending-2026-10-10.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Teslimat ve zamanlama

İlk gönderim ve her başarılı yeniden gönderimde beş dakikalık bekleme başlar. Erken denemede **This invite was just re-sent. Try again in … minute(s).** döner. Sunucu `last_sent_at` değerini yalnızca e-posta başarıyla teslim edilince günceller.

Yeniden gönderme aynı URL’yi ve geçerlilik tarihini korur. **Bağlantıyı kopyala** bu taşıyıcı URL’yi açığa çıkarır; yalnızca güvenilir doğrudan kanaldan kullanılmalıdır.

## Beklenen sonuç

dosya.dev **Davet yeniden gönderildi** bildirir. Tek bekleyen kayıt kalır. Alıcı, e-postaya bağlı değişmeyen daveti ilk geçerlilik süresi dolmadan açabilir.

## Sorun giderme

**This invite has expired. Send a new one.** Adresi ve rolü yeniden kontrol edip yeni davet oluşturun.

**The email could not be sent. Try again later.** Teslimat gerçekleşmedi; bekleme süresinin başlangıcı ileri alınmadı. Kontrollü tek denemeden önce bekleyin.

**Alıcı e-posta uyuşmazlığı görüyor.** Davet edilen tam adresle oturum açmalıdır. Yeniden gönderme davetin alıcısını değiştirmez.

## İlgili rehberler

- [Bekleyen davetleri inceleme](/workspaces/workspace-pending-invites)
- [Yanlış e-postaya gönderilen daveti düzeltme](/workspaces/workspace-invite-correct-email)
- [Davet bağlantıları oluşturma ve denetleme](/workspaces/invite-links)
