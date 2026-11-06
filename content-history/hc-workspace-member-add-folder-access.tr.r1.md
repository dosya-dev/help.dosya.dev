---
{
  "articleId": "hc-workspace-member-add-folder-access",
  "locale": "tr",
  "revision": 1,
  "title": "Çalışma alanı üyesinin klasör erişimini ayarlayın",
  "summary": "Başka bir çalışma alanı üyesini silinmemiş tek klasörle sınırlayın. İstemcilerdeki kapsamı öğrenip dağıtık önbellekler yenilenince sınırı doğrulayın.",
  "category": "workspaces",
  "articleSlug": "workspace-member-add-folder-access",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/teams.tsx, apps/api/src/pages/api/team/members/[id].ts, packages/test-harness/tests/member-anchor.int.test.ts ve packages/test-harness/tests/roles-enforcement.int.test.ts üzerinden yerel inceleme yapıldı. Canlı ortamda üyelik değiştirilmedi.",
  "related": [
    "hc-invite-team",
    "hc-workspace-member-removal"
  ],
  "keywords": [
    "çalışma alanı üyesi klasör erişimi",
    "çalışma alanı üyelik süreci",
    "dosya.dev yardım",
    "ekip için bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "38c32e354d7487aa3e77735a0b5b8e891043ba8e48b188a8fc50f172130754bf"
}
---
**Bir klasörle sınırla**, üyenin web uygulaması, masaüstü senkronizasyonu, WebDAV ve S3 erişimini o klasör ve alt öğeleriyle sınırlar. Alt ağaçta hangi işlemleri yapabileceğini yine rol izinleri belirler.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-member-add-folder-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-add-folder-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-add-folder-access-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-member-add-folder-access-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-member-add-folder-access-help-workflow-2026-10-14.webp" alt="Uygun üyeyi, silinmemiş kök klasörü, Folder access updated iletisini ve alt ağacın içiyle dışındaki denemeleri gösteren dört adımlı klasör erişimi şeması." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Çalışma alanı sahibi olmayan üyeyi silinmemiş tek klasörle sınırlayın. Önbelleklerin güncellenmesini bekleyip kullandığı her istemcide sınırın iki tarafını da sınayın. <a class="workflow-map-full" href="/screenshots/workspace-member-add-folder-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-add-folder-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-add-folder-access-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

- Yöneticinin **Ekibe erişim**, **Ekip üyelerini görüntüle** ve **Rolleri yönet** izinleri olmalıdır.
- Hedef, çalışma alanı sahibi veya işlemi yapan hesap olamaz.
- Aynı çalışma alanında var olan ve çöp kutusunda olmayan bir klasör seçin. Daha sonra taşımak veya silmek üyenin erişebildiği içeriği değiştirebilir.

## Adımlar

1. **Ekip** bölümünü açıp üyeyi e-posta adresiyle bulun. Mevcut rolünü ve **Tüm çalışma alanı** durumunu doğrulayın.
2. Üye satırında, ipucu **Klasör erişimini ayarla** olan klasör düğmesini seçin.
3. **Klasör erişimi** penceresinde **Klasör seç…** seçin. Mevcut çalışma alanına göz atıp hedef olarak silinmemiş klasörü seçin.
4. **Bu kişi için ne değişir** açıklamasını okuyun. **Kaydet** seçeneğini seçip **Klasör erişimi güncellendi** iletisini bekleyin.
5. Üyeden sayfayı yenilemesini isteyin. Dağıtık üyelik önbelleklerinin eski klasör kapsamını bırakması yaklaşık 60 saniye sürebilir.
6. Üye oturumunda, kullandığı her istemciden alt ağacın içindeki bir öğeyi açın ve dışında olduğunu bildiğiniz bir öğeye erişmeyi deneyin.

<figure class="help-screenshot"><a href="/screenshots/workspace-team-overview-2026-10-12.webp"><img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="“Üyenin klasör erişimini ayarlayın” rehberi için örnek: üyeleri, rolleri ve davet durumlarını listeleyen dosya.dev çalışma alanı ekip görünümü." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>“Üyenin klasör erişimini ayarlayın” rehberi için örnek: üyeleri, rolleri ve davet durumlarını listeleyen dosya.dev çalışma alanı ekip görünümü. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Kapsam ve geri alma

Sunucu, bulunmayan veya başka çalışma alanındaki klasörü **Folder not found in this workspace** ile reddeder. **The workspace owner cannot be confined to a folder** ve **You cannot limit your own folder access** durumlarını da reddeder.

Sınırlandırılan üye genel bakış, arama, paylaşım, dosya, WebDAV, S3 ve masaüstü senkronizasyonu sonuçlarını belirlenen kapsamda görür. Çalışma alanı ayarları, Ekip ve tüm Etkinlik günlüğü kullanılamaz. **Temizle** seçilip kaydedilince kapsam tüm çalışma alanına döner. Üye bu kısıtı kendi sınırlı erişimi içinden kaldıramaz.

## Beklenen sonuç

Ekip satırında seçilen klasörün adı görünür. Klasörün içeriğinde üyenin rol izinleri uygulanır. Alt ağaç dışındaki bilinen kaynaklar, kullanılan her istemcide görünmez veya erişim reddedilir.

## Sorun giderme

**Güncellenemedi.** Ekip bölümünü yenileyin. Klasörün var olduğunu, çöp kutusunda olmadığını doğrulayın.

**Üye dışarıdaki bir öğeyi hâlâ görüyor.** Yaklaşık bir dakika bekleyin. İstemciyi yenileyin veya yeniden bağlayıp aynı denetimi tekrarlayın.

**Üye beklenenden fazla erişim kaybetti.** Klasör kapsamını ve rolü birlikte doğrulayın. Kısıtlama, eksik dosya, sayfa veya protokol izinlerini hiçbir zaman vermez.

## İlgili rehberler

- [Ekip üyesi davet edin](/workspaces/invite-team)
- [Üyeyi kaldırın](/workspaces/member-removal)
