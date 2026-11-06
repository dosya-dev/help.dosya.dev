---
{
  "articleId": "hc-sessions",
  "locale": "tr",
  "revision": 1,
  "title": "Etkin oturumları inceleyin",
  "summary": "Profil’de açık cihazları bulun. Bu oturumu belirleyip artık gerekmeyen diğer oturumları sonlandırın.",
  "category": "account",
  "articleSlug": "sessions",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-10 tarihinde yalıtılmış yerel güncel web uygulaması ve API ile doğrulandı: başka gerçek oturum sonlandırıldı ve 401 döndürdü; mevcut oturumun kimlik doğrulaması sürdü. Gerçek öncesi ve sonrası görüntüleri incelendi. Diğer oturum türleri kaynak kodundan kontrol edildi; üretim doğrulanmadı. Görsel ve yinelenen metin, kılavuzun mevcut görev yönergeleri ve görüntü konusu temelinde incelendi; geçiş: apps/help/scripts/rewrite-task-copy.mjs. Ürün davranışı veya görsel varlıkları değişmedi. Dar kapsamlı kaynak düzeltmesi, 2026-10-23 tarihinde apps/api/src/pages/api/me/sessions/index.ts, apps/api/src/pages/api/me/sessions/[id].ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts ve apps/api/src/lib/kv-cache.ts üzerinden kontrol edildi. Çağırana bağlı erişim bilgileri korunurken önbelleğe yayılma ve yeni istekle doğrulama netleştirildi. Mevcut tam makale inceleme tarihi ve görüntüler özgün kapsamını korur. Canlı hesap işlemi yapılmadı.",
  "related": [
    "hc-two-factor",
    "hc-api-key"
  ],
  "keywords": [
    "oturumlar",
    "cihazlar",
    "çıkış yapma",
    "sonlandırma",
    "oturum açma",
    "hesap"
  ],
  "sourceRevision": 3,
  "sourceHash": "a0baa4197f9ec613202f04b0729bb91bb949202bec6b9f30e9cbba47bdb19dec"
}
---
Hesabınızda oturum açmış cihazları incelemek için **Profil → Oturumlar** bölümünü açın. **Bu oturum** rozeti kullandığınız oturumu gösterir. Bu oturumu açık tutup diğerlerini kapatmak için **Diğer tüm oturumları sonlandır** seçeneğini belirleyin.

## Başlamadan önce

- Kullanmaya devam edeceğiniz cihazda oturum açın. Sonlandırma işlemi, isteği gönderen oturumu korur.
- Hesabınızı başka cihazda kullanan kişilere yeniden oturum açmaları gerekebileceğini bildirin. Etkilenen masaüstü veya mobil istemciler, kimlik doğrulaması gerektiren işe devam etmek için yeniden oturum açmak zorunda kalabilir.
- Diğer açık cihazdaki gerekli işleri, oturumu sonlandırmadan önce bitirin.
- Bağlı betik veya entegrasyondan şüpheleniyorsanız **Profil → API anahtarları** bölümünü de inceleyin. API anahtarları açık oturumlardan ayrı yönetilir.

## Adımlar: cihazlarınızı inceleyin

