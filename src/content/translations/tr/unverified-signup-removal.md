---
{
  "articleId": "hc-unverified-signup-removal",
  "locale": "tr",
  "revision": 1,
  "title": "Kaydolduktan sonraki 24 saat içinde e-postanızı doğrulayın",
  "summary": "E-postayla yapılan ve 24 saat içinde doğrulanmayan kayıtlar silinir. Bunun kimleri etkilediğini, zamanında doğrulamayı ve silinmeden sonra yeniden başlamayı öğrenin.",
  "category": "account",
  "articleSlug": "unverified-signup-removal",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "2026-11-27 tarihinde apps/api/src/pages/api/internal/accounts/sweep-unverified.ts (24 saatlik ek süre, saatlik toplu işlemler, OAuth hariç tutma), apps/api/src/pages/api/auth/signup.ts (doğrulanmamış satırın created_at sıfırlanmadan yeniden kullanılması), apps/api/src/lib/oauth.ts ve apps/api/src/lib/mobile-oauth.ts (verifyAccountAndClearInheritedPassword), apps/api/src/lib/account/purge.ts, apps/api/src/lib/email/templates.ts ve apps/help/src/content/articles/signin-complete-email-verification.md kaynak dosyalarıyla yerelde karşılaştırılarak incelendi. Gerçek bir silmeyi gözlemlemek için hiçbir hesap 24 saat doğrulanmadan bırakılmadı.",
  "related": [
    "hc-signin-complete-email-verification",
    "hc-create-account",
    "hc-identity-methods"
  ],
  "keywords": [
    "doğrulanmamış hesap",
    "e-posta doğrulama süresi",
    "kayıttan sonra silinen hesap",
    "doğrulama kodu",
    "yeniden kaydolma",
    "e-posta doğrulama"
  ],
  "sourceRevision": 1,
  "sourceHash": "dfd40654abcb0608e6304d637760186cb54a560151f1e46ee31058d3c9dd14df"
}
---
E-posta adresi ve parolayla yeni bir hesap oluşturduğunuzda adresin size ait olduğunu kanıtlamanız gerekir. E-postayla gönderdiğimiz kodu girene kadar hesapla oturum açılamaz. Hesap 24 saat boyunca doğrulanmazsa onu sileriz.

Bu kural yalnızca hiç doğrulanmamış e-posta kayıtlarını etkiler. **Google**, **GitHub** veya **Apple** ile oluşturulan hesaplar ilk andan itibaren doğrulanmış sayılır, çünkü kimlik sağlayıcısı adresi zaten onaylamıştır. Bir kez doğrulanmış hesap bu kural nedeniyle hiçbir zaman silinmez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/unverified-signup-removal-help-workflow-2026-11-27.webp" data-light-href="/screenshots/unverified-signup-removal-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/unverified-signup-removal-help-workflow-2026-11-27-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/unverified-signup-removal-help-workflow-2026-11-27-dark.webp" type="image/webp" /><img src="/screenshots/unverified-signup-removal-help-workflow-2026-11-27.webp" alt="Dört panel: kaydolma, e-postayla gelen kodu girme, kodu yeniden gönderme veya adresi değiştirme ve 24 saat içinde doğrulama." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>24 saat içinde doğrulayın. Doğrulanmamış e-posta kayıtları bu sürenin sonunda silinir. <a class="workflow-map-full" href="/screenshots/unverified-signup-removal-help-workflow-2026-11-27.webp" data-light-href="/screenshots/unverified-signup-removal-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/unverified-signup-removal-help-workflow-2026-11-27-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Doğrulanmamış kayıtları neden siliyoruz

Doğrulanmamış bir hesapla oturum açılamaz. Bu yüzden hesapta dosya bulunmaz ve onu kimse kullanamaz. Çoğu, yanlış yazılmış bir adresten veya yarıda bırakılmış bir kayıttan kalır. Bu hesapları tutmak e-posta adresini de kilitlerdi: gerçek sahibi dahil hiç kimse o adresle kaydolamazdı. Bir gün sonra silmek adresi serbest bırakır ve kullanamayacağımız kişisel verileri sistemlerimizden uzak tutar.

