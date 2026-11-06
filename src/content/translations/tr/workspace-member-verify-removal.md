---
{
  "articleId": "hc-workspace-member-verify-removal",
  "locale": "tr",
  "revision": 1,
  "title": "Eski üyenin erişiminin kaldırıldığını doğrulayın",
  "summary": "Eski üyenin çalışma alanı erişimini kaybettiğini doğrulayın. Etkin kalan bağlantıları ve üyelik ile istek temizliğinin geri alınamayan etkilerini inceleyin.",
  "category": "workspaces",
  "articleSlug": "workspace-member-verify-removal",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/teams.tsx, apps/api/src/pages/api/team/members/[id].ts, apps/api/src/lib/upload-request/departure.ts ve packages/test-harness/tests/team.int.test.ts üzerinden yerel inceleme yapıldı. Canlı ortamda üye kaldırılmadı.",
  "related": [
    "hc-invite-team",
    "hc-workspace-member-removal"
  ],
  "keywords": [
    "çalışma alanı üyesinin kaldırıldığını doğrulama",
    "çalışma alanı üyelik süreci",
    "dosya.dev yardım",
    "ekip için bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "64fef70408fb546522ac776dbe382fc7ee55df60a40fc2c8007432bc29658920"
}
---
Üyeyi kaldırmak üyeliği siler ve önbelleğini geçersiz kılar; oluşturduğu paylaşım bağlantıları ise etkin kalır. Favoriler, gruplar ve açık dosya istekleri için ayrı temizlik işlemleri denenir, ancak tamamlanmaları garanti değildir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-member-verify-removal-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-verify-removal-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-verify-removal-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-member-verify-removal-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-member-verify-removal-help-workflow-2026-10-14.webp" alt="Sahip olmayan hedefi, kalan bağlantı ve istek incelemesini, Member removed iletisini, oturum reddini ve temizlik doğrulamasını gösteren dört adımlı şema." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Kaldırma, üyeliği hemen sona erdirir. Tamamlanması garanti olmayan dosya isteği temizliğini doğrulayın. Etkin kalan paylaşım veya istek URL'lerini ayrıca geçersiz kılın. <a class="workflow-map-full" href="/screenshots/workspace-member-verify-removal-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-verify-removal-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-verify-removal-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

- Başkasını kaldıran kişinin **Rolleri yönet** izni olmalıdır. Üye kendini kaldırabilir.
- Mevcut sahip, sahiplik devredilene kadar kaldırılamaz.
- Önce önemli paylaşım bağlantılarını ve dosya isteklerini kaydedin. Silinen üyelik bir ayarı açarak geri getirilemez.

## Adımlar

1. **Ekip** bölümünde hedefi ad ve e-postayla eşleştirin. Satırın çalışma alanı sahibine ait olmadığını doğrulayın.
2. Kaldırma denetimini seçmeden önce üyenin etkin paylaşım bağlantılarını ve açık dosya isteklerini inceleyin.
3. Yıkıcı kaldırma düğmesini seçin. **Üye kaldırılsın mı?** penceresindeki adı yeniden okuyun.
4. **Kaldır** ile doğrulayıp **Üye kaldırıldı — Bu çalışma alanına artık erişimi yok.** iletisini bekleyin.
5. Ekip bölümünü yenileyin. Kişinin **Üyeler** altında görünmediğini ve ilgili yöneticilere kaldırma etkinliği veya bildirimi ulaştığını doğrulayın.
6. Eski üyenin oturumunda çalışma alanının kullanılamadığını doğrulayın. Ardından oluşturduğu dosya isteklerinin geçersiz kılındığını denetleyin. Kalan istek veya paylaşım URL'lerini elle kapatın.

<figure class="help-screenshot"><a href="/screenshots/workspace-team-overview-2026-10-12.webp"><img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="“Eski üyenin erişiminin kaldırıldığını doğrulayın” için örnek: üyeleri, rolleri ve davet durumlarını listeleyen dosya.dev çalışma alanı ekip görünümü." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>“Eski üyenin erişiminin kaldırıldığını doğrulayın” için örnek: üyeleri, rolleri ve davet durumlarını listeleyen dosya.dev çalışma alanı ekip görünümü. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Kalıcı etkiler ve etkin kalan öğeler

Üyelik satırı hemen silinir ve geri yüklenemez. Dönmek için yeni davet veya bağlantı kabul edilmelidir. Ardından favoriler, klasör grupları ve kişinin oluşturduğu dosya istekleri temizlenir. Erişim kaldırma kesinleştiğinden temizlik hataları işlemi geri almaz ve dışarıya iletilmez. Bu yüzden yönetici hiçbir isteğin açık kalmadığını doğrulamalıdır.

Mevcut dosyalar çalışma alanında kalır. Kişinin oluşturduğu paylaşım bağlantıları etkin kalır; yönetici bildirimi bunların sayısını içerir. Üyeyi kaldırmak tek başına bağlantıları geçersiz kılmaz.

## Beklenen sonuç

Eski üye Ekip bölümünde görünmez ve çalışma alanını yeniden açamaz. Kalan her dosya isteği denetlenip geçersiz kılınır. Bilinçli olarak etkin bırakılan paylaşım bağlantıları kaydedilir.

## Sorun giderme

**Cannot remove the workspace owner. Transfer ownership first.** Yeniden denemeden önce sahiplik devrini tamamlayın.

**You don’t have permission to remove members.** **Rolleri yönet** iznine sahip birinden yardım isteyin.

**Herkese açık URL hâlâ açılıyor.** Üyeyi kaldırmak paylaşım bağlantılarını bilerek korur. Erişim sürmesin istiyorsanız ilgili bağlantıyı Paylaşılanlar bölümünden geçersiz kılın.

**Eski üyenin dosya isteği hâlâ yükleme kabul ediyor.** Kaldırma sonrası istek temizliği denenir, ancak garanti değildir. **Dosya istekleri** bölümünde o hesabın oluşturduğu kayıtları bulun. Kalan her URL'yi geçersiz kılın.

## İlgili rehberler

- [Ekip üyesi davet edin](/workspaces/invite-team)
- [Üyeyi kaldırın](/workspaces/member-removal)
