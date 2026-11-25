---
{
  "articleId": "hc-workspace-invite-review-pending",
  "locale": "tr",
  "revision": 3,
  "title": "Bekleyen tüm çalışma alanı davetlerini inceleyin",
  "summary": "Bekleyen tüm çalışma alanı davetlerini denetleyin. Beklenmeyen erişimi belirleyin; alıcı kabul etmeden e-postaya bağlı bağlantıları geçersiz kılın veya yenilerini oluşturun.",
  "category": "workspaces",
  "articleSlug": "workspace-invite-review-pending",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde Ekip üye listesi arayüzü, davet listeleme ve kabul yolları, geçersiz kılma bildirimleri, izin denetimleri ve davet yaşam döngüsü testleriyle yerel olarak doğrulandı. Canlı ortamda davet bağlantısı açılmadı.",
  "related": [
    "hc-workspace-pending-invites",
    "hc-workspace-invite-links"
  ],
  "keywords": [
    "çalışma alanı bekleyen davetleri inceleme",
    "çalışma alanı davet güvenliği",
    "bekleyen davetleri denetleme",
    "ekip bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "47c6104b1ee3d12045ee7a0682ccf6d90b776bc08dd380a3697b819371a317b1"
}
---
Düzenli davet denetimi, henüz üyeliğe dönüşmemiş erişimleri bulur. Etkin bağlantıyı bekleyen erişim bilgisi olarak değerlendirin. Yedi günlük süre dolana veya yönetici geçersiz kılana kadar ilgili kişiyi önceden seçilmiş rolle ekleyebilir.

<figure class="help-screenshot"><a href="/screenshots/workspace-invite-review-pending-help-workflow-2026-10-14.webp"><img src="/screenshots/workspace-invite-review-pending-help-workflow-2026-10-14.webp" alt="Bekleyen her çalışma alanı davetini onaylı kişi, rol, davet eden ve geçerlilik süresiyle eşleştiren güvenlik denetimi akışı." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Etkin davet listesinin tamamını onaylı kayıtlarla eşleştirin. Artık onaylı erişim isteğiyle eşleşmeyen satırları geri çekin. <a href="/screenshots/workspace-invite-review-pending-help-workflow-2026-10-14.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Denetime hazırlanma

**Ekip** bölümünü açmak için **Ekibe erişim** ve **Ekip üyelerini görüntüle** izinleri olan bir hesap kullanın. Erişimi kendiniz iptal etmek veya yeniden vermek için aynı hesapta **Üye davet et** izni de bulunmalıdır. Özellikle birkaç çalışma alanına üyeyseniz sonuçları kaydetmeden çalışma alanı rozetini doğrulayın.

Onaylı alıcıyı, istenen rolü, isteğin sorumlusunu ve gereken erişim süresini personel veya tedarikçi kaydından edinin. Ürün göndereni ve kalan süreyi gösterir; ancak iş isteğinin hâlâ geçerli olup olmadığına karar veremez.

E-posta daveti kimliğe bağlıdır. Kabul sırasında dosya.dev oturum açılan e-postayı davet adresiyle karşılaştırır. Uyuşmazsa **This invite was sent to _invited address_. You're logged in as _current address_. Please log in with the correct account.** döner.

## Adımlar

1. **Bekleyen davetler · N** sayısını kaydedin. Böylece inceleme sırasında eklenen veya kaldırılanlar belli olur.
2. **Bekleyen davetler** içindeki her alıcı e-postasını güncel olarak onaylanmış bir kişiyle eşleştirin.
3. **Davet eden** değerini beklenen istek sahibiyle karşılaştırın. Bağlantıyı etkin bırakmadan önce **Bilinmiyor** veya tanımadığınız gönderenleri araştırın.
4. Rol rozetini izin düzeyinde inceleyin. Özel rolün salt okunur izin görünümünü açıp sayfa, dosya, paylaşım, ekip ve protokol izinlerini kontrol edin.
5. **Kalan süre** değerini okuyun. Süresi yakında dolacak satırı yalnızca kişinin hâlâ katılması gerekiyorsa etkin bırakın.
6. Yanlış adres, aşırı izinli rol, ayrılmış yüklenici, yinelenen iş isteği veya açıklanamayan davetleri geçersiz kılın.
7. **Ekip** bölümünü yenileyip yeni bekleyen sayısını onaylı listenizle eşleştirin.

<figure class="help-screenshot"><a href="/screenshots/workspace-pending-2026-10-10.webp"><img src="/screenshots/workspace-pending-2026-10-10.webp" alt="Erişim denetiminde kullanılan alıcı adreslerini, atanan rolleri, geçerlilik durumunu ve denetimleri içeren bekleyen çalışma alanı davetleri listesi." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Görünen her davet doğru rolle güncel ve onaylı tek erişim isteğine karşılık geldiğinde denetim tamamlanır. <a href="/screenshots/workspace-pending-2026-10-10.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Bulunan sorunu düzeltme

Değiştirilemeyen alanlardan biri yanlışsa **Geçersiz kıl** seçip iletişim kutusunu onaylayın. Geçersiz kılma anında olur ve geri alınamaz; eski URL yeniden etkinleştirilemez. İstenmeyen kayıt etkin listeden kalkınca doğru adres veya rol için yeni e-posta daveti oluşturun.

**Yeniden gönder** yalnızca alıcısının iletiyi almamış veya görmemiş olduğu geçerli istek için kullanılır. Süreyi uzatmaz; her davet için beş dakikada bir yapılabilir. **Bağlantıyı kopyala** kontrollü elle teslimatta yararlıdır. Ancak aynı etkin taşıyıcı URL’yi açığa çıkarır; yalnızca onaylı alıcıya gönderin.

Aynı çalışma alanında aynı e-posta için ikinci etkin davet oluşturulamaz. dosya.dev **An invite is already pending for this email** bildirir. Kişi katılmışsa oluşturma uç noktası **This person is already a member** döndürür. Yeni davet yerine üye rolünü inceleyin.

Geçersiz kılma sonrası davet adresi mevcut hesapla eşleşiyorsa uygulama içi iptal bildirimi gider. Hesabı olmayan kişiye ayrıca geri çekme iletisi gönderilmez. Erişim inceleme ilkeniz gerektiriyorsa kuruluş onayını ve kanıtı dosya.dev dışında kaydedin. Ekip sayfası güncel ürün durumunu sunar; uyum beyanı vermez.

## Beklenen sonuç

Yenilenen bekleyen sayısı onaylı davet listenizle eşleşir. Etkin her satırda izin verilmiş alıcı ve en az izinli rol bulunur. Reddedilen tüm URL’ler geçersiz kılındıktan hemen sonra çalışmaz.

## İlgili rehberler

- [Bekleyen davetleri inceleme](/workspaces/workspace-pending-invites)
- [Davet bağlantılarını kullanma](/workspaces/invite-links)