## Adımlar: süre dolmadan doğrulayın

1. E-posta adresiniz ve parolanızla kaydolun. Bu adrese hemen altı haneli bir kod göndeririz.
2. **Your dosya.dev verification code** başlıklı e-postayı açın. Gönderenini ve gönderildiği adresi kontrol edin.
3. Kodu **E-posta adresinizi doğrulayın** sayfasına girip **E-postayı doğrula** düğmesine basın. Kod 10 dakika geçerlidir.
4. Kodun süresi dolduysa veya kod hiç gelmediyse **Kodu yeniden gönder** seçeneğini seçin ve yalnızca en yeni e-postayı kullanın. İstenmeyen e-posta ve karantina klasörlerine de bakın.
5. Adresi yanlış yazdıysanız **Farklı e-posta adresi kullan** seçeneğini seçin ve doğru adresle yeniden kaydolun.
6. Kod kabul edildiğinde dosya.dev **Hoş geldiniz** sayfasını ya da yarım kalan kod kullanma adımınızı açar. Hesabınız doğrulanmış olur ve 24 saat kuralı artık geçerli olmaz.

Yeniden gönderme sınırlarını ve kod kilitlerini [e-posta doğrulama rehberi](/account/signin-complete-email-verification) ayrıntılı anlatır.

## 24 saat nasıl hesaplanır

Süre, hesap ilk oluşturulduğunda başlar. Kayıt formunu aynı adresle yeniden göndermek süreyi baştan başlatmaz. Bekleyen hesabı yeniden kullanır ve yeni bir kod göndeririz, ama ilk başlangıç zamanı değişmez.

Süresi dolan kayıtları saatte bir kontrol ederiz. Bu yüzden silme, süre dolduktan sonra yaklaşık bir saate kadar gecikebilir. Silinmek üzere seçilmeden önce doğrulanan hesap korunur.

Çok sayıda yanlış kod, doğrulamayı 24 saate kadar kilitleyebilir. Bu kilit süre dolduktan sonra da sürerse hesap, yeniden denemenize fırsat kalmadan silinebilir. Bu durumda adres serbest kalınca yeniden kaydolmanız yeterli.

## Daha hızlı yol: kimlik sağlayıcısıyla oturum açın

Adres bir Google, GitHub veya Apple hesabına aitse kod beklemek yerine o kimlik sağlayıcısıyla oturum açabilirsiniz. Aynı adresi kullanmak bekleyen hesabı hemen doğrular. Kaydolurken seçtiğiniz parolanın yerini kimlik sağlayıcısı alır. Bundan sonra onunla oturum açarsınız ya da daha sonra yeni bir parola belirleyebilirsiniz. [Oturum açma yöntemleri](/account/identity-and-sign-in) rehberine bakın.

## Beklenen sonuç

Doğrulanan hesap kalır ve bunun için bir süre sınırı yoktur. Doğrulanmayan hesap 24 saat sonra, onun için oluşturduğumuz boş çalışma alanıyla birlikte silinir. E-posta adresi de yeniden kaydolmak için serbest kalır.

## Hesabınız silindiyse

Kurtarılabilecek hiçbir şey kaybolmadı: hesapla oturum açılamıyordu, bu yüzden içinde dosya yoktu. [Hesap oluşturma](/account/create-and-verify-account) adımlarından yeniden başlayın. İsterseniz aynı adresi kullanın. Adres yeni kayıt olarak kabul edilir. Lisans veya promosyon kodu girdiyseniz doğruladıktan sonra onu yeniden girin.

## İlgili rehberler

- [E-posta doğrulamasını tamamlayın](/account/signin-complete-email-verification)
- [Hesap oluşturun ve e-postanızı doğrulayın](/account/create-and-verify-account)
- [Oturum açma yöntemlerini öğrenin](/account/identity-and-sign-in)
