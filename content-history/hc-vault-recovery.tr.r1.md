---
{
  "articleId": "hc-vault-recovery",
  "locale": "tr",
  "revision": 1,
  "title": "dosya.dev Vault erişimini kurtarın",
  "summary": "Vault parolası yoksa kurtarma anahtarıyla kilidi açın. Vault kimliğini yok etmenin kalıcı sonuçlarını anlayın.",
  "category": "files",
  "articleSlug": "vault-recovery",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "Kurtarma anahtarıyla kilit açma ve yıkıcı Vault sıfırlama 2026-10-12 tarihinde yerel güncel web uygulaması/şifreleme durum yönetimiyle incelendi. Örnek anahtar kurmaca ve yalıtılmıştır. 2026-10-23 tarihli dar kaynak kontrolü: apps/api/src/pages/api/e2ee/user-keys.ts ve user-keys.delete.unit.test.ts ile yalnızca çağıranın kimlik/erişim izni/üyeliklerinin silindiği ve ortak verinin korunduğu doğrulandı. Geri alınamaz erişim kaybı kapsamı düzeltildi. Hesap parolası/TOTP ile yeniden doğrulama ve e-posta kodlu 2FA reddi doğrulandı. İlk tam inceleme tarihi korundu; üretimde Vault işlemi yapılmadı.",
  "related": [
    "hc-vault-setup",
    "hc-vault-overview",
    "hc-vault-files",
    "hc-password-reset"
  ],
  "keywords": [
    "Vault kurtarma",
    "kurtarma anahtarı",
    "Vault parolasını unuttum",
    "Vault yok etme",
    "şifrelenmiş kimliği sıfırlama",
    "kurtarılamayan dosyalar"
  ],
  "sourceRevision": 2,
  "sourceHash": "7d765a18dd241cb9db5c33c2eaf6668a3aee029f4f051eae89328020a127fb97"
}
---
Vault parolasını giremiyorsanız kurtarma anahtarını kullanın. Şifrelenmiş kimliğe erişimi geri verir. Kimliği yok etmek ayrı son çaredir; o kimlikle şifre çözme erişiminizi kalıcı olarak kaldırır. Başkalarının kimliklerini veya ortak alan verisine mevcut erişimlerini yok etmez.

## Başlamadan önce

- Kurulumda seçilen parola yöneticisi/çevrimdışı kayıtta anahtarı arayın.
- Özel ortamda çalışın. Anahtarı sohbet, e-posta, destek kaydı veya ekran kaydına yapıştırmayın.
- Kurtarma bitene kadar başka güvenilir cihazdaki açık Vault oturumu açık kalsın.
- **Vault'u yok et ve baştan başla** işlemini normal parola sıfırlama değil kalıcı veri kaybı sayın.

## Adımlar: kurtarma anahtarıyla kilidi açın

1. dosya.dev’de oturum açıp **Vault** bölümünü açın.
2. Kilit açma ekranında **Kurtarma anahtarı kullan** seçeneğini seçin.
3. Tam anahtarı yapıştırın veya yazın. Alan boşluk/tireler dâhil veya kaldırılmış biçimi kabul eder.
4. **Kilidi aç** düğmesine basın.
5. Gereken alanları açıp önemli dosyaların indirilip açılabildiğini doğrulayın.
6. Koruyabileceğiniz erişim için sunulan güvenlik denetimlerini izleyin. Yeni yolu doğrulayana kadar anahtarı güvende tutun.

<figure class="help-screenshot"><a href="/screenshots/vault-recovery-unlock-2026-10-12.webp"><img src="/screenshots/vault-recovery-unlock-2026-10-12.webp" alt="Kurtarma anahtarı alanı, Kilidi aç ve altta yıkıcı sıfırlama seçeneğiyle dosya.dev Vault kurtarma ekranı." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Vault parolası yoksa **Kurtarma anahtarı kullan** seçin. Alttaki yıkıcı sıfırlama yalnızca şifrelenmiş veriden vazgeçilebiliyorsa kullanılmalıdır. <a href="/screenshots/vault-recovery-unlock-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

