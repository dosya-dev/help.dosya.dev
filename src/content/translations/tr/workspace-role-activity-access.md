---
{
  "articleId": "hc-workspace-role-activity-access",
  "locale": "tr",
  "revision": 2,
  "title": "Özel role etkinlik günlüğü erişimi verin",
  "summary": "Özel role tüm çalışma alanı etkinliklerine erişim verin. Etkinlik sayfasını ve inceleme alanlarını doğrulayın; gizli kaynakların gizlilik sınırlarını koruyun.",
  "category": "workspaces",
  "articleSlug": "workspace-role-activity-access",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/role-create.tsx, apps/web/src/pages/activity.tsx, apps/api/src/pages/api/activity.ts, apps/api/src/pages/api/team.ts ve packages/test-harness/tests/activity.int.test.ts temel alınarak yerel ortamda incelendi. Canlı ortamda rol düzenlenmedi.",
  "related": [
    "hc-workspace-roles",
    "hc-workspace-change-role"
  ],
  "keywords": [
    "çalışma alanı rolü etkinlik erişimi",
    "Çalışma alanı özel rolleri",
    "dosya.dev yardım",
    "ekip bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "9489c6e903aac10a16cd6f3824be44763a6b1d76e335a4dd5fb14b2a505e09e9"
}
---
**Etkinlik günlüğünü görüntüle** tüm çalışma alanının denetim kayıtlarını görme izni verir. Bu izin yoksa tam Etkinlik uç noktası 403 döndürür; Ekip kenar çubuğu yalnızca mevcut üyenin kendi olaylarını gösterir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-role-activity-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-role-activity-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-role-activity-access-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-role-activity-access-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-role-activity-access-help-workflow-2026-10-14.webp" alt="Sayfaya giriş iznini, Role updated onayını, Action ve Member filtrelerine erişimi ve gizli adların korunmasını gösteren dört adımlı etkinlik rolü şeması." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Etkinlik günlüğünü görüntüle izni sayfaya girişi denetler. İşlem filtresi üye listesine erişim olmadan çalışır. Üye seçenekleri için Ekip üyelerini görüntüle izni de gerekir. <a class="workflow-map-full" href="/screenshots/workspace-role-activity-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-role-activity-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-role-activity-access-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

- Düzenleyen kişide **Rolleri yönet** izni gerekir. **Etkinlik günlüğünü görüntüle** iznini verebilmesi için kendisinde de bulunmalıdır.
- Etkinlik sayfasına girişi doğrudan **Etkinlik günlüğünü görüntüle** denetler. Klasörle sınırlı üye, tüm çalışma alanını kapsayan sayfayı yine açamaz.
- Etkinliklerde gizli kalması gereken IP, cihaz, oturum ve işlem üstverileri bulunabilir.

## Adımlar

1. **Çalışma alanı ayarları → Roller ve izinler** bölümünü açıp ilgili özel rol için **Düzenle** seçin.
2. **Çalışma alanı genel ayarları** altında **Etkinlik günlüğünü görüntüle** açın. Rolün ilgisiz hassas izinlerini de inceleyin.
3. **Değişiklikleri kaydet** seçip **Rol güncellendi — Rol ve izinleri kaydedildi.** onayını bekleyin.
4. Gerekirse rolü kontrollü bir üyeye atayın. Yaklaşık 60 saniye bekleyip oturumunu yeniden yükleyin.
5. **Etkinlik günlüğü** bölümünü açıp **İşlem** filtresi uygulayın. **Üye** filtresini yalnızca rolde **Ekip üyelerini görüntüle** izni de varsa kullanın.
6. Bilinen bir olayı genişletin. İzin verilen ayrıntıların göründüğünü, gizli veya kilitli kaynak adlarının ise gösterilmediğini doğrulayın.

<figure class="help-screenshot"><a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp"><img src="/screenshots/workspace-custom-role-editor-2026-10-12.webp" alt="“Özel role etkinlik günlüğü erişimi verme” için örnek: dosya.dev özel rol düzenleyicisinde atama öncesi çalışma alanı izinleri." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>“Özel role etkinlik günlüğü erişimi verme” için örnek: dosya.dev özel rol düzenleyicisinde atama öncesi çalışma alanı izinleri. <a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Erişimin sonuçları

Rol tanımı değişince o özel role sahip tüm üyeler etkilenir. İzin değişiklikleri, kazanılan ve kaybedilen işlemleri açıklayan bildirimler oluşturur. Etkinlik sayfası her seferinde 30 kayıt ister; Kategori, Üye ve İşlem filtrelerini sunar.

Etkinlik izni dosya görünürlüğünü, kilitleri veya klasör kapsamını aşmaz. Denetim bilgisi verir; hedef kaynağı açma veya geri yükleme izni vermez. **Ekip üyelerini görüntüle** yalnızca Üye filtresini doldurur. İşlem filtresi bu izin olmadan da kullanılabilir.

## Beklenen sonuç

Test üyesi tam Etkinlik sayfasını yükleyip filtreleyebilir ve izin verilen ayrıntıları inceleyebilir. Diğer erişim denetimlerinin dışladığı adlara veya içeriğe yine erişemez.

## Sorun giderme

**You don’t have permission to view workspace activity.** Yeni rol henüz yayılmamıştır, izin anahtarı kaydedilmemiştir veya yanlış çalışma alanı etkindir.

**Etkinlik sayfası hâlâ kullanılamıyor.** **Etkinlik günlüğünü görüntüle** izninin kaydedildiğini doğrulayın. Klasör kısıtını yalnızca üyeye tüm çalışma alanını denetleme kapsamı gerçekten gerekiyorsa kaldırın.

**Üye filtresinde seçenek yok.** İnceleyen kişinin üye listesine ihtiyacı varsa **Ekip üyelerini görüntüle** ekleyin. Bu izin olmadan Kategori ve İşlem filtrelerini kullanın.

**Bir alan eksik.** Her olay tüm inceleme değerlerini kaydetmez. Sunucudaki gizlilik işlemleri de bu alanı bilerek kaldırmış olabilir.

## İlgili rehberler

- [Rolleri anlama](/workspaces/roles)
- [Üye rolünü değiştirme](/workspaces/workspace-change-role)
