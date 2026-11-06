---
{
  "articleId": "hc-share-recipient-report-problem",
  "locale": "tr",
  "revision": 1,
  "title": "Paylaşım bağlantısı erişim sorununu bildirin",
  "summary": "Paylaşım sayfasının tam durumunu güvenle kaydedip göndericiye veya dosya.dev’e iletin. Parola ve kodları açıklamadan önceden doldurulmuş kötüye kullanım formunu kullanın.",
  "category": "sharing",
  "articleSlug": "share-recipient-report-problem",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde güncel kaynak davranışı yerel olarak incelendi. Üretime dağıtım doğrulanmadı. Kaynaklar: src/components/share/ShareShell.astro, src/pages/report-abuse.astro, apps/api/src/pages/api/share/[token].ts, apps/api/src/pages/api/share/[token]/download.ts. 2026-10-23 tarihli dar kaynak düzeltmesi src/components/share/ShareShell.astro, apps/api/src/pages/api/share/[token]/download-all.ts, apps/api/src/pages/api/share/[token]/unlock.ts ve apps/api/src/lib/share/apply-update.ts üzerinden kontrol edildi. Güncel dosya grubu ZIP teslimi ve ağ hatasından kurtarma açıklandı. Yanıtın gelmemesi isteğin işlenmediğini kanıtlamaz. Parola değişikliği ayrı belirteç/IP deneme sınırını sıfırlamaz. Mevcut tam inceleme tarihi ve ekran görüntüleri ilk kapsamını korur. Üretimde alıcı işlemi yapılmadı.",
  "related": [
    "hc-unavailable-link",
    "hc-share-recipient-verification"
  ],
  "keywords": [
    "paylaşım alıcısı sorun bildirme",
    "Paylaşım bağlantısına alıcı erişimi",
    "dosya.dev yardım",
    "dosya paylaşımı"
  ],
  "sourceRevision": 6,
  "sourceHash": "289b7c3886bfa66b3dd9044a90bb3441f811a4ae682795e8df846f9766010427"
}
---
Gizli bilgileri dışarıda bırakarak görünen başlığı, zamanı, tarayıcıyı ve paylaşım URL’sini bildirin. Herkese açık sayfada **Contact** ve geçerli bağlantının önceden doldurulduğu **Report abuse** formu bulunur.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-recipient-report-problem-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-report-problem-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-report-problem-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-recipient-report-problem-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-recipient-report-problem-help-workflow-2026-10-14.webp" alt="Gizli bilgi içermeyen hata bildirimi, geçici hatayı bir kez deneme, Contact ve zararlı içerik için Report abuse kullanmaya yönelik dört adımlı şema." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Tam, gizli olmayan bağlamı koruyup doğru kanaldan iletin. Parolayı, e-posta kodunu veya herkese açık taşıyıcı URL’yi açığa çıkarmayın. <a class="workflow-map-full" href="/screenshots/share-recipient-report-problem-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-report-problem-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-report-problem-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Hatanın tam başlığını ve açıklamasını, saat dilimiyle birlikte hatanın oluştuğu zamanı, cihazı, tarayıcı sürümünü ve e-posta ya da parola doğrulamasından önce mi sonra mı oluştuğunu kopyalayın.
2. Tam paylaşım URL’sini gönderici veya dosya.dev desteği için özel olarak kaydedin. Herkese açık yayımlamayın. Herkese açık taşıyıcı URL’yi elinde bulunduran herkes içeriği açabilir.
3. Bağlantıyı kontrol ettikten sonra **Could not reach the server. Try again.**, **Could not load that folder.** veya **Something went wrong** için bir kez yeniden deneyin. Yanıtın gelmemesi sunucunun isteği hiç işlemediğini kanıtlamaz. Parola veya kodu art arda göndermeyin. **Link expired**, **Link revoked**, **File deleted** ve **Region restricted** gibi son durumları tekrar denemeden kaydedin.
4. Süresi dolmuş veya geçersiz kılınmış bağlantı, yanlış davet adresi, parola, yalnızca görüntüleme ilkesi, dolmuş indirme sayısı sınırı veya silinmiş kaynak için önce göndericiye ulaşın. Bunları yalnızca bağlantı sahibi değiştirebilir.
5. dosya.dev hizmet sorununda paylaşım sayfasının altındaki **Contact** seçeneğini kullanın. İlk adımdaki gizli olmayan bilgileri ekleyin. Parolayı veya altı haneli e-posta kodunu eklemeyin.
6. Zararlı veya izinsiz içerik için **Report abuse** seçin. Formda geçerli paylaşım URL’si önceden doldurulur. Kontrol edip istenen açıklamayı ekleyin ve o sayfadan gönderin.

<figure class="help-screenshot"><a href="/screenshots/password-recipient-2026-10-10.webp"><img src="/screenshots/password-recipient-2026-10-10.webp" alt="Göndericiye ulaşmadan önce tam parola veya doğrulama hatasının kaydedilebileceği alıcı erişim ekranı." width="660" height="600" loading="lazy" decoding="async" /></a><figcaption>Erişim ekranının gösterdiği başlığı ve iletiyi kaydedin. Girilen parolayı veya altı haneli kodu kaydetmeyin. <a href="/screenshots/password-recipient-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Gönderici veya dosya.dev inceleme için gereken tam, gizli olmayan durumu alır. Parolalar ve tek kullanımlık kodlar bildirimin dışında kalır.

Herkese açık sayfadaki **Copy link** ile URL’yi özel bildirim için kopyalayabilirsiniz. Ancak iletmek, herkese açık bağlantının erişimini genişletebilir.
**Ekran görüntüsü dosya adını, göndericinin markasını veya alıcı e-postasını gösterebilir. Gerekmediklerinde bu bilgileri gizleyin.**

## İlgili kılavuzlar

- [Kullanılamayan bağlantıyı açın](/sharing/unavailable-link)
- [Alıcı doğrulamasını kullanın](/sharing/share-recipient-verification)
