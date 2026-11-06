---
{
  "articleId": "hc-request-resend-invite",
  "locale": "tr",
  "revision": 1,
  "title": "Dosya isteği davetini yeniden gönderin",
  "summary": "Bir veya tüm bekleyen istek davetlerini yeniden gönderin. Teslim zamanını doğrulayın, hatırlatmanın her alıcıya etkisini anlayın.",
  "category": "sharing",
  "articleSlug": "request-resend-invite",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/pages/file-requests.tsx; apps/desktop/src/renderer/pages/FileRequestsPage.tsx; apps/mobile/app/file-requests/[id].tsx; apps/api/src/pages/api/file-requests/[id]/resend.ts ve apps/api/src/pages/api/file-requests/[id]/recipients.ts kaynaklarıyla doğrulandı. Üretim davranışı denenmedi. Hatırlatma zamanı ve istisna davranışı 2026-10-22 tarihinde apps/api/src/lib/email/send.ts, apps/api/src/pages/api/file-requests/[id]/resend.ts, apps/api/src/pages/api/file-requests/[id]/resend.repo.unit.test.ts, apps/api/src/lib/email/send.unit.test.ts ve apps/api/src/lib/email/send.retry.unit.test.ts kaynaklarıyla kontrol edildi. Baskılanan veya işlenen hatalı gönderim sent_at kaydından önce tamamlanabilir. Kayıt sağlayıcı kabulünü veya kutuya teslimi kanıtlamaz.",
  "related": [
    "hc-file-request",
    "hc-request-manage"
  ],
  "keywords": [
    "istek daveti yeniden gönderme",
    "dosya isteği işlemleri",
    "dosya.dev yardım",
    "dosya paylaşımı"
  ],
  "sourceRevision": 7,
  "sourceHash": "4e1df2c17fdc320849c35ed21eb01f79b3b945e8c6a3706b6db30ab72a6f546d"
}
---
Listelenen alıcı yüklemediyse, ilk mesajı kaybettiyse veya daveti yeniden istiyorsa hatırlatma yararlıdır. Mevcut kişisel istek URL adresi kullanılır. Yeni alıcı oluşturmaz, erişimi sıfırlamaz, süre uzatmaz veya yükleme kuralını değiştirmez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/request-resend-invite-workflow-map-2026-10-14.webp" data-light-href="/screenshots/request-resend-invite-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/request-resend-invite-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/request-resend-invite-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/request-resend-invite-workflow-map-2026-10-14.webp" alt="Bekleyen alıcıyı bulma, daveti yeniden gönderme ve zamanını kontrol etme için açık/koyu akış haritası." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Mevcut satırdan hatırlatma gönderip kutuya kabul edildiğini varsaymak yerine durumu yeniden yükleyin. <a class="workflow-map-full" href="/screenshots/request-resend-invite-workflow-map-2026-10-14.webp" data-light-href="/screenshots/request-resend-invite-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/request-resend-invite-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Erişim ve istemci desteği

Web, masaüstü ve mobil alıcı yönetimi sunar. Web istek satırında **Alıcılar** seçin. Yerel istemci aynı listeyi ayrıntıda gösterir. Kişisel belirteçle ilk doğrulanmış yüklemeye kadar **Bekliyor**, ilk kabul edilen dosyadan sonra **Yüklendi** olur.

Yöneticinin **Tüm paylaşım bağlantılarını görüntüle** veya kendi isteğinde **Kendi paylaşım bağlantılarını görüntüle** izni olmalıdır. İstek klasör kapsamında da olmalıdır. Sahip ve Yöneticinin normalde tüm, Üye kendi isteğini yönetir. Görüntüleyen yönetemez. API ayrı ücretli plan koşulu içermez.

## Adımlar

