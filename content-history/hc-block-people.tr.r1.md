---
{
  "articleId": "hc-block-people",
  "locale": "tr",
  "revision": 1,
  "title": "Birini engelleyin veya engelini kaldırın",
  "summary": "dosya.dev’de bir kişinin yorumlarını, paylaştığı bağlantıları ve çalışma alanı davetlerini görmeyi bırakın, sonra Engellenen kişiler bölümünden bunu geri alın.",
  "category": "account",
  "articleSlug": "block-people",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "2026-12-18 tarihinde apps/api/migrations/0542_user_blocks.sql, apps/api/src/lib/blocks.ts, apps/api/src/pages/api/me/blocks.ts, apps/api/src/pages/api/me/blocks/[id].ts, apps/api/src/lib/notifications/notify-event.ts, apps/api/src/pages/api/team/invite.ts, apps/api/src/pages/api/shares/with-me.ts, apps/api/src/pages/api/comments/index.ts, apps/mobile/src/moderation/useBlockPerson.tsx, apps/mobile/app/{blocked-people,comments,notifications}.tsx, apps/mobile/app/shares/index.tsx, apps/mobile/app/(tabs)/settings.tsx, apps/desktop/src/renderer/components/safety/BlockConfirmDialog.tsx, apps/desktop/src/renderer/components/settings/BlockedPeopleSection.tsx, apps/desktop/src/renderer/pages/{ProfilePage,SharedLinksPage,NotificationsPage}.tsx ile mobil ve masaüstü en.json katalogları kaynak dosyalarıyla yerelde karşılaştırılarak incelendi. Web uygulamasında Engelle işlemi veya Engellenen kişiler sayfası yoktur. Canlı ortamda sınanmadı.",
  "related": [
    "hc-report-content",
    "hc-invite-team",
    "hc-notification-troubleshoot",
    "hc-comments-open-file-thread"
  ],
  "keywords": [
    "birini engelleme",
    "kişi engelleme",
    "engeli kaldırma",
    "engellenen kişiler",
    "göndereni engelleme",
    "davetleri durdurma",
    "birinin yorumlarını gizleme",
    "çalışma alanı davetini engelleme"
  ],
  "sourceRevision": 1,
  "sourceHash": "6b5a3bddce45a52ee5a9c8a9b5a381ab249d4da97f93eeed20d973fba5c2dc92"
}
---
Engelleme, bir kişinin dosya.dev’de size ulaşmasını durdurur. Yorumlarını, sizinle paylaştığı bağlantıları ve çalışma alanı davetlerini artık görmezsiniz. Yaptıkları işlemler yüzünden size bildirim veya e-posta gelmez. Kişiye haber verilmez. Engelleme ve engel kaldırma işlemlerini dosya.dev telefon uygulamasında ve masaüstü uygulamasında yapabilirsiniz.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/block-people-help-workflow-2026-12-18.webp" data-light-href="/screenshots/block-people-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/block-people-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/block-people-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/block-people-help-workflow-2026-12-18.webp" alt="Dört panel: bir yorumdaki Engelle seçeneği, Emin misiniz penceresi, Engellenen kişiler listesi ve Engeli kaldır düğmesi." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Engelleme tek yönlüdür ve sessizce çalışır. Geri almak için Engellenen kişiler listesini kullanırsınız. <a class="workflow-map-full" href="/screenshots/block-people-help-workflow-2026-12-18.webp" data-light-href="/screenshots/block-people-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/block-people-help-workflow-2026-12-18-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Engelle seçeneği nerede

- **Bir yorumda:** telefon uygulamasında başka birinin yorumunun yanındaki **Diğer işlemler** öğesine dokunun ve kişinin adıyla birlikte **Engelle** seçin. Masaüstü uygulamasında dosyanın ayrıntı panelinde yorumun yanındaki engelleme simgesini kullanın.
- **Paylaşılan bir bağlantıda:** telefonda **Benimle paylaşılanlar** bölümünde bağlantının menüsünden **Göndereni engelle** seçin. Masaüstünde **Paylaşılanlar** sayfasının **Benimle paylaşılanlar** sekmesindeki simgeyi kullanın.
- **Bir çalışma alanı davetinde:** bildirimlerinizdeki davette **Bu kişiyi engelle** seçin.

## Engelleme neleri değiştirir

- Kişinin yorumları, altındaki yanıtlarla birlikte sizin için dosya dizilerinden kaybolur.
- Sizinle paylaştığı bağlantılar, sizinle paylaşılanlar listenizden çıkar.
- Çalışma alanı davetleri artık size ulaşmaz. Kişi, daveti gönderilmiş olarak görmeye devam eder.
- Yükleme veya paylaşım gibi işlemlerinin tetiklediği bildirimler ve e-postalar size gönderilmez.

Engelleme, ikinizin de bulunduğu bir çalışma alanından kimseyi çıkarmaz. Kişinin dosyaları Dosyalar’da görünmeye devam eder. Kişinin çıkarılması için çalışma alanı sahibine veya bir yöneticiye başvurun. Zararlı bir şeyi işaretlemek için ayrıca [bildirimde bulunun](/account/report-content).

## Adımlar

1. Engellemek istediğiniz kişiden gelen yorumu, paylaşılan bağlantıyı veya daveti açın.
2. Kişinin adıyla birlikte **Engelle**, **Göndereni engelle** veya **Bu kişiyi engelle** seçin.
3. Kişinin yorumlarını, paylaşımlarını ve davetlerini görmeyeceğinizi açıklayan **Emin misiniz?** penceresini okuyun, ardından **Engelle** seçin.
4. Telefonunuzda geri almak için **Ayarlar** bölümünü açıp **Tercihler** altında **Engellenen kişiler** seçin. Masaüstü uygulamasında kenar çubuğunun altındaki adınızı seçip **Engellenen kişiler** sekmesini açın.
5. Kişinin yanındaki **Engeli kaldır** seçeneğini seçin, ardından pencerede **Engeli kaldır** ile onaylayın.
6. **Engeli kaldırıldı** mesajının göründüğünü ve kişinin listeden çıktığını kontrol edin.

## Beklenen sonuç

Engellemeden sonra uygulamada **Engellendi** görünür ve kişinin yorumları veya bağlantıları bulunduğunuz ekrandan kalkar. Engel kaldırıldıktan sonra yorumları, paylaşımları ve davetleri yeniden görünür. Engellenen kimse yoksa listede telefonda **Engellenen kimse yok**, masaüstü uygulamasında **Kimseyi engellemediniz.** yazar.

## İlgili rehberler

- [Dosya, yorum veya paylaşılan bağlantıyı bildirin](/account/report-content)
- [Çalışma alanına kişi davet edin](/workspaces/invite-team)
- [Dosyanın yorum dizisini açın](/files/comments-open-file-thread)