1. **Profil’i açın.** Üst çubuktaki avatarın **Hesap menüsü** seçeneğini, ardından **Profil** seçeneğini belirleyin.
2. **Oturumlar’ı bulun.** Profil gezinmesinden **Oturumlar** seçeneğini belirleyin veya [Oturumlar sayfasını](https://app.dosya.dev/profile/sessions) açın. **Etkin oturumlar** başlığını bulun.
3. **Bu oturumu belirleyin.** **Bu oturum** rozetli satırı bulun. Diğer oturumları kapatmadan önce bunu başvuru olarak kullanın.
4. **Diğer satırları inceleyin.** Cihaz etiketlerini ve altlarındaki ayrıntıları kontrol edin. Varsa tarayıcı ayrıntılarında tarayıcı, konum, IP adresi ve göreli zaman bulunabilir. Mobil satırlar dosya.dev uygulamasını belirtir.
5. **Diğer oturumları açık tutup tutmayacağınıza karar verin.** Aynı fiziksel cihazdaki ayrı tarayıcı girişleri ayrı satırlar oluşturabilir. Bilmediğiniz etiketleri belirli bir kişinin kimliğinin kanıtı değil, inceleme nedeni sayın.

<figure class="help-screenshot">
  <a href="/screenshots/sessions-review-2026-10-10.webp">
    <img src="/screenshots/sessions-review-2026-10-10.webp" alt="İki oturum satırıyla Etkin oturumlar. 1, Bu oturum rozetini; 2, Diğer tüm oturumları sonlandır düğmesini gösterir." width="1160" height="730" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Açık tutmak istediğiniz oturumu Bu oturum rozetiyle belirleyin. <strong>2.</strong> Diğer girişleri kapatmak için Diğer tüm oturumları sonlandır seçin. <a href="/screenshots/sessions-review-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Adımlar: diğer oturumları kapatın

1. **Açık tutacağınız cihazda kalın.** Satırının yanında **Bu oturum** gördüğünüzü doğrulayın.
2. **Diğer tüm oturumları sonlandır seçin.** Listede birden fazla oturum varsa düğme listenin altında görünür. Güncel web arayüzünde seçmek sonlandırmayı doğrudan başlatır; ek onay penceresi yoktur.
3. **Sonucu bekleyin.** Başarılı istekte **Oturumlar sonlandırıldı** ve **Diğer tüm oturumlarınızdan çıkış yapıldı.** görünür. Liste yeniden yüklenir.
4. **Kalan erişimi kontrol edin.** Mevcut oturumunuz açık kalır. Önbellek geçersiz kılma tamamlanınca sonlandırılan diğer cihazlar yeni istekte yeniden kimlik doğrulaması yapmalıdır. Mevcut cihaza bağlı sistem uzantısı da korunabilir.

Mevcut tarayıcıdan çıkmak için **Hesap menüsü** seçeneğini açıp **Çıkış yap** seçeneğini belirleyin.

<figure class="help-screenshot">
  <a href="/screenshots/sessions-revoked-2026-10-10.webp">
    <img src="/screenshots/sessions-revoked-2026-10-10.webp" alt="Sonlandırma sonrası tek satırlı Etkin oturumlar. 1, kalan satırın Bu oturum rozetini gösterir." width="1160" height="730" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Diğer test oturumu sonlandırıldıktan sonra mevcut oturum açık kalır. <a href="/screenshots/sessions-revoked-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Beklenen sonuç

Etkin oturum listesini incelediniz; istendiyse diğer girişleri kapattınız. Sonlandırma, bu hesap işleminin yönettiği diğer tarayıcı oturumlarını ve mobil uygulama erişim bilgilerini etkiler. Hesabınızı veya saklanan dosyalarınızı silmez.

## Sınırlamalar

- Güncel web sayfası **Diğer tüm oturumları sonlandır** seçeneğini sunar. Her cihazın yanında ayrı **Geçersiz kıl** denetimi yoktur.
- Cihaz etiketleri istemci bilgisinden çıkarılır. Bilgi daha kesin tanımlamaya yetmiyorsa satırda **Unknown device** veya **Mobile app** yazabilir.
- Liste, tüm geçmiş girişlerin veya etkinliklerin günlüğü değildir. Bu oturum olarak işaretlenmeyen tarayıcı oturumunun göreli zamanı oluşturulma anına dayanır; cihazın son işleminin kanıtı saymayın.
- İşlem mevcut oturumu korur; bağlı uzantılarını da koruyabilir. Tam olarak tek satır kalacağı anlamına gelmez.
- Önbellek geçersiz kılma sonlandırmayla başlar; başka etkin worker örneği veya uç önbellek yetkilendirmeyi kısa süre koruyabilir. Sonlandırılan ve kontrolünüzde olan cihazda yeni kimlik doğrulamalı istekle reddi doğrulayın.
- Oturumu sonlandırmak o cihaza önceden indirilen dosyaları silmez. API anahtarları ve paylaşım bağlantılarının kendi erişim denetimleri vardır.

## Sorun giderme

Sonlandırma düğmesi yoksa tek oturum listelenip listelenmediğine bakın. Bu beklenir; düğmenin sonlandıracağı başka listelenmiş oturum yoktur.

**Geçersiz kılınamadı.** görürseniz yanındaki mesajı okuyup bağlantınızı kontrol edin. Mevcut oturumun süresi dolduysa yeniden oturum açın, **Oturumlar** bölümüne dönün. Yeniden denemeden listeyi inceleyin.

Sayfa beklenmedik biçimde **Oturum yok** gösterirse bağlantıyı kontrol ettikten sonra yenileyin. Boş görünümün tek başına tüm diğer cihazlardan çıkıldığını kanıtladığını varsaymayın; sayfa başarıyla yüklendikten sonra sonucu doğrulayın.

Cihaz açıklanamıyorsa veya sonlandırma tekrar tekrar hata veriyorsa [özel desteğe](https://app.dosya.dev/support) başvurun. Cihaz etiketini ve hatayı özel kanaldan paylaşın. Herkese açık görüntülerde IP adreslerini ve diğer kişisel ayrıntıları gizleyin.

## Sık sorulan sorular

### Diğer tüm oturumları sonlandır beni burada da çıkarır mı?

İşlem, isteği gönderen oturumu koruyacak biçimde tasarlanmıştır. Mevcut tarayıcı girişini kapatmak için **Hesap menüsü** içindeki **Çıkış yap** seçeneğini kullanın.

### Aynı cihaz türü için neden birden fazla satır var?

Satırlar, fiziksel donanımın benzersiz envanterini değil, oturum veya uygulama erişim bilgisini temsil eder. Örneğin Mac’te birden fazla giriş, birden fazla **Mac** satırı oluşturabilir.

### API anahtarı kullanan aracı da durdurur mu?

API anahtarları ayrı sayfada yönetilir. **Profil → API anahtarları** bölümünü açıp ilgili anahtarı bulun. O erişim bilgisi artık çalışmamalıysa **Geçersiz kıl** seçeneğini kullanın. [API anahtarı yönetimine](/developers/api-key) bakın.

## İlgili kılavuzlar

- [İki adımlı doğrulamayı açın](/account/two-factor)
- [API anahtarı yönetimi](/developers/api-key)
- [Mevcut oturum eğitimini izleyin](https://dosya.dev/tutorials/review-your-sessions/)
