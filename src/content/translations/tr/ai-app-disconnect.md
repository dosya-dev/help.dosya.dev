---
{
  "articleId": "hc-ai-app-disconnect",
  "locale": "tr",
  "revision": 1,
  "title": "Yapay zekâ uygulamasının bağlantısını kesin",
  "summary": "Kaydedilmiş erişim iznini kaldırın. Bir dakikalık belirteç önbelleği süresinden sonra erişimin reddedildiğini doğrulayın. Anahtar, oturum ve kopyaları ayrıca ele alın.",
  "category": "integrations",
  "articleSlug": "disconnect-ai-app",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/profile/shared.tsx; apps/web/src/pages/profile/index.tsx; apps/web/src/pages/profile/ai-apps.tsx; apps/web/src/pages/profile/ai-apps.test.tsx; apps/api/src/pages/api/me/ai-connections/index.ts; apps/api/src/pages/api/me/ai-connections/[id].ts; apps/api/src/lib/oauth/connections.ts; apps/api/src/lib/oauth/connections.unit.test.ts; apps/api/src/lib/oauth/token-cache.ts; apps/api/src/lib/oauth/token-cache.unit.test.ts; ve apps/api/src/lib/oauth/server.ts üzerinden yerel kaynak incelemesi yapıldı. Listeleme, iptal ve bir dakikalık doğrulanmış belirteç önbelleği, kaynak kodu ve testlerinde kontrol edildi. Üretim ortamında erişim izni iptal edilmedi.",
  "related": [
    "hc-ai-app-connect",
    "hc-sessions"
  ],
  "keywords": [
    "yapay zekâ bağlantısını kesme",
    "uygulama erişimini iptal etme",
    "bağlı uygulamalar",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "c54272846e7b04050cf6454deb2edd928e551d4909e424a1b55a048be2ecd0fd"
}
---
Bağlantıyı kesmek tek bir OAuth erişim iznini siler. Çalışmaya hazır bir sunucu örneğinin önceden doğruladığı belirteç 60 saniye daha çalışabilir. Önbellek süresi dolunca yeni doğrulama reddedilir. Tarayıcı oturumları kapanmaz, API anahtarları iptal edilmez. Diğer yapay zekâ satırları etkilenmez, dosya.dev dışına kopyalanmış içerik silinmez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/disconnect-ai-app-workflow-map-2026-10-14.webp" data-light-href="/screenshots/disconnect-ai-app-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/disconnect-ai-app-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/disconnect-ai-app-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/disconnect-ai-app-workflow-map-2026-10-14.webp" alt="İstemci ve çalışma alanı satırını bulma, erişim iznini kaldırma ve eski bağlantıyı sınama adımlarını gösteren akış." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>**Bağlantıyı kes** seçmeden önce uygulama ve çalışma alanının ikisini de doğrulayın. Son erişim sınamasından önce doğrulanmış belirtecin önbellek süresinin dolmasını bekleyin. <a class="workflow-map-full" href="/screenshots/disconnect-ai-app-workflow-map-2026-10-14.webp" data-light-href="/screenshots/disconnect-ai-app-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/disconnect-ai-app-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Erişimi iptal etmeden önce

- Yarım kalan okuma karışıklığa yol açacaksa istemciden etkin işi durdurmasını isteyin. Bu sunucu örneğinin önceden doğruladığı belirteç iptalden sonra en fazla 60 saniye kabul edilebilir.
- Kaldıracağınız satırı kaydedin. Listede uygulama adı, çalışma alanı adı, bağlantının ne kadar önce kurulduğu ve izin kapsamları görünür. En yeni bağlantı baştadır.
- İstemcide ihtiyacınız olanları kaydedin. dosya.dev erişim iznini yönetir. Uygulamanın sohbet geçmişini, yerel önbelleğini, dışa aktarmalarını veya sakladığı kopyaları yönetmez.
- Bu ayar, oturum açmış kişinin etkileşimli oturumunu gerektirir. API anahtarı veya bağlı uygulama belirteci diğer erişim izinlerini listeleyemez ya da yönetemez.

## Adımlar

1. Hesap menüsünden **Profil** seçeneğini açın.
2. Profil menüsünden **Bağlı yapay zekâ uygulamaları** seçeneğini seçin. Doğrudan adres: `/profile/ai-apps`.
3. Uygulama adı ve çalışma alanı kaldıracağınız bağlantıyla eşleşen satırı bulun. Adlar benziyorsa **Dosyaları oku** ve varsa **Plan ve depolama alanı** etiketlerini kontrol edin.
4. O satırda **Bağlantıyı kes** seçeneğini seçin. Bu ekranda ikinci onay penceresi yoktur. Tıklamak erişim iznini iptal eder.
5. **Uygulamanın bağlantısı kesildi** bildirimini bekleyin. Mesaj istemciyi adlandırır ve artık çalışma alanını okuyamayacağını doğrular. Ardından bağlantı listesi yeniden yüklenir.
6. En az 60 saniye bekleyin. Yapay zekâ istemcisine dönüp hassas olmayan bir okuma deneyin. Yeni yetkilendirme istenmeli veya erişilemediği bildirilmelidir.
7. İstemci ayrıca dosya.dev API anahtarı kullanıyorsa **Profil → API anahtarları** açıp o erişim bilgisini ayrıca ele alın. İzinsiz oturum açıldığından da şüpheleniyorsanız **Oturumlar** bölümünü ayrı bir hesap denetimi olarak inceleyin.

<figure class="help-screenshot"><a href="/screenshots/api-key-restrictions-2026-10-10.webp"><img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="Yeniden kullanılabilir API anahtarlarını iptal edilmiş yapay zekâ OAuth erişim izninden ayıran kısıtlama ekranı." width="582" height="867" loading="lazy" decoding="async" /></a><figcaption>OAuth bağlantısını kesmek, bu API anahtarı bölümünde oluşturulan erişim bilgilerini iptal etmez. Ayrı anahtarı yalnızca aynı istemci o anahtarı da kullanacak şekilde ayarlanmışsa kaldırın. <a href="/screenshots/api-key-restrictions-2026-10-10.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Liste yenilenince seçilen satır kaybolur. Diğer istemciler ve çalışma alanları kalır. Sunucu erişim iznini kaldırmıştır. Kabul edilen doğrulamanın önbellek süresi en fazla 60 saniyede dolunca eski belirteçler doğrulanamaz. dosya.dev o çalışma alanı için başarılı bir `mcp_grant_revoked` denetim olayı da kaydeder.

İptal edilen aynı erişim izni geri alınamaz. Erişimi yeniden vermek için yapay zekâ istemcisinden yeni bağlantı isteği başlatıp yeni izin ekranını inceleyin. Yeni onayda farklı isteğe bağlı izinler seçilebilir. Eski bağlantının aldığı veriler geri getirilemez veya kısıtlanamaz.

## Bağlantı kesilemezse

- **Bağlantı kesilemedi · Not found**, erişim izninin mevcut hesabınızın listesinde bulunmadığını belirtir. Önceden kaldırılmış veya sayfa güncelliğini yitirmiş olabilir. Başka satırda işlem yapmadan önce yenileyin.
- **Could not disconnect right now. Try again in a moment.**, listeleme veya sağlayıcı tarafındaki iptal işlemi başarısızsa döner. Yeniden deneme başarılı olup satır kaybolana kadar erişimi etkin kabul edin.
- **Connected apps could not be loaded. Try again in a moment.**, dosya.dev hizmetinin listeyi alamadığını belirtir. Bu durumda boş liste mesajı özellikle gösterilmez.
- **Bağlı yapay zekâ uygulaması yok**, yalnızca başarılı yükleme sıfır erişim izni döndürdüğünde görünür. Yeni bağlantı için MCP adresi de gösterilir.
- Başarı bildiriminden hemen sonra eski istemci hâlâ okuyabiliyorsa 60 saniyeden fazla bekleyip yeni okuma deneyin. Sonrasında süren erişim başka bağlantı satırına, ayrı API anahtarına, önbellekteki dosya içeriğine veya başka dosya.dev hesabına işaret eder.

## İlgili rehberler

- [Yapay zekâ uygulaması bağlama](/integrations/ai-app-connect)
- [Oturumları inceleme](/account/sessions)
