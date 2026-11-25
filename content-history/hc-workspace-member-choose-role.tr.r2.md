---
{
  "articleId": "hc-workspace-member-choose-role",
  "locale": "tr",
  "revision": 2,
  "title": "Davet etmeden önce çalışma alanı rolünü seçin",
  "summary": "Davet etmeden önce yerleşik veya özel rol seçin. Davet edenin verebileceği izinlerle sınırlı kalın ve işin gerektirdiği en dar erişimi sınayın.",
  "category": "workspaces",
  "articleSlug": "workspace-member-choose-role",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/teams.tsx, apps/web/src/pages/role-create.tsx, apps/api/src/pages/api/team/invite.ts, apps/api/src/pages/api/invite/[token].ts ve apps/api/src/lib/role-rank.ts temel alınarak yerel ortamda incelendi. Canlı ortamda davet oluşturulmadı.",
  "related": [
    "hc-invite-team",
    "hc-workspace-member-removal"
  ],
  "keywords": [
    "çalışma alanı üyesi rol seçme",
    "Çalışma alanı üyeliği yaşam döngüsü",
    "dosya.dev yardım",
    "ekip bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "15673f53a307bd8f9011b34cd12dbc8cb5a7e34bb2b01d1ffe4bb5ca907faf26"
}
---
Davette kayıtlı rol, davet kabul edilince yeni üyenin izinlerini belirler. Özel rol adı tek başına güvenlik açısından bir anlam taşımaz; rolü sunduğu işlemlere göre seçin.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-member-choose-role-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-choose-role-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-choose-role-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-member-choose-role-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-member-choose-role-help-workflow-2026-10-14.webp" alt="İş gereksinimlerini, izin ve kısıt incelemesini, tam adrese e-posta davetini ve esas alınacak Pending invites ile Team kontrollerini gösteren dört adımlı rol seçme şeması." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Özel rolü Bekleyen davetler ve Ekip üzerinden doğrulayın. Herkese açık kabul sayfası, kayıtlı özel rolü uygularken Üye gösterebilir. <a class="workflow-map-full" href="/screenshots/workspace-member-choose-role-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-choose-role-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-choose-role-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

- Hesabınızda **Üye davet et** izni gerekir. Yalnızca tüm açık izinlerine sahip olduğunuz rolleri sunabilirsiniz.
- **Sahip** davetle atanamaz; sahiplik devir akışıyla aktarılır.
- Doğrudan e-posta daveti yedi gün geçerlidir ve alıcının adresine bağlıdır.

## Adımlar

1. Kişinin gerçekten ihtiyaç duyduğu sayfaları, dosya işlemlerini, ekip görevlerini ve protokol erişimini listeleyin.
2. Her aday rol için **Rol izinlerini görüntüle** açıp 36 anahtarın tamamını ve varsa IP, etkin saat veya kullanım kısıtlarını inceleyin.
3. Gerekli işi yapmaya izin veren en dar rolü tercih edin. Sayfa erişimi ile işlem izinlerinin ayrı olduğunu unutmayın.
4. **Ekip → Çalışma alanına davet → E-postayla davet** açıp alıcının tam adresini ekleyin.
5. **Rol** altında incelediğiniz değeri seçip **Davet gönder** seçin.
6. **Davetler gönderildi** onayını doğrulayın. Yeni **Bekleyen davetler** satırındaki rolü tam olarak inceleyin; daveti kabul eden üyenin rolünü **Ekip** içinde doğrulayın.

<figure class="help-screenshot"><a href="/screenshots/workspace-team-overview-2026-10-12.webp"><img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="“Davet etmeden önce çalışma alanı rolü seçme” için örnek: dosya.dev ekip görünümünde üyeler, roller ve davet durumları." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>“Davet etmeden önce çalışma alanı rolü seçme” için örnek: dosya.dev ekip görünümünde üyeler, roller ve davet durumları. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Rol sınırları

Yerleşik **Görüntüleyen** okumaya yöneliktir. **Üye** günlük dosya işlerini yapar; **Yönetici** üyeleri ve çalışma alanı içeriğini yönetir. Bu özetlere güvenmek yerine gerçek izinleri doğrulayın. Özel roller, oluşturanın verebileceği izinlerle sınırlı olmak üzere izin listesindeki her türlü bileşimi içerebilir.

Alıcı, daveti kabul ederken sunulan rolü değiştiremez. Davet açılış sayfasının GET isteği her özel rolü **Üye** olarak etiketler; kabul POST isteği ise kayıtlı özel rol kimliğini uygular. Kabulden önce **Bekleyen davetler**, sonra **Ekip** üye satırını esas alın. Bekleyen satır yanlışsa daveti geçersiz kılıp yenisini oluşturun. Yeniden gönderme, ilk rolü korur.

## Beklenen sonuç

Bekleyen davet ve kabul sonrası Ekip satırları amaçlanan rolü gösterir. Rol izinleri davet edenin sınırına uyar; üye ilgisiz yönetim erişimi olmadan çalışabilir.

## Sorun giderme

**You don’t have permission to invite this role.** Tüm izinlerine sahip olduğunuz bir rol seçin veya daha fazla izni olan bir yöneticiye başvurun.

**Invalid role.** Ekip bölümünü yeniden yükleyin. Özel rol silinmiş veya başka çalışma alanına ait olabilir.

**An invite is already pending for this email.** Aynı daveti tekrar oluşturmak yerine satırı inceleyip daveti yeniden gönderin veya geçersiz kılın.

**Kabul sayfası özel rol için Üye diyor.** Bu, herkese açık davet GET isteğinin gösterim kısıtıdır. Kabulü yalnızca **Bekleyen davetler** kontrolünden sonra tamamlayın. Ardından **Ekip** içinde kayıtlı rolü doğrulayın.

## İlgili rehberler

- [Ekip üyesi davet etme](/workspaces/invite-team)
- [Üye kaldırma](/workspaces/member-removal)
