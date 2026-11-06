---
{
  "articleId": "hc-workspace-change-role",
  "locale": "tr",
  "revision": 1,
  "title": "Çalışma alanı üyesinin rolünü değiştirme",
  "summary": "Başka bir çalışma alanı üyesinin rolünü izin verme sınırları içinde değiştirin. Yeni erişimin ve rol değişikliği bildirimlerinin ne zaman devreye girdiğini doğrulayın.",
  "category": "workspaces",
  "articleSlug": "workspace-change-role",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde Ekip rol seçicisi, rol izni yardımcısı, üye güncelleme API’si, bildirim kataloğu ve üye rol sınırı ile bildirim testleri üzerinden yerel olarak doğrulandı. Canlı ortamda üye veya çalışma alanı değiştirilmedi.",
  "related": [
    "hc-workspace-roles",
    "hc-invite-team"
  ],
  "keywords": [
    "çalışma alanı rol değiştirme",
    "ekip izinlerini değiştirme",
    "üye erişim rolü",
    "ekip bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "3e292b5eee03108872a239b978c7caddca09924776a400d0328e994b9a9bea46"
}
---
Rol değişikliği, üyenin çalışma alanı izinlerini değiştirir. Rol yükseltilirse daha fazla dosya veya yönetim denetimi açılabilir. Rol düşürülürse yükleme, paylaşım, indirme, sayfa veya protokol erişimi hemen kalkabilir. Özel rolün adına güvenmek yerine izinlerini inceleyin.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-change-role-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-change-role-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-change-role-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-change-role-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-change-role-workflow-map-2026-10-14.webp" alt="Hedef seçimini, atanabilir rol kontrolünü, kaydedilen erişimi ve alıcı bildirimini gösteren üye rolü değiştirme akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Rol yöneticisi başka bir üye için uygun rolü seçer, ardından değişen izinleri o kişinin oturumunda doğrular. <a class="workflow-map-full" href="/screenshots/workspace-change-role-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-change-role-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-change-role-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Rolü kim değiştirebilir?

İşlemi yapan hesapta hedef çalışma alanı için **Rolleri yönet** izni gerekir. **Ekip** sayfası ayrıca **Ekibe erişim** ve **Ekip üyelerini görüntüle** gerektirir. Rol seçicisi yalnızca sahip olmayan başka bir üyenin satırında görünür. Kendi satırınızda ve mevcut sahibin satırında etiket gösterilir.

dosya.dev izin verme sınırı uygular: Hedef roldeki her açık izin, atamayı yapan kişide de bulunmalıdır. Bu kural yerleşik ve özel rolleri kapsar. Sahiplik ayrı devir denetimiyle aktarıldığından **Sahip** atanabilir roller arasında gösterilmez.

Rolü düşürmeden önce güvendiğiniz ikinci bir kişide **Rolleri yönet** izninin kalacağını doğrulayın. Kişi kendi rolünü değiştiremez; yönetici erişimini kaybeden biri aynı hesaptan bu erişimi geri alamaz.

## Adımlar

1. Doğru çalışma alanına geçip **Ekip** bölümünü açın.
2. **Üyeler** altında kişiyi adı ve e-posta adresiyle bulun. **siz** etiketli satırı kullanmayın.
3. **Rol** sütunundaki **Rol: _üye adı_** seçicisini açın.
4. İstenen yerleşik veya özel rolü seçin. İzinlerinizi aşan roller gösterilmez ya da devre dışıdır.
5. Üyeyi ve yeni rolünü belirten **Rol güncellendi** iletisini bekleyin.
6. Üyeden açık dosya.dev sekmelerini yeniden yüklemesini isteyin. Ardından erişiminin sürmesi gereken bir işlemi ve artık yapamaması gereken bir işlemi sınayın.

<figure class="help-screenshot"><a href="/screenshots/workspace-team-overview-2026-10-12.webp"><img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="Çalışma alanının Ekip tablosunda sahip olmayan üyenin yanındaki rol seçicisi ve altında tüm çalışma alanına erişim durumu." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Rol seçicisi, üyeliği kaldırmadan veya mevcut klasör sınırını silmeden izinleri değiştirir. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Üye için neler değişir?

Yeni rol hemen kaydedilir. Etkilenen üyeye önemli uygulama içi bildirim, e-posta ve etkinse anlık bildirim gider. Bildirim eski ve yeni rolleri, işlemi yapan kişiyi, yeni erişimi ve kaybedilen izinleri belirtir. Çalışma alanı yöneticilerine değişikliğin ayrı bir uygulama içi kaydı gönderilir.

Yalnızca `role_id` değiştirildiğinde üyenin **Bir klasörle sınırla** ayarı korunur. Rol izinleri ve klasör sınırı birlikte geçerlidir; daha geniş rol seçmek kişiyi atanan klasörün dışına çıkarmaz.

Açık istemciler eski izin sonucunu kısa süre tutabilir. Üye bildiriminde yeniden yükleme açıkça istenir; dağıtık izin önbelleklerinin aynı duruma gelmesi yaklaşık 60 saniye sürebilir. Doğru rol hâlâ eskisi gibi davranıyorsa bir dakika bekleyin, yeniden yükleyin ve durumu temsil eden tek bir işlemi tekrarlayın.

## Reddedilen değişikliği çözme

- **You don't have permission to manage this member**, işlemi yapan kişide **Rolleri yönet** izni olmadığını belirtir.
- **You don't have permission to assign this role**, seçilen rolün kişide bulunmayan en az bir izin içerdiğini belirtir. Değişikliği çalışma alanı sahibinden isteyin veya daha dar kapsamlı rol seçin.
- **You cannot change your own role**, kişinin kendi izinlerini artırmasını ve yanlışlıkla erişimini kaybetmesini önler. İzni olan başka bir hesap kullanın.
- **Ownership is transferred, not assigned. Use the transfer control.** Bu rol listesi yerine çalışma alanı sahipliğini devretme işlemini kullanın.
- **Cannot change the workspace owner's role. Transfer ownership first.** Devri tamamlayıp gerekirse önceki sahibin rolünü değiştirin.
- **Invalid role**, silinmiş veya başka çalışma alanına ait özel rolü belirtebilir. **Ekip** bölümünü yeniden yükleyip güncel listeden seçin.

**Rolleri yönet** iznini koruyan ve izin verme sınırına uyan başka bir üye rol değişikliğini geri alabilir. Arada kaldırılan erişim, izin veren bir rol yeniden atanana kadar kullanılamaz.

## Beklenen sonuç

Üye satırı seçilen rolü gösterir. İzin verilen denetimler rolün güncel izinleriyle eşleşir, klasör sınırı ayarlandığı gibi kalır ve üyeye erişim değişikliğini açıklayan bildirim gider.

## İlgili rehberler

- [Çalışma alanı rolleri](/workspaces/roles)
- [Ekip üyesi davet etme](/workspaces/invite-team)
