---
{
  "articleId": "hc-workspace-member-verify-accepted",
  "locale": "tr",
  "revision": 3,
  "title": "Daveti yeni kabul eden çalışma alanı üyesini doğrulayın",
  "summary": "Davetin etkin çalışma alanı üyeliğine dönüştüğünü, atanan rolü ve klasör kapsamını doğrulayın. Erişimi alıcının kendi oturumundan sınayın.",
  "category": "workspaces",
  "articleSlug": "workspace-member-verify-accepted",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/teams.tsx, apps/api/src/pages/api/invite/[token].ts, apps/api/src/pages/api/team.ts, apps/api/src/lib/notifications/catalog.ts ve packages/test-harness/tests/team.int.test.ts temel alınarak yerel ortamda incelendi. Canlı ortamdaki hiçbir hesap çalışma alanına katılmadı.",
  "related": [
    "hc-invite-team",
    "hc-workspace-member-removal"
  ],
  "keywords": [
    "çalışma alanı üyesi kabulünü doğrulama",
    "Çalışma alanı üyeliği yaşam döngüsü",
    "dosya.dev yardım",
    "ekip bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "bb6b2c246fd0b3f4aa13369abdedbf0d8e2e959f5c064c5df324a5f799545747"
}
---
Kabul yalnızca e-postası davetle eşleşen oturum açmış hesapta başarılı olur. Sunucu üyeliği oluşturup daveti aynı işlemde kabul edildi olarak işaretler; ardından genel bakış sayfasına yönlendirir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-member-verify-accepted-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-verify-accepted-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-verify-accepted-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-member-verify-accepted-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-member-verify-accepted-help-workflow-2026-10-14.webp" alt="Kabul öncesi sayıları, bekleyen satırın kalkmasını, tam üye satırını ve izin verilen/verilmeyen erişim testlerini gösteren davet kabulünü doğrulayan dört adımlı şema." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Kabulü hem Ekip içinde hem alıcı oturumunda doğrulayın. Bekleyen satırın kaybolması tek başına geçerli izinleri kanıtlamaz. <a class="workflow-map-full" href="/screenshots/workspace-member-verify-accepted-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-verify-accepted-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-verify-accepted-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

- Erişim bilgilerini istemeden, alıcıya kullandığı hesabın e-postasını sorun.
- Beklenen çalışma alanını, rolü ve varsa amaçlanan klasör sınırını yazılı tutun.
- Ekip sayfasını inceleyen kişide **Ekibe erişim** ve **Ekip üyelerini görüntüle** gerekir.

## Adımlar

1. Davet edilen çalışma alanında **Ekip** bölümünü açıp güncel **Üyeler** ve **Bekleyen davetler** sayılarını not edin.
2. Alıcıdan davet edilen tam e-postayla oturum açmışken daveti açmasını ve kabul denetimini seçmesini isteyin.
3. Ekip bölümünü yeniden yükleyip e-postanın **Bekleyen davetler** içinden kalktığını doğrulayın.
4. Kişiyi **Üyeler** altında bulun. Adını, e-postasını, rolünü ve **Tüm çalışma alanı** veya klasör etiketini doğrulayın.
5. Üye profilini açıp **Katılma tarihi** ve **Son etkinlik** bilgilerini inceleyin. İlk kayıtlı işlemden önce **Henüz etkinlik yok** görünmesi geçerlidir.
6. Alıcının oturumunda istemciyi yeniden yükleyip amaçlanan bir işlemi ve izin verilmeyen bir işlemi sınayın.

<figure class="help-screenshot"><a href="/screenshots/workspace-team-overview-2026-10-12.webp"><img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="“Daveti yeni kabul eden çalışma alanı üyesini doğrulama” için örnek: dosya.dev ekip görünümünde üyeler, roller ve davet durumları." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>“Daveti yeni kabul eden çalışma alanı üyesini doğrulama” için örnek: dosya.dev ekip görünümünde üyeler, roller ve davet durumları. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Kabul neleri değiştirir?

Geçerli kabul tek üyelik ekler, daveti kabul edildi olarak işaretler, `member_joined` kaydeder ve `/dashboard` adresine yönlendirir. Sahiplere ve yöneticilere kişi, çalışma alanı, rol ve izin özetini belirten katılma bildirimi gider.

Alan adı ilkesi veya çalışma alanı üye sınırı, daveti tüketmeden katılımı reddedebilir. Kişi zaten üyeyse dosya.dev ikinci üyelik oluşturmadan daveti kabul edildi olarak işaretleyip yönlendirir.

## Beklenen sonuç

Ekip, beklenen rol ve kapsamla tek etkin üye gösterir. Bekleyen satır kalkar. Alıcının izin ve ret testleri bu geçerli ayarlarla eşleşir.

## Sorun giderme

**This invite was sent to … You’re logged in as ….** Çıkış yapıp davet adresinin hesabını kullanın. Davet başka hesaba atanamaz.

**This invite has expired, been revoked, or already been accepted.** Yeni davet oluşturmadan davet edenden Ekip bölümünü incelemesini isteyin.

**Satır görünüyor ama erişim eski.** Rolü değiştirmeden yaklaşık 60 saniye bekleyip yeniden yükleyin ve tekrar sınayın.

## İlgili rehberler

- [Ekip üyesi davet etme](/workspaces/invite-team)
- [Üye kaldırma](/workspaces/member-removal)
