---
{
  "articleId": "hc-workspace-assign-custom-role",
  "locale": "tr",
  "revision": 2,
  "title": "Çalışma alanı üyesine özel rol atayın",
  "summary": "Başka bir üyeye mevcut özel rolü atayın. Verebileceğiniz izinlerin sınırını aşmayın; önbellekler yenilendikten sonra erişimi doğrulayın.",
  "category": "workspaces",
  "articleSlug": "workspace-assign-custom-role",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/teams.tsx, apps/web/src/lib/role-grant.ts, apps/api/src/pages/api/team/members/[id].ts ve packages/test-harness/tests/roles-enforcement.int.test.ts temel alınarak yerel ortamda incelendi. Canlı ortamda hiçbir üye değiştirilmedi.",
  "related": [
    "hc-workspace-roles",
    "hc-workspace-change-role"
  ],
  "keywords": [
    "çalışma alanı özel rol atama",
    "Çalışma alanı özel rolleri",
    "dosya.dev yardım",
    "ekip bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "d76ebfc99d27bf174ae1a9bc334750068a738d4526dd2180ec3e811ac0ca42ab"
}
---
Özel rol atamak üyenin izinlerini değiştirir, mevcut klasör sınırını korur. İşlemi yapan kişide **Rolleri yönet** ve hedef rolün verdiği tüm izinler bulunmalıdır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-assign-custom-role-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-assign-custom-role-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-assign-custom-role-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-assign-custom-role-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-assign-custom-role-help-workflow-2026-10-14.webp" alt="Uygun üyeyi, izin ve koşul incelemesini, Role updated onayını ve üye oturumunda izin verilen ve verilmeyen işlemlerin sınanmasını gösteren dört adımlı özel rol atama şeması." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Yalnızca düzenleyen kişinin verebildiği izinlerle sınırlı bir rol atayın. Ardından üye oturumunda izin verilen bir işlemi ve izin verilmeyen bir işlemi sınayın. <a class="workflow-map-full" href="/screenshots/workspace-assign-custom-role-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-assign-custom-role-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-assign-custom-role-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

- İlgili çalışma alanında **Ekip** bölümünü açıp üyeyi adından ve e-posta adresinden belirleyin.
- Önce **Mevcut roller** altında özel rolü inceleyin; yalnızca adına bakarak izinlerini anlayamazsınız.
- Bu atama yönetici erişimini kaldırıyorsa güvendiğiniz başka bir kişide **Rolleri yönet** izninin kaldığından emin olun.

## Adımlar

1. Kişiyi **Üyeler** altında bulun. Satırın mevcut sahibe ait olmadığını ve **siz** olarak işaretlenmediğini doğrulayın.
2. **Rol izinlerini görüntüle** içinde rolün açık izinlerini, erişim koşullarını ve kullanım sınırlarını inceleyin.
3. **Rol: _üye adı_** seçicisini açıp özel rolü seçin. Sahip olduğunuzdan fazla izin veren seçenekler kullanılamaz.
4. Adı belirtilen üyenin seçili role atandığını bildiren **Rol güncellendi** onayını bekleyin.
5. Üyeden dosya.dev’i yeniden yüklemesini isteyin. Dağıtık üyelik ve izin önbelleklerinin aynı duruma gelmesi yaklaşık 60 saniye sürebilir.
6. Üyenin oturumunda, gerçek müşteri verisi kullanmadan izin verilen bir görevi yapın ve bilerek izin verilmeyen bir görevi deneyin.

<figure class="help-screenshot"><a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp"><img src="/screenshots/workspace-custom-role-editor-2026-10-12.webp" alt="“Çalışma alanı üyesine özel rol atama” için örnek: dosya.dev özel rol düzenleyicisinde atama öncesi çalışma alanı izinleri." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>“Çalışma alanı üyesine özel rol atama” için örnek: dosya.dev özel rol düzenleyicisinde atama öncesi çalışma alanı izinleri. <a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Atamanın etkileri

Rol değişikliğiyle **Sahip** atanamaz, kendi satırınız değiştirilemez ve mevcut sahibin rolü düşürülemez. Sahiplik ayrı devir denetimiyle aktarılır. Yalnızca rol güncellendiğinde **Bir klasörle sınırla** değişmez; rol izinleri ve klasör alt ağacı birlikte geçerlidir.

Etkilenen üyeye eski ve yeni rolü, kaybettiği izinleri açıklayan bir rol değişikliği bildirimi gider. Aynı izin verme sınırına uyan başka bir yönetici işlemi geri alabilir.

## Beklenen sonuç

Ekip satırı özel rolü gösterir. Üye önceki klasör sınırları içinde kalır. İzin verilen denetimler çalışır; bilerek izin verilmeyen işlem ya gösterilmez ya da reddedilir.

## Sorun giderme

**You don’t have permission to manage this member.** Rolünüzde **Rolleri yönet** izni yoktur.

**You don’t have permission to assign this role.** Açık izinlerden en az biri sizde yoktur. Daha dar kapsamlı rol kullanın veya çalışma alanı sahibinden yardım isteyin.

**Önceki erişim hâlâ çalışıyor.** Yaklaşık bir dakika bekleyip üye oturumunu yeniden yükleyin ve kontrollü denemeyi tekrarlayın.

## İlgili rehberler

- [Rolleri anlama](/workspaces/roles)
- [Üye rolünü değiştirme](/workspaces/workspace-change-role)
