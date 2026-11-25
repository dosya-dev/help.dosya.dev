---
{
  "articleId": "hc-workspace-invite-link-policy-test",
  "locale": "tr",
  "revision": 3,
  "title": "Çalışma alanı davet bağlantısı ilkesini test edin",
  "summary": "Davet bağlantısını gizli oturumda sınayın. Atanan rolü, geçerlilik süresini ve kullanım sınırını doğrulayın; ardından geçici test bağlantısını geçersiz kılın.",
  "category": "workspaces",
  "articleSlug": "workspace-invite-link-policy-test",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/teams.tsx, apps/api/src/pages/api/team/invite-link.ts, apps/api/src/pages/api/join/[token].ts ve packages/test-harness/tests/team.int.test.ts temel alınarak yerel ortamda incelendi. Canlı ortam davet bağlantıları kullanılmadı.",
  "related": [
    "hc-workspace-pending-invites",
    "hc-workspace-invite-links"
  ],
  "keywords": [
    "çalışma alanı davet bağlantısı ilke testi",
    "Çalışma alanı davet güvenliği",
    "dosya.dev yardım",
    "ekip bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "44da1cd6bd6d1c3aa3835fa8dd5bbb836decad6fc67c14fcfc12a91275c29cc3"
}
---
Davet bağlantısı taşıyıcı erişim bilgisidir. Çalışma alanına üye olmayan uygun bir kişi, bağlantıyı kendisi oluşturmamışsa kayıtlı rolle katılabilir. Süre, kullanım, geçersiz kılma veya üye sınırları kabulü durdurabilir. Mevcut üyeler `already_member` alır; artık üye olmayan oluşturan kişi de kendi URL’sini kullanamaz.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-invite-link-policy-test-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-invite-link-policy-test-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-invite-link-policy-test-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-invite-link-policy-test-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-invite-link-policy-test-help-workflow-2026-10-14.webp" alt="Kayıtlı rol ve sınırları, etkin bağlantı incelemesini, uygun üye olmayan hesap testini ve sonunda üyeyi kaldırıp bağlantıyı geçersiz kılmayı gösteren dört adımlı davet bağlantısı şeması." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Bağlantıyı oluşturmamış ve üye olmayan hesapla sınayın. Mevcut üyeler ve oluşturan kişi kabul davranışını kanıtlayamaz. <a class="workflow-map-full" href="/screenshots/workspace-invite-link-policy-test-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-invite-link-policy-test-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-invite-link-policy-test-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

- Testi yapan kişide **Üye davet et** izni gerekir. Yalnızca kendi izin sınırları içindeki roller için bağlantı oluşturabilir.
- Çalışma alanına üye olmayan ve bağlantıyı oluşturmamış geçici bir hesap seçin.
- Web arayüzünde kullanım seçenekleri Sınırsız, 1, 5, 10, 25 veya 100; süre seçenekleri Hiçbir zaman, 1, 7, 30 veya 90 gündür.

## Adımlar

1. Doğru çalışma alanında **Ekip → Çalışma alanına davet et → Davet bağlantısı** bölümünü açın.
2. **Yeni üyelerin rolü**, **Kullanım sınırı** ve **Sona erme** değerlerini belirleyip **Davet bağlantısı oluştur** seçeneğini seçin.
3. URL’yi kopyalamadan önce **Davet bağlantıları** altında rolü, kullanım sayısını ve geçerlilik süresini doğrulayın.
4. URL’yi gizli tarayıcı oturumunda açın. Geçici hesapla oturum açıp katılmadan önce gösterilen çalışma alanını ve rolü doğrulayın.
5. Bir kez kabul edin. **Ekip** bölümüne dönüp yeni üye satırını ve artan kullanım sayısını doğrulayın.
6. Uygunsa geçici üyeyi kaldırın, ardından sınanan davet bağlantısında **Geçersiz kıl** seçeneğini seçin. Aynı URL yeniden kullanılmamalıdır.

<figure class="help-screenshot"><a href="/screenshots/workspace-pending-2026-10-10.webp"><img src="/screenshots/workspace-pending-2026-10-10.webp" alt="“Çalışma alanı davet bağlantısı ilkesini sınama” için örnek: dosya.dev bekleyen davet listesinde alıcı, rol ve davet denetimleri." width="1440" height="820" loading="lazy" decoding="async" /></a><figcaption>“Çalışma alanı davet bağlantısı ilkesini sınama” için örnek: dosya.dev bekleyen davet listesinde alıcı, rol ve davet denetimleri. <a href="/screenshots/workspace-pending-2026-10-10.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Sınırlar ve güvenlik davranışı

API, `max_uses` için 1–10.000 arasında tam sayı veya sınırsız kullanım için null kabul eder. `expires_in_days` için 1–3.650 arasında tam sayı veya süresiz kullanım için null kabul eder. Arayüz bilerek daha az hazır değer sunar. Atanan rol Sahip olamaz ve oluşturanda bulunmayan izinleri veremez.

Katılan test üyesini kaldırmak bağlantıyı otomatik geçersiz kılmaz. URL’yi geçersiz kılmak geri alınamaz, etkinlik oluşturur ve önceden katılanları kaldırmaz.

## Beklenen sonuç

Gizli oturum amaçlanan çalışma alanını ve rolü gösterir. Tek başarılı kabul kullanım sayısını artırır. Geçersiz kılınan test URL’si artık başka hesap kabul etmez.

## Sorun giderme

**You don’t have invite permission.** Geçerli rolde **Üye davet et** yoktur.

**You don’t have permission to invite this role.** Tüm izinlerine sahip olduğunuz bir rol seçin.

**Bağlantı kabulü reddediyor.** Süresi dolmuş, geçersiz kılınmış, kullanım sınırına ulaşmış veya üye sınırı nedeniyle engellenmiş olabilir. Yenisini oluşturmadan etkin satırı inceleyin.

**Oturum açılan hesap test için kullanılamıyor.** Mevcut üye `already_member` alır. Artık üye olmayan oluşturan kişi **You created this invite link. Ask another member to invite you.** alır. Üye olmayan ayrı hesap kullanın.

## İlgili rehberler

- [Bekleyen davetleri inceleme](/workspaces/workspace-pending-invites)
- [Davet bağlantılarını kullanma](/workspaces/invite-links)
