---
{
  "articleId": "hc-workspace-resend-invite",
  "locale": "tr",
  "revision": 3,
  "title": "Çalışma alanı davetini yeniden gönderin",
  "summary": "Etkin çalışma alanı davetini yeniden gönderin. Beş dakikalık bekleme süresini anlayın; geçerlilik süresini uzatmadan alıcıya ne ulaştığını doğrulayın.",
  "category": "workspaces",
  "articleSlug": "workspace-resend-invite",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/teams.tsx, Ekip/yeniden gönderme/davet kabul API’leri, apps/api/src/lib/workspace.ts ve yeniden gönderme bekleme süresi testleri üzerinden kod incelendi. Canlı istek veya gerçek alıcı e-postası olmadan yerel olarak doğrulandı.",
  "related": [
    "hc-workspace-roles",
    "hc-invite-team"
  ],
  "keywords": [
    "çalışma alanı davetini yeniden gönderme",
    "ekip davetini yeniden gönderme",
    "davet geçerlilik süresi",
    "bulut depolama ekibi"
  ],
  "sourceRevision": 6,
  "sourceHash": "372a7c941bb7a210d489dfe30e86a6aa392283ae869be78ad5ae2ad5baaf0a0c"
}
---
Adres ve rol hâlâ doğruysa ancak alıcı ilk e-postayı bulamıyorsa daveti yeniden gönderin. dosya.dev aynı e-postaya bağlı daveti kullanır ve ilk geçerlilik tarihini korur. Bu işlem, daveti geçersiz kılıp yenisini oluşturmaktan farklıdır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-resend-invite-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-resend-invite-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-resend-invite-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-resend-invite-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-resend-invite-workflow-map-2026-10-14.webp" alt="Ekip sayfasından alıcısı, rolü, bağlantısı ve geçerlilik süresi değişmeyen çalışma alanı davetini yeniden gönderme akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Yeniden gönder işlemi mevcut daveti tekrar e-postalar. Alıcı, atanan rol, kabul bağlantısı ve son tarih değişmez. <a class="workflow-map-full" href="/screenshots/workspace-resend-invite-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-resend-invite-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-resend-invite-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Yeniden göndermeden önce

İlgili çalışma alanını açıp **Ekip** seçin. Sayfayı yüklemek için hem **Ekibe erişim** hem **Ekip üyelerini görüntüle** gerekir. Yeniden gönderme **Üye davet et** gerektirir; bu izin açıksa özel role sahip üye de işlemi yapabilir.

**Bekleyen davetler** satırında alıcı e-postası, davet eden, kalan geçerlilik süresi ve atanan rol görünür. Son gönderim zamanı gösterilmez. Yalnızca etkin davetler vardır. Kabul edilmiş, geçersiz kılınmış veya süresi dolmuş kayıt listeden kaldırılır.

Göndermeden önce e-postayı ve rolü kontrol edin. Alıcı kabul için aynı e-postayla oturum açmalıdır. Adres veya rol yanlışsa **Geçersiz kıl** seçip yeni davet oluşturun. **Yeniden gönder** bu değerleri düzenleyemez.

## Adımlar

1. **Ekip** içinde adresi **Bekleyen davetler** altında bulun.
2. Satırdaki rol rozetini ve **Kalan süre** sayacını okuyun.
3. **Yeniden gönder** seçeneğini bir kez seçin. İstek sürerken düğme devre dışıdır ve yüklenme simgesi gösterir.
4. Davet e-postasının adrese yeniden gönderildiğini belirten **Davet yeniden gönderildi** bildirimini arayın.
5. Alıcıdan en yeni dosya.dev davet e-postasını açıp gösterilen süre dolmadan **Accept invitation** seçmesini isteyin.

<figure class="help-screenshot"><a href="/screenshots/workspace-team-overview-2026-10-12.webp"><img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="Ekip sayfasındaki bekleyen davet satırında alıcı, davet eden, kalan süre, rol ve Copy link, Resend, Revoke denetimleri." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Yeniden gönder seçmeden önce bekleyen satırı inceleyin. Aynı kabul URL’sini elle iletmeniz gerekiyorsa Bağlantıyı kopyala kullanılabilir. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Alıcıya ne ulaşır?

dosya.dev çalışma alanı adını, atanan rolü, kabul ve ret bağlantılarını ve mevcut geçerlilik tarihini içeren yeni e-posta gönderir. Adres zaten dosya.dev hesabına aitse ilk davette o hesaba **Accept invitation** işlemi içeren uygulama içi bildirim ve etkinse anlık bildirim de gönderilmiştir.

Yeniden gönderme ilk davetle başlayan yedi günlük süreyi sıfırlamaz. Belirteç ve rol de korunur. Aynı davetin ardışık gönderimleri arasında, ilk gönderimden veya son başarılı yeniden gönderimden itibaren beş dakika beklenir.

Yeniden gönderme üye kontenjanı ayırmaz. Ücretsiz plan çalışma alanı sahip dışında en fazla beş üye kabul eder. dosya.dev alıcı kabul ederken sınırı yeniden uygular. Alan önce dolarsa kabul isteği **Free plan workspaces can have at most 5 members. Upgrade to add more.** döndürür.

## Yeniden gönderme çalışmazsa

- **This invite was just re-sent. Try again in N minutes.** Beş dakikalık sürenin dolmasını bekleyin. Tekrarlanan tıklamalar süreyi kısaltmaz.
- **This invite has expired. Send a new one.** **Çalışma alanına davet et** açın, **E-postayla davet** kullanıp yeni davet oluşturun. Süresi dolmuş bağlantı canlandırılamaz.
- **This invite was already accepted** veya **This invite was revoked**, kayıtlı davetin yeniden gönderilemediğini belirtir. Güncel üyeliği ve bekleyen satırları yüklemek için **Ekip** yenileyin.
- **You don't have permission to resend invites**, rolünüzde **Üye davet et** olmadığını belirtir. Rol yöneticisi bu izni eklemeli veya daveti kendisi yeniden göndermelidir.
- **Email is not configured on this server** veya **The email could not be sent. Try again later.** Başarılı yeniden gönderme kaydedilmedi. Daha sonra deneyin veya **Bağlantıyı kopyala** ile etkin URL’yi başka kanaldan iletin.

Geçersiz kılma anında uygulanır ve geri alınamaz. Bağlantı artık kabul almaz. Davet edilen kişinin dosya.dev hesabı varsa uygulama içi geri çekme bildirimi gider. Bu işlemden sonra yeni davet gerekir.

## Beklenen sonuç

Gönderen **Davet yeniden gönderildi** görür. Alıcı aynı bekleyen davet için yeni e-posta alır. Satırın ilk rolü ve kalan süre sayacı korunur. Yeniden gönderme davet etkinliği olarak da kaydedilir.

## İlgili rehberler

- [Çalışma alanı rolleri](/workspaces/roles)
- [Ekip üyesi davet etme](/workspaces/invite-team)
