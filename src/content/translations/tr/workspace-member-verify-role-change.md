---
{
  "articleId": "hc-workspace-member-verify-role-change",
  "locale": "tr",
  "revision": 3,
  "title": "Üyenin rolü değiştikten sonra erişimini inceleyin",
  "summary": "Rol değişikliğinden sonra üyenin gerçek erişimini inceleyin. İzin önbelleğinin yenilenme süresini hesaba katıp hem korunan hem kaldırılan izinleri doğrulayın.",
  "category": "workspaces",
  "articleSlug": "workspace-member-verify-role-change",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/teams.tsx, apps/api/src/pages/api/team/members/[id].ts, apps/api/src/lib/team/role-copy.ts ve packages/test-harness/tests/roles-enforcement.int.test.ts temel alınarak yerel ortamda incelendi. Canlı ortamdaki roller değiştirilmedi.",
  "related": [
    "hc-invite-team",
    "hc-workspace-member-removal"
  ],
  "keywords": [
    "çalışma alanı üyesi rol değişikliğini doğrulama",
    "Çalışma alanı üyeliği yaşam döngüsü",
    "dosya.dev yardım",
    "ekip bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "6c4936f8c3a9388a47c81990b87efd638d34130319980662f353dd0a5dfb7fae"
}
---
Başarılı rol değişikliği üyeliği hemen günceller, kök klasör sınırını korur ve etkilenen kişiye önceki rolü, yeni rolü ve kaybedilen izinleri açıklayan bildirim gönderir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-member-verify-role-change-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-verify-role-change-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-verify-role-change-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-member-verify-role-change-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-member-verify-role-change-help-workflow-2026-10-14.webp" alt="Kaydedilen rozeti, korunan klasör sınırını, bir dakikalık önbellek yenilenmesini ve yeni kaldırılan bir işlemi gösteren dört adımlı rol değiştirme şeması." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Yalnızca rol değiştirildiğinde mevcut kapsamın korunduğunu doğrulayın. Güncellemelerin yayılmasını bekleyip kaldırılan izin için ret iletisini aynen kaydedin. <a class="workflow-map-full" href="/screenshots/workspace-member-verify-role-change-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-verify-role-change-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-verify-role-change-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

- Beklenen eski rolü, yeni rolü ve eklenen ya da kaybedilen izinlerin listesini edinin.
- Kontrollü bir üye oturumu kullanın. Yalnızca gezinme öğelerinin görünmesine bakarak erişim sonucuna varmayın.
- Dağıtık izin ve üyelik önbellekleri için yaklaşık 60 saniye bekleyin.

## Adımlar

1. **Ekip** bölümünü açıp üye satırının amaçlanan yeni rolü gösterdiğini doğrulayın.
2. Rolün altındaki satırda **Tüm çalışma alanı** veya mevcut klasör adını kontrol edin. Yalnızca rol güncellendiğinde bu sınır silinmemelidir.
3. Üyeden rol değişikliği bildirimini açıp eski rolü, yeni rolü ve kaybedilen erişim özetini planlanan değişiklikle karşılaştırmasını isteyin.
4. Bir dakikaya kadar bekleyip tüm açık dosya.dev sekmelerini yeniden yükleyin veya sınanan protokol istemcisini yeniden bağlayın.
5. Yeni izin verilen veya bilerek korunan bir işlemi yapın. Yan etkisi olan işlemlerde gözden çıkarılabilir dosya veya bağlantı kullanın.
6. Artık izin verilmemesi gereken bir işlemi deneyin. Zarar verebilecek tekrarlar yerine görünmeyen denetimi veya ret iletisini aynen kaydedin.

<figure class="help-screenshot"><a href="/screenshots/workspace-team-overview-2026-10-12.webp"><img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="“Üye rolü değiştikten sonra erişimi inceleme” için örnek: dosya.dev ekip görünümünde üyeler, roller ve davet durumları." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>“Üye rolü değiştikten sonra erişimi inceleme” için örnek: dosya.dev ekip görünümünde üyeler, roller ve davet durumları. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Sonucu yorumlama

Rol adı, bir işlemin yapılabileceğini kanıtlamaz. API gerçek izinleri okur. IP aralıkları, etkin saatler, kullanım sınırları ve klasör kısıtlaması ek sınırlar uygulayabilir. Sayfa izinleri de işlem izinlerinden ayrı olarak girişi denetler.

İzni olan başka bir yönetici rolü daha sonra eski hâline getirebilir. Ancak daha geniş rol etkinken tamamlanan işlemler otomatik olarak geri alınmaz.

## Beklenen sonuç

Ekip satırı, bildirim ve üye oturumundaki kontroller tutarlıdır: Amaçlanan işler yapılır, izni kaldırılan işler yapılamaz ve önceki klasör sınırı geçerliliğini korur.

## Sorun giderme

**İzin verilen işlem hâlâ reddediliyor.** İzinleri tekrar düzenlemeden önce sayfa erişimini, kök klasör sınırını, rol koşullarını ve kullanım sınırlarını kontrol edin.

**Kaldırılan işlem hâlâ yapılabiliyor.** Önbelleklerin güncellenmesini bekleyin. Yenileyin veya yeniden bağlanın. İsteğin çalışma alanını doğrulayın.

**Üye erişimi geri alamıyor.** Kişinin kendi rolünü değiştirmesi yasaktır. Farklı bir yönetici uygun başka bir rol atamalıdır.

## İlgili rehberler

- [Ekip üyesi davet etme](/workspaces/invite-team)
- [Üye kaldırma](/workspaces/member-removal)
