---
{
  "articleId": "hc-ai-app-permissions",
  "locale": "tr",
  "revision": 1,
  "title": "Yapay zekâ uygulaması izinlerini inceleyin",
  "summary": "İzin etiketlerini yorumlayın. Erişimi okunabilir tek çalışma alanıyla sınırlayın. İsteğe bağlı hesap iznini kaldırın. Şüpheli geri dönüş hedeflerini reddedin.",
  "category": "integrations",
  "articleSlug": "ai-app-permissions",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/connect/ai.tsx; apps/web/src/lib/ai-brands.ts; apps/api/src/lib/oauth/consent.ts; apps/api/src/lib/oauth/consent.unit.test.ts; apps/api/src/lib/oauth/server.ts; apps/api/src/lib/oauth/server.unit.test.ts; apps/api/src/pages/api/oauth/consent.ts; apps/api/src/pages/api/oauth/consent.unit.test.ts; apps/api/src/mcp-principal.ts; apps/api/src/mcp-gateway.ts; apps/api/src/lib/plans.ts; ve apps/web/src/pages/profile/ai-apps.tsx üzerinden yerel kaynak incelemesi yapıldı. Yerel kaynak ve birim testi kuralları incelendi. Üretim ortamında OAuth izin kararı gönderilmedi.",
  "related": [
    "hc-ai-app-connect",
    "hc-api-key-scopes"
  ],
  "keywords": [
    "yapay zekâ izin kapsamları",
    "dosya okuma izni",
    "hesap erişimi",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "1043645b4967ed0a1911980cb138a663ce06d188792e51aff74dc5821dbe17ef"
}
---
İzin ekranı, yapay zekâ bağlantısının uygulanabilir sınırlarını belirler. dosya.dev yalnızca `files.read` ve `account.read` kapsamlarını tanır. Erişim iznini tek çalışma alanına bağlar, istenen tanınmayan kapsamları yok sayar.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/ai-app-permissions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/ai-app-permissions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/ai-app-permissions-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/ai-app-permissions-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/ai-app-permissions-workflow-map-2026-10-14.webp" alt="Geri dönüş rozeti, çalışma alanı seçimi, zorunlu dosya okuma ve isteğe bağlı hesap izinlerini gösteren inceleme akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Önce hedefi değerlendirin. Ardından çalışma alanını seçip yalnızca istemcinin ihtiyacı olan isteğe bağlı erişimi açık bırakın. <a class="workflow-map-full" href="/screenshots/ai-app-permissions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/ai-app-permissions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/ai-app-permissions-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Denetimler ne anlama gelir?

| İzin denetimi | Verilen erişim |
| --- | --- |
| **Okuyabileceği çalışma alanı** | Bağlayıcının kimliğini bu tek çalışma alanı kimliğiyle sınırlar. Diğer çalışma alanları ve Vault iznin dışında kalır. |
| **Dosya bulma ve okuma. Çalışma alanı: _workspace_** | Zorunlu `files.read` kapsamıdır. Dosya bulma ve okumayı sağlar. dosya.dev bu izin olmadan bağlantı sunmaz. |
| **Planınızı ve depolama alanınızı görme** | İsteğe bağlı `account.read` kapsamıdır. İstemciye plan ve depolama bilgilerini okuma izni verir. İş için yalnızca dosyalar gerekiyorsa seçimini kaldırın. |
| **İzin ver: _name_** | Gösterilen hedefi ve seçilen izin kapsamlarını onaylar. |
| **Reddet** | İsteği reddederek tamamlar. Kullanılabilir erişim izni oluşturmaz. |

Sayfa bağlayıcı için iki kalıcı sınırı da belirtir: içerik değiştirilemez, paylaşılamaz veya silinemez. Seçilmeyen çalışma alanları ve Vault verileri açılamaz. Çalışma alanı rolü zaten daha az dosyaya erişim veriyor olabilir. OAuth izni üyeliğin sağladığı erişimi asla artırmaz.

## Adımlar

1. Uygulama kimliğini az önce yaptığınız işlemle karşılaştırın. **Doğrulandı:** ile başlayan rozet, uygulamanın bildirdiği ada değil geri dönüş adresinin tam ana makine adına dayanır. dosya.dev şu anda marka doğrulaması için `claude.ai`, `claude.com`, `chatgpt.com` ve `chat.openai.com` adlarını tanır.
2. **Doğrulanmadı · Gönderilecek adres: _host_** yazısını hedef bildirimi olarak değerlendirin. Yalnızca ana makine bilerek ayarladığınız istemciye aitse onaylayın. Yerel bilgisayara dönüşte, yalnızca beklediğiniz yerel uygulama erişim bekliyorsa devam edin.
3. **Okuyabileceği çalışma alanı** alanını inceleyin. Menüde üyesi olduğunuz uygun, E2EE olmayan çalışma alanları bulunur. Çalışma alanı seçmek sizi üye yapmaz veya rolünüzü değiştirmez.
4. **Dosya bulma ve okuma. Çalışma alanı: _workspace_** seçili kalsın. Kaynak sunucu bunu zorunlu tutar. İstemci isteğinde belirtmese de eklenir.
5. İstemcinin hesap bilgilerine ihtiyacı olup olmadığına karar verin. Yoksa **Planınızı ve depolama alanınızı görme** seçimini kaldırın. dosya.dev isteğe bağlı izni yalnızca istemci istediyse, sayfada sunulduysa ve seçili bıraktıysanız verir.
6. **Erişim hedefi: _host_** yazısını ve alttaki oturum e-postasını okuyun. Beklediğinizden farklıysa **Reddet** seçeneğini seçip istemci isteğini kapatın. Yeniden denemeden önce araştırın.
7. Onaydan sonra **Profil → Bağlı yapay zekâ uygulamaları** açın. Satırdaki çalışma alanını ve izin etiketlerini kararınızla karşılaştırın. Etiketler **Dosyaları oku** ve **Plan ve depolama alanı** olarak görünür.

<figure class="help-screenshot"><a href="/screenshots/api-key-restrictions-2026-10-10.webp"><img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="OAuth yapay zekâ erişim iznine uygulanmayan API anahtarı protokol, çalışma alanı ve geçerlilik süresi kısıtlamaları." width="582" height="867" loading="lazy" decoding="async" /></a><figcaption>Bu API anahtarı kısıtlamaları, geliştiricilerin yeniden kullanılabilir erişim bilgilerine aittir. Yapay zekâ erişim izni salt okunurdur. Seçilen çalışma alanıyla sınırlıdır ve Bağlı yapay zekâ uygulamaları bölümünden yönetilir. <a href="/screenshots/api-key-restrictions-2026-10-10.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Kaydedilen bağlantıda tek çalışma alanı belirtilir ve **Dosyaları oku** her zaman görünür. **Plan ve depolama alanı**, yalnızca `account.read` iznini onayladıysanız görünür. Seçilen çalışma alanındaki okuma başarılı olur. Yazma, paylaşma, silme, başka çalışma alanını inceleme veya E2EE alana erişme denemeleri bağlayıcının izin modelinin dışındadır.

Bağlantıyı keserek onayı geri alabilirsiniz. Bu işlem sonraki belirteç kullanımını durdurur. İstemcinin aldığı dosya içeriklerini veya hesap bilgilerini geri çekemez. Ücretsiz planda her erişim izni ayrı sayılır: **100 metin okuma** ve **25 görsel dönüştürme**. Sayaçlar UTC gece yarısında sıfırlanır. Ücretli planlarda ikisi de şu anda varsayılan olarak sınırsızdır.

## Güvenle reddetme veya yeniden deneme

- Geri dönüş adresi, istemci kimliği, oturum e-postası veya çalışma alanı beklediğinizden farklıysa **Reddet** seçeneğini seçin.
- **Bu uygulamanın okuyabileceği çalışma alanı yok. Uçtan uca şifrelenmiş alanlar bağlanamaz.**, hesapta uygun seçim bulunmadığını belirtir. Sırf bağlayıcıya erişim vermek için veriyi E2EE alandan çıkarmak güvenlik sınırını değiştirir.
- **İzin ver** kullanılamıyorsa çalışma alanı seçin. Değer boşken düğme devre dışı kalır.
- Süresi dolan izin isteği `410` döndürür. Sayfa yeniden başlamanızı ister. On dakikalık istek tanımlayıcısı uzatılamaz veya yeniden kullanılamaz.
- Tanınmayan izin kapsamları gösterilmez, verilmez. İstemci ekranda olmayan bir izni aldığını iddia ediyorsa bağlantıyı kesin. Bu davranışı dış istemci sorunu olarak ele alın.

## İlgili rehberler

- [Yapay zekâ uygulaması bağlama](/integrations/ai-app-connect)
- [API anahtarı izni seçme](/developers/api-key-scopes)
