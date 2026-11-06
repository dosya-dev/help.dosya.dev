---
{
  "articleId": "hc-desktop-vault-unlock",
  "locale": "tr",
  "revision": 1,
  "title": "Masaüstü uygulamasında Vault kilidini açın",
  "summary": "Vault parolası veya 32 baytlık kurtarma anahtarıyla kilidi açın. Yerel anahtar işleyişini anlayın. Geri alınamaz yok etme ve sıfırlamadan kaçının.",
  "category": "desktop",
  "articleSlug": "desktop-vault-unlock",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/desktop/src/renderer/components/vault/UnlockGate.tsx, apps/desktop/src/renderer/lib/vault/store.ts, packages/e2ee-client/src/session.ts ve apps/api/src/pages/api/e2ee/oprf-evaluate.ts üzerinden yerelde doğrulandı. Üretim davranışı test edilmedi, üretimde işlem yapılmadı.",
  "related": [
    "hc-vault-overview",
    "hc-vault-recovery"
  ],
  "keywords": [
    "masaüstü Vault kilidini açma",
    "masaüstü uygulamasında Vault",
    "dosya.dev yardım",
    "masaüstü bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "06d4ab08bd6c5440302a3328230ed4b9a07d53c38e4af91c2d3b39e09361a874"
}
---
Kilit açma bu bilgisayardaki şifreleme oturumunu yeniden oluşturur. dosya.dev ham Vault parolasını hiç almaz. İstemci doğrulanmış OPRF alışverişi için parolayı körleştirir, yerelde Argon2id uygular ve özel kimlik anahtarlarının şifresini yalnızca bellekte çözer.

<figure class="help-screenshot"><a href="/screenshots/desktop-vault-unlock-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-vault-unlock-help-workflow-2026-10-14.webp" alt="Masaüstü Vault kilit açma akışı: Vault parolası modu, kurtarma anahtarı modu ve kilidi açık şifreli alan tarayıcısı." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Vault parolasını veya kurulumda bir kez gösterilen ve sakladığınız kurtarma anahtarını kullanın. <a href="/screenshots/desktop-vault-unlock-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

- Doğru dosya.dev hesabında oturum açın. Kimlik kaydı ve Vault parolasını güçlendirme alışverişi için internet bağlantısını koruyun.
- Hesap parolasıyla aynı olması gerekmeyen Vault parolasını kullanın. Hesap parolası yalnızca **Vault'u yok et ve baştan başla** için istenir.
- Vault parolası yoksa kurulumda bir kez 64 onaltılık karakterle gösterilen 32 baytlık kurtarma anahtarını bulun. Saklarken eklenen boşluklar, kısa çizgiler ve satır sonları yok sayılır.

## Adımlar

1. Masaüstü kenar çubuğunda **Vault** bölümünü açın. İstemci hesabın şifreli kimliği olup olmadığını denetlerken bekleyin.
2. **Vault kilidini aç** bölümünde **Vault parolanız** alanına parolanızı girip **Kilidi aç** seçeneğini seçin. Yerel anahtar türetme sırasında **Kilit açılıyor…** görünür.
3. Kurtarma için **Kurtarma anahtarı kullan** seçeneğini seçin. Değeri **Kurtarma anahtarı** alanına yapıştırıp **Kilidi aç** seçeneğini seçin. Geri dönmek için **Vault parolasını kullan** seçeneğini seçin.
4. Vault tarayıcısı görününce başlıkta **Uçtan uca şifrelenmiş** yazdığını ve alanlarınızın yüklenmeye başladığını doğrulayın.
5. Bilgisayardan ayrılırken **Kilitle** seçeneğini seçin. Kilitleme etkin oturumu, açık alanı, klasör kayıtlarını ve üye listesini uygulama belleğinden kaldırır.

<figure class="help-screenshot"><a href="/screenshots/vault-overview-2026-10-13.webp"><img src="/screenshots/vault-overview-2026-10-13.webp" alt="Uzaktaki şifreli kimlik malzemesini ve yerel cihazda açılan anahtarları gösteren Vault güvenlik genel bakışı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Hizmet şifrelenmiş kimlik malzemesini saklar. Kilidi açılmış özel anahtarlar masaüstü şifreleme motorunda kalır. <a href="/screenshots/vault-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Hatalar ve yeniden deneme süreleri

- **Şifreleme durumu denetlenemedi.**, kimlik durumunu belirsiz bırakır ve **Yeniden dene** sunar. Çözüm diye kurulum seçmeyin. Gerçek kimlik anahtarlarını değiştirmek mevcut şifreli veriyi erişilemez bırakır.
- Yanlış Vault parolası **Vault parolası yanlış veya Vault kimliği bulunamadı.** üretir. Yanlış kurtarma değeri **Bu kurtarma anahtarıyla Vault'un kilidi açılamadı.** üretir. Mesajlar iç kriptografik ayrıntıları bilerek açıklamaz.
- **Bu sürümde kurtarma anahtarıyla kilit açma henüz kullanılamıyor. Sonraki güncellemeden sonra yeniden deneyin.** Kurtarmayı yeniden denemeden önce masaüstü uygulamasını güncelleyin.
- Kimliği doğrulanmış OPRF uç noktası her hesap için 3.600 saniyede 10 değerlendirmelik kayan pencere sınırını tek yalıtılmış çalışma örneğinde uygular. Küresel dağıtılmış sayaç değildir. **Too many requests** dönerse tahmin etmeyi bırakın. **Retry-After** veya **X-RateLimit-Reset** süresini izleyin ya da kayıtlı kurtarma anahtarını kullanın.

## Son çare olarak sıfırlama

**Vault'u yok et ve baştan başla** yalnızca iki kilit açma yöntemi de kalıcı olarak kaybedildiyse kullanılmalıdır. Pencere dosya.dev **Hesap parolası** ister. **Bu işlemden sonra şifrelenmiş dosyalarımın kurtarılamayacağını anlıyorum.** onayı gerekir. Kimlik doğrulama uygulamasıyla 2FA kullanan hesapta **İki adımlı doğrulama kodu** da gerekir. Yer tutucu **6 haneli kod** dese de alan boşluk dışı en fazla 10 karakter kabul eder. E-posta kodlu 2FA tek istekli yeniden doğrulamayı tamamlayamaz ve **Destroying a vault is not available on accounts using email codes for two-factor authentication. Switch to an authenticator app in your security settings, then try again.** döner.

**Vault'umu yok et** seçmek bu hesabın Vault kimliğini, şifrelenmiş anahtar erişim izinlerini ve üyelik satırlarını siler. Paylaşılan alanın kalan üyeleri verilerini korusun diye çalışma alanı baş kayıtları, klasör dizinleri, dosya içerik listeleri, şifreli veri parçaları ve üyelik günlüğü bilerek tutulur. Eski şifrelenmiş veri bu hesap için kalıcı olarak okunamaz olur. Yeni kurulum ilişkisiz anahtarlar oluşturur. Önceki erişimi geri getiremez.

## Beklenen sonuç

Geçerli Vault parolası veya kurtarma anahtarı oturumun kilidini açar. Yalnızca hesabın anahtarlarını açabildiği alanlar görünür. Hatalı denemeler Vault kilidini kapalı tutar. Burada anlatılan tek geri alınamaz yol kimliği yok etmektir. Normal sorun gidermede asla kullanılmamalıdır.

## İlgili kılavuzlar

- [Vault işleyişini anlayın](/files/vault-overview)
- [Vault kurtarma](/files/vault-recovery)