1. **Dosya istekleri** içinde isteği seçip **Alıcılar** açın.
2. Etkinliğini doğrulayın. Süresi dolan veya geçersiz istekten göndermeyin.
3. Satırda tam adresi kontrol edin. Web ayrıca **Gönderilme: ...** veya **Gönderilmedi**, ayrıca **Bekliyor** ya da **Yüklendi** gösterir.
4. Yüklememiş tek adrese **Yeniden gönder**; tüm bekleyenlere **Tümünü yeniden gönder** veya yerel istemcide **Tümünü yeniden gönder (n)** seçin.
5. Bitince listeyi yenileyin. Mobil **X/Y davet yeniden gönderildi** ile kısmi başarıyı gösterir. Web geniş **Hatırlatmalar gönderildi** mesajı gösterebilir. Teslim önemliyse tekil zamanları inceleyin.
6. Alıcıdan hatırlatmayı bulup kişisel bağlantısını açmasını isteyin. Sağlayıcı kabulü ve kayıtlı zaman mesajın istenmeyenden veya filtreden geçtiğini garanti etmez.

<figure class="help-screenshot"><a href="/screenshots/request-recipient-management-2026-10-12.webp"><img src="/screenshots/request-recipient-management-2026-10-12.webp" alt="Bekleyen/yüklendi durumları, zamanlar ve uygun satırda Yeniden gönder eylemiyle alıcı paneli." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Adrese özgü durum denemeyi gerçek yüklemeden ayırır. Yalnızca doğrulanmış yükleme **Bekliyor** durumunu **Yüklendi** yapar. <a href="/screenshots/request-recipient-management-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Alıcıya ne gider

Hatırlatma başlık, isteyen kimliği, süre, alan markalaması ve mevcut kişisel yükleme URL adresini içerir. İsteğe bağlı mesajı içermez ama genel sayfa açılınca güncel mesajı gösterir. Yeni belirteç oluşmaz. Başarılı işleyici yanıtı e-posta yardımcısı tamamlanınca **sent_at** günceller. Baskılanan adres ve işlenen sağlayıcı/ağ hatası dahildir. Zaman veya yanıt sağlayıcı kabulünü ya da kutuya teslimi kanıtlamaz.

Güncel parola, hedef, uzantı, tek dosya sınırı, boş dosya yuvası ve süre hâlâ bağlantıyı yönetir. Davet sonrası değiştiyse sayfa güncel değerleri uygular. Hatırlatma süresi dolan/geçersiz isteği açamaz.

Yeniden gönderim yüklenmiş dosyayı asla silmez, ilk yükleme durumunu temizlemez. Satır **Yüklendi** sonrası tek alıcı eylemi yoktur. Toplu gönderim **uploaded_at** boş satırı hedefler.

## Beklenen sonuç

Her başarılı hatırlatma asıl kişisel adresi kullanır, yeni gönderim zamanı kaydeder. İstek politikası ve dosyalar kalır. dosya.dev ilk doğrulanmış yüklemeyi kabul edene kadar alıcı **Bekliyor** kalır.

## Sorun giderme

**“Request not found or revoked.” görüyorsunuz.** Seçilen isteğin varlığını ve açık olduğunu kontrol edin. Bilerek geçersiz kılındıysa yenisini oluşturun.

**API “Recipient not found.” bildiriyor.** Listeyi yenileyin. İsteği yöneten başka biri satırı kaldırmış olabilir. E-postayı eklemek yeni alıcı ve kişisel belirteç oluşturur.

**Yeniden gönderim “Failed to send email.” döndürüyor.** İşleyici normal istisnayla karşılaştı. Bu mesaj sağlayıcı reddini kanıtlamaz. Sonra yeniden denemeden veya izinli kanalla bağlantı paylaşmadan adresi ve zamanı kontrol edin. Değişmeyen zaman teslim alındısı değildir.

**Alıcı mesajı hiç görmüyor.** İstenmeyen posta klasörünü, karantinayı ve kuruluş filtrelerini kontrol etsin. Bağlantıyı kopyalayabilirsiniz ama etkin kurallar izin verirse temel genel URL anonim gönderime açıktır.

**Denetim yok.** Yüklemiş alıcıya satır düğmesinden hatırlatılamaz. Bekleyen satırda tüm/kendi paylaşım iznini ve klasör kapsamını doğrulayın.

## İlgili rehberler

- [Dosya isteği oluşturun](/sharing/file-request)
- [Dosya isteğini yönetin](/sharing/manage-file-request)
