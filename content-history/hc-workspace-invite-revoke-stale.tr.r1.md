---
{
  "articleId": "hc-workspace-invite-revoke-stale",
  "locale": "tr",
  "revision": 1,
  "title": "Eski çalışma alanı davetini geçersiz kılın",
  "summary": "Bekleyen e-posta davetini geçersiz kılın. Erişim sağlayan eski URL'nin bunu bildiren yanıt verdiğini doğrulayın; hangi bildirimlerin ve üyeliklerin değişmediğini öğrenin.",
  "category": "workspaces",
  "articleSlug": "workspace-invite-revoke-stale",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/teams.tsx, apps/api/src/pages/api/team/invites/[id]/revoke.ts, apps/api/src/pages/api/invite/[token].ts ve packages/test-harness/tests/team.int.test.ts üzerinden yerel inceleme yapıldı. Canlı ortamda davet geçersiz kılınmadı.",
  "related": [
    "hc-workspace-pending-invites",
    "hc-workspace-invite-links"
  ],
  "keywords": [
    "eski çalışma alanı davetini geçersiz kılma",
    "çalışma alanı davet güvenliği",
    "dosya.dev yardım",
    "ekip için bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "9c5796e2778a68c75863088887866adb1f3122cfde490f71d4eb8354bdeb8bc3"
}
---
Geçersiz kılma, bekleyen e-posta davetini hemen kullanılamaz yapar. Daveti kabul etmiş üyeyi kaldırmaz. Kişi zaten katıldıysa üye kaldırma adımlarını izleyin.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-invite-revoke-stale-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-invite-revoke-stale-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-invite-revoke-stale-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-invite-revoke-stale-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-invite-revoke-stale-help-workflow-2026-10-14.webp" alt="Satır kimliğini, doğrulama penceresini, Invite revoked iletisini ve eski URL'nin geçersiz kılındığı yanıtını gösteren dört adımlı davet şeması." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Doğru bekleyen daveti geçersiz kılın. Eski URL'nin **This invite has been revoked** yanıtını verdiğini doğrulayın. <a class="workflow-map-full" href="/screenshots/workspace-invite-revoke-stale-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-invite-revoke-stale-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-invite-revoke-stale-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

- İşlemi yapan rolün, davetin çalışma alanında **Üye davet et** izni olmalıdır.
- Eski URL'yi yalnızca işlemden sonra denetimli bir sınama gerekiyorsa saklayın. İşlem başarılı olana kadar erişim bilgisi olarak koruyun.
- Hedef kişinin daveti daha önce kabul etmediğini doğrulayın.

## Adımlar

1. Davette adı geçen çalışma alanının **Ekip** bölümünü açın.
2. **Bekleyen davetler** altında alıcının e-postasını, rolünü, davet edeni ve kalan geçerlilik süresini eşleştirin.
3. Satırdaki **Geçersiz kıl** seçeneğini seçin. **Daveti geçersiz kıl** penceresindeki adresi yeniden okuyun.
4. **Geçersiz kıl** ile doğrulayıp **Davet geçersiz kılındı — Davet artık geçerli değil.** iletisini bekleyin.
5. Sayfa ekip verilerini yeniden yükleyince satırın **Bekleyen davetler** altından kaybolduğunu doğrulayın.
6. Sakladığınız URL'yi gizli oturumda açın. Katılım ekranı yerine **This invite has been revoked** yanıtını verdiğini doğrulayın.

<figure class="help-screenshot"><a href="/screenshots/workspace-pending-2026-10-10.webp"><img src="/screenshots/workspace-pending-2026-10-10.webp" alt="“Eski çalışma alanı davetini geçersiz kılın” için örnek: alıcı, rol ve davet denetimlerini içeren dosya.dev bekleyen davetler listesi." width="1440" height="820" loading="lazy" decoding="async" /></a><figcaption>“Eski çalışma alanı davetini geçersiz kılın” için örnek: alıcı, rol ve davet denetimlerini içeren dosya.dev bekleyen davetler listesi. <a href="/screenshots/workspace-pending-2026-10-10.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Etkiler ve geri alma

API, geçersiz kılma zamanını kaydeder. Sonraki davet sorguları HTTP 410 döndürür. Davet edilen e-posta adresine ait dosya.dev hesabı varsa bu hesaba uygulama içi bildirim gönderilir. Hesabı olmayan adrese ek e-posta gönderilmez.

Geçersiz kılınan davet geri yüklenemez. Aynı adrese daha sonra gönderilen davette yeni kimlik, belirteç, rol ve yedi günlük geçerlilik süresi olur. Kabul edilmiş üyelik etkilenmez.

## Beklenen sonuç

Eski satır görünmez ve URL geçersiz kılındığı için reddedilir. Önceden katılmış hiçbir üye bu işlem yüzünden çalışma alanı erişimini kaybetmez.

## Sorun giderme

**Already revoked.** Ekip bölümünü yenileyin. İşlemi başka yönetici tamamlamıştır.

**Invite not found.** Kayıt değiştirilmiş ya da kaldırılmış olabilir veya başka çalışma alanına aittir.

**Kişi hâlâ Üyeler altında görünüyor.** Daveti önceden kabul etmiştir. Etkin paylaşımlarını ve dosya isteklerini inceleyip üye kaldırma denetimini kullanın.

## İlgili rehberler

- [Bekleyen davetleri inceleyin](/workspaces/workspace-pending-invites)
- [Davet bağlantılarını kullanın](/workspaces/invite-links)
