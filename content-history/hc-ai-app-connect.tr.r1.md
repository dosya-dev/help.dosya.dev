---
{
  "articleId": "hc-ai-app-connect",
  "locale": "tr",
  "revision": 1,
  "title": "Bir yapay zekâ uygulamasını dosya.dev ile bağlayın",
  "summary": "Yapay zekâ istemcisini okunabilir tek çalışma alanına bağlayın. Doğrulanmış hedefi ve izin kapsamlarını inceleyin. Özel dosyaları kullanmadan kaydedilen izni doğrulayın.",
  "category": "integrations",
  "articleSlug": "ai-app-connect",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/connect/ai.tsx; apps/web/src/pages/profile/ai-apps.tsx; apps/api/src/pages/authorize.ts; apps/api/src/pages/api/oauth/consent.ts; apps/api/src/pages/api/oauth/consent.unit.test.ts; apps/api/src/lib/oauth/consent.ts; apps/api/src/lib/oauth/consent.unit.test.ts; apps/api/src/lib/oauth/server.ts; apps/api/src/mcp-principal.ts; apps/api/src/mcp-gateway.ts; apps/api/src/lib/plans.ts; ve apps/api/src/lib/oauth/connections.ts üzerinden yerel kaynak incelemesi yapıldı. Üretim ortamına yetkilendirme isteği gönderilmeden ve canlı erişim bilgileri kullanılmadan arayüz, OAuth ve izin kuralları kontrol edildi.",
  "related": [
    "hc-ai-app-permissions",
    "hc-ai-app-disconnect",
    "hc-suspicious-activity"
  ],
  "keywords": [
    "yapay zekâ uygulaması bağlama",
    "ChatGPT bağlantısı",
    "Claude bağlantısı",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "f45368bcff031d6289b9945c053429d53317fd0e5b2d36c5ad8f38de0858e5e5"
}
---
Yapay zekâ istemcisi, `https://mcp.dosya.dev/mcp` adresinde OAuth üzerinden dosya.dev ile bağlanır. Onay, tek çalışma alanını okuma izni verir. Uygulamaya parolanız veya API anahtarı verilmez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/ai-app-connect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/ai-app-connect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/ai-app-connect-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/ai-app-connect-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/ai-app-connect-workflow-map-2026-10-14.webp" alt="İstemci isteğinden çalışma alanı ve izin kapsamı onayına, ardından kaydedilen dosya.dev erişim iznine uzanan bağlantı akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Yapay zekâ istemcisinden başlayın. dosya.dev üzerinde uygun bir çalışma alanına izin verip Bağlı yapay zekâ uygulamaları altındaki yeni satırı inceleyin. <a class="workflow-map-full" href="/screenshots/ai-app-connect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/ai-app-connect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/ai-app-connect-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Bağlamadan önce

- Kullanacağınız istemciden başlayın ve dosya.dev MCP sunucusunun URL adresini oraya girin. Adresi yalnızca tarayıcıda açmak bağlantı isteği oluşturmaz.
- Hedef çalışma alanına üye olan dosya.dev hesabında oturum açın. İzin isteği **10 dakika** geçerlidir. Süresi dolarsa isteği yapay zekâ istemcisinden yeniden başlatın.
- Verilen erişim belirteçleri **1 saat** geçerlidir. Bağlantının sürmesi için yenileme işlemi en az **30 gün** içinde bir kez kullanılmalıdır. Her erişim izni, kullanım sürse de **180 gün** sonunda yeniden bağlantı gerektirir.
- İlk okumayı hassas olmayan bir dosyayla deneyin. Dış uygulama içeriği okuduktan sonra bağlantıyı kesmek, uygulamanın aldığı kopyaları silemez.
- Üyesi olduğunuz normal çalışma alanları sunulabilir. Sunucu dosyalarını okuyamadığından uçtan uca şifreli alanlar sunulmaz. Onay ücretli plan gerektirmez ve çalışma alanı üyeliğini atlatamaz.
- Kaynak plan tanımları, ücretsiz planda her bağlantıya UTC gününde **100 metin dosyası okuma** ve **25 görsel dönüştürme** hakkı verir. Ücretli planlarda bu iki sayaç şu anda varsayılan olarak sınırsızdır. Plan değişikliği sonraki çağrıda okunur.

## Adımlar

1. Claude, ChatGPT veya başka bir MCP istemcisinde sunucu olarak `https://mcp.dosya.dev/mcp` ekleyip bağlantı akışını başlatın.
2. İstenirse dosya.dev oturumunu açın. Sayfada **Bu bağlantı geçersiz** yazıyorsa istemciye dönüp yeniden başlayın. URL adresini yeniden kullanmayın veya değiştirmeyin.
3. Kimlik rozetini okuyun. Claude ve ChatGPT, yalnızca yetkilendirme kodu tanınan bir Claude veya ChatGPT ana makine adına dönecekse doğrulanmış görünür. Başka bir uzak istemcide **Doğrulanmadı · Gönderilecek adres: _host_** görünür. Geri dönüş yerel bilgisayara yapılıyorsa **Bilgisayarınızdaki bir uygulamaya erişim verilir.** uyarısı gösterilir.
4. **Okuyabileceği çalışma alanı** altında hedef çalışma alanını seçin. Uygun tek çalışma alanı varsa dosya.dev onu otomatik seçer. Birden fazlaysa siz seçene kadar **İzin ver** devre dışı kalır. Hiçbiri uygun değilse **Bu uygulamanın okuyabileceği çalışma alanı yok. Uçtan uca şifrelenmiş alanlar bağlanamaz.** yazısı görünür.
5. İzin kapsamlarını inceleyin. **Dosya bulma ve okuma. Çalışma alanı: _workspace_** zorunludur, seçimi kaldırılamaz. İstemci `account.read` istediyse **Planınızı ve depolama alanınızı görme**, seçimini kaldırabileceğiniz isteğe bağlı bir izin olarak işaretli görünür.
6. Sayfadaki sınırları doğrulayın: erişim izni hiçbir şeyi değiştiremez, paylaşamaz veya silemez. Diğer çalışma alanlarını ya da Vault içeriğini açamaz.
7. **İzin ver: _app name_** seçeneğini seçin. Erişim izni oluşturmadan vazgeçmek için **Reddet** seçeneğini seçin. dosya.dev, yetkilendirme sonucunu sayfada gösterilen geri dönüş adresine gönderir.

<figure class="help-screenshot"><a href="/screenshots/api-key-restrictions-2026-10-10.webp"><img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="OAuth ile bağlı yapay zekâ uygulamalarından ayrı bir erişim yöntemi olan dosya.dev API anahtarı kısıtlama penceresi." width="582" height="867" loading="lazy" decoding="async" /></a><figcaption>Yapay zekâ uygulamasına izin vermek için bu API anahtarı formu kullanılmaz. Yeniden kullanılabilir API gizli anahtarı oluşturmadan veya açığa çıkarmadan OAuth erişim iznini Bağlı yapay zekâ uygulamaları altında yönetin. <a href="/screenshots/api-key-restrictions-2026-10-10.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Yetkilendirmeden sonra istemci devam eder. Yalnızca seçilen çalışma alanındaki dosyaları bulup okuyabilir. Hesap menüsünden **Profil**, ardından **Bağlı yapay zekâ uygulamaları** seçeneğini açın. Satırda istemci adı, çalışma alanı, bağlantı zamanı ve **Dosyaları oku**, verilmişse **Plan ve depolama alanı** gibi izin etiketleri görünür.

Gizli olmayan bir öğeyi bir kez okutmayı deneyin. Başka çalışma alanındaki, E2EE alandaki veya Vault içindeki dosyaya erişilememelidir. Bağlayıcının yazma, paylaşma veya silme izni yoktur.

## Bağlantı kurulamazsa

- **Bu isteğin süresi doldu. Yapay zekâ uygulamanıza dönüp yeniden bağlanın.**, on dakikalık izin isteğinin artık kullanılamadığını belirtir.
- **Uygulama bağlantısı kurulamadı. Yeniden deneyin.**, beklenmeyen istemci veya ağ sorunudur. Yeniden denemek aynı isteği sürdürmüyorsa istemciden baştan başlayın.
- **Sunucu beklenmeyen bir hedef adresi döndürdü**, dönen ana makinenin onaydan önce gösterilenden farklı olduğunu belirtir. Durup yeni bağlantı başlatın. Başka bir adresi elle açmayın.
- Akıştaki `401` yanıtı sizi dosya.dev oturum açma adımına yönlendirir. Onay yine izin isteğini açan aynı oturum sahibi hesaba ait olmalıdır.
- Satırı inceleyemiyorsanız **Connected apps could not be loaded. Try again in a moment.** yazısı listeleme sorununu bildirir. Erişim izni olmadığını kanıtlamaz.

## İlgili rehberler

- [Yapay zekâ uygulaması izinlerini inceleme](/integrations/ai-app-permissions)
- [Yapay zekâ uygulamasının bağlantısını kesme](/integrations/disconnect-ai-app)
- [Şüpheli etkinliğe müdahale](/account/suspicious-activity)