<figure class="help-screenshot"><a href="/screenshots/vault-recovery-key-2026-10-12.webp"><img src="/screenshots/vault-recovery-key-2026-10-12.webp" alt="Kurmaca anahtar ve parola yöneticisinde/çevrimdışı saklama bilgisiyle tek seferlik dosya.dev Vault kurtarma iletişim kutusu." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Kurtarma anahtarı tek seferlik kurulum iletişim kutusundan gelir. Buradaki kurmacadır; hiçbir Vault’u açamaz. Gerçek anahtarınızı asla paylaşmayın. <a href="/screenshots/vault-recovery-key-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Geçerli kurtarma anahtarı mevcut Vault kimliğini ve alanlarını tarayıcıda açar. Yalnızca açık ekrana bakmak yerine bilinen dosyayı açarak/indirerek kurtarmayı doğrulayın.

## Adımlar: yalnızca şifrelenmiş veriden vazgeçilebiliyorsa baştan başlayın

1. Vault parolasını, kurtarma anahtarını ve açık oturumu olan güvenilir cihazları bulmak için tüm yolları deneyin.
2. Yıkıcı uyarıyı tam okuyun.
3. Paylaşılan alanlar dâhil eski kimlikle erişiminizden kalıcı olarak vazgeçebiliyorsanız **Vault'u yok et ve baştan başla** seçeneğini seçin. Diğer üyeler kendi kimlik/erişimlerini korur. Üyesi kalmayan alanı açabilecek kimse kalmaz.
4. Hesap parolası ve gerekli onayla doğrulayın. Kimlik doğrulama uygulamalı 2FA güncel kod ister. E-posta kodlu 2FA kullanan hesap yok etmeyi tamamlayamaz. Bu yoldan önce uygulamaya geçin.
5. Yeni şifrelenmiş kimlik oluşturup yeni kurtarma anahtarını saklayın.

## Sınırlar ve geri alınamaz sonuçlar

- Vault parolası sıfırlanamaz; eski kurtarma anahtarı üretilemez.
- İkisi kayıpsa eski şifrelenmiş dosyaları dosya.dev desteği kurtaramaz.
- Kimliği yok etmek eski dosyaları çözmez/taşımaz. Kimlik paketinizi, erişim izinlerinizi ve alan üyeliklerinizi siler; dosyalar yok edilen kimliğinizle okunamaz olur. Diğer üyelerin kimlikleri ve ortak alan verisi korunur. Kayıtlı yerel kopyalar etkilenmez.
- Hesap parolası ve sıfırlama e-postası Vault verisinin şifresini çözmez.
- Boşluk/tireleri kaldırmak kopya anahtarı normalleştirebilir. Eksik/değişmiş karakterler yeniden oluşturulamaz.

## Sorun giderme

**Kurtarma anahtarı reddediliyor.** Asıl güvenli kayıttan tekrar kopyalayın. Başındaki ve sonundaki boşlukları kaldırın; ilk/son karakterleri kontrol edin. Başka hesap veya kimliğin anahtarını kullanmayın.

**Başka yerde açık oturum var.** Açık tutun. Değiştirmeden veya yok etmeden gerekli dosyaları o güvenilir oturumdan indirin.

**İki adımlı doğrulama yıkıcı sıfırlamayı engelliyor.** Önce hesap düzeyinde erişimi kurtarın. Bu Vault parolasını kurtarmaz; kimliği yok etmeye izin vermek için gerekebilir.

**Vault parolası ve kurtarma anahtarı kayıp.** Yıkıcı seçenekten önce yedek ve parola yöneticisi geçmişini arayın. Destek şifrelemeyi aşamaz veya sonra eski dosyaları geri yükleyemez.

## İlgili kılavuzlar

- [dosya.dev Vault’u kurup açın](/files/vault-setup)
- [dosya.dev Vault’u anlayın](/files/vault-overview)
- [Şifrelenmiş Vault dosyaları yükleyip indirin](/files/vault-files)
- [dosya.dev hesap parolanızı sıfırlayın](/account/reset-password)
