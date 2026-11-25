---
{
  "articleId": "hc-workspace-policy-member-test",
  "locale": "tr",
  "revision": 3,
  "title": "İlke değişikliğini normal üye olarak doğrulayın",
  "summary": "Çalışma alanı ilkesini normal üye oturumunda doğrulayın. Ret veya başarı sonucunu aynen kaydedin; rol, sayfa, kapsam ve önbellekteki ayarların etkilerini ayırt edin.",
  "category": "workspaces",
  "articleSlug": "workspace-policy-member-test",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/settings.tsx, apps/web/src/pages/role-create.tsx, apps/api/src/pages/api/workspaces/[id]/settings.ts, apps/api/src/lib/kv-cache.ts ve packages/test-harness/tests/roles-enforcement.int.test.ts temel alınarak yerel ortamda incelendi. Canlı ortamdaki ayarlar değiştirilmedi.",
  "related": [
    "hc-workspace-policies",
    "hc-workspace-roles"
  ],
  "keywords": [
    "çalışma alanı ilkesi üye testi",
    "Çalışma alanı ilkelerinin uygulanması",
    "dosya.dev yardım",
    "ekip bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "f210504dceff0c67ef343f038d1f0b0e64f9961abf4dd468e2b663065f85f124"
}
---
Sahip erişimi izin sorunlarını gizleyebileceği için ilkeleri yönetici olmayan bir hesapla doğrulayın. Ayar veya rol değişikliği yayıldıktan sonra kontrollü tek bir işlemi sınayın.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-policy-member-test-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-policy-member-test-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-policy-member-test-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-policy-member-test-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-policy-member-test-help-workflow-2026-10-14.webp" alt="Kesin kayıt onayını, geçerli rol ve kapsamı, 60 saniyelik güncellenmeyi ve kaydedilen tek işlem sonucunu gösteren dört adımlı üye ilkesi test şeması." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Tek kuralı değiştirin. Ayarlar güncellendi, Rol güncellendi veya Sınır güncellendi onayını bekleyip üye oturumundan durumu temsil eden tek bir sonuç kaydedin. <a class="workflow-map-full" href="/screenshots/workspace-policy-member-test-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-policy-member-test-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-policy-member-test-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

- Üyenin rolünü, kök klasör sınırını, etkin çalışma alanını, kullanılan istemciyi ve değişen ilkeyi kaydedin.
- Yüklenmesi, paylaşılması, yeniden adlandırılması veya silinmesi başka birini etkilemeyecek gözden çıkarılabilir içerik kullanın.
- Ayar ve üyelik önbellekleri dağıtık çalışma süreçlerinde kısa süre eski kalabilir.

## Adımlar

1. İzni olan yönetici hesabından tek ilke veya izni değiştirin. **Ayarlar güncellendi**, **Rol güncellendi** veya **Sınır güncellendi — Üst sınırınız kaydedildi.** onayını bekleyin.
2. **Ekip** içinde test üyesinin rolünü ve **Tüm çalışma alanı** veya klasör etiketini doğrulayın.
3. Yaklaşık 60 saniye bekleyip üyenin web sekmesini yeniden yükleyin veya protokol istemcisini yeniden bağlayın.
4. Üyenin doğru çalışma alanında olduğunu ve test için gereken sayfaya ulaşabildiğini doğrulayın.
5. Durumu temsil eden tek bir işlem yapın. Tekrar tekrar denemeden görünen sonucu veya sunucu hatasını aynen kaydedin.
6. Sonucu belirlenen ilke, rol izni, klasör sınırı ve varsa etkin saat, IP veya kullanım koşullarıyla karşılaştırın.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-security-2026-10-12.webp"><img src="/screenshots/workspace-policy-security-2026-10-12.webp" alt="“İlke değişikliğini normal üye olarak doğrulama” için örnek: dosya.dev çalışma alanında paylaşım, güvenlik ve üye işlemi ilkeleri." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>“İlke değişikliğini normal üye olarak doğrulama” için örnek: dosya.dev çalışma alanında paylaşım, güvenlik ve üye işlemi ilkeleri. <a href="/screenshots/workspace-policy-security-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Ret sonucunu anlama

**You don’t have access to …** sayfa erişim sınırını belirtir. **You don’t have permission …** işlem için gereken izni belirtir. Kaynağın bulunmaması, klasör kısıtından veya gizli içerikten kaynaklanabilir. Kota, uzantı, parola, bağlantı süresi, etkin saat, IP ve istek sıklığı iletileri ayrı denetimlerden gelir.

Birkaç denetimi aynı anda değiştirmek sonucu belirsizleştirir. Testten sonra geçici ayarları geri alın. İlkeleri daha sonra sıkılaştırmanın tamamlanmış işlemleri geri almadığını unutmayın.

## Beklenen sonuç

Normal üye, değiştirilen tek kuralın öngördüğü izin veya ret sonucunu alır. Test kaydında çalışma alanı, rol, kapsam, istemci, zaman ve ileti bulunur.

## Sorun giderme

**Sonuç eski ayara uyuyor.** Bir dakika bekleyin, yeniden yükleyin veya bağlanın ve tek bir yeni istek gönderin.

**Gezinme öğesi yok.** İşlem düzeyindeki izinden önce ilgili **Access …** iznini inceleyin.

**Web testi geçiyor ama protokol çalışmıyor.** **WebDAV kullan**, **S3 ağ geçidini kullan** veya **SFTP erişimi** iznini ve ağ geçidinin uygulayabildiği IP koşullarını doğrulayın.

## İlgili rehberler

- [Çalışma alanı ilkelerini belirleme](/workspaces/policies)
- [Rol seçme](/workspaces/roles)
