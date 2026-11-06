---
{
  "articleId": "hc-vault-overview",
  "locale": "tr",
  "revision": 1,
  "title": "dosya.dev Vault’u anlayın",
  "summary": "Vault’un neyi koruduğunu, tarayıcıda şifrelemenin ve alanların işleyişini öğrenin. Normal dosya veya parolalı paylaşımın ne zaman uygun olduğunu anlayın.",
  "category": "files",
  "articleSlug": "vault-overview",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "Vault kurulum, kilit açma, alan, yükleme, indirme ve kilit durumları 2026-10-12 tarihinde yerel güncel web uygulaması ve şifreleme durum yönetimiyle incelendi. Görseller yalıtılmış temsili veri kullanır. 2026-10-23 tarihli dar kaynak kontrolü: apps/web/src/components/e2ee/encrypted-browser.tsx üzerinden şifrelenmiş klasör gezinmesi, currentFolderId yüklemeleri ve bırakma filtresi; apps/web/src/stores/e2ee.ts üzerinden klasöre göre durum yönetimi yöntemleri doğrulandı. Mevcut klasör gezinmesi, desteklenmeyen ağaç içe aktarmadan ayrıldı. İlk tam inceleme tarihi korundu; üretimde Vault işlemi yapılmadı.",
  "related": [
    "hc-vault-setup",
    "hc-vault-files",
    "hc-vault-recovery",
    "hc-password-link"
  ],
  "keywords": [
    "Vault",
    "uçtan uca şifreleme",
    "şifrelenmiş dosyalar",
    "şifrelenmiş alan",
    "istemcide şifreleme",
    "vault kilidi"
  ],
  "sourceRevision": 2,
  "sourceHash": "e870663279e4dacd1ee330d4d7a427ccb1ed758814cd3eafe3f52f0b62beb60f"
}
---
dosya.dev Vault, uçtan uca şifrelenmiş dosyalar için ayrı bir bölümdür. Tarayıcı, dosyayı cihazdan çıkmadan şifreler. dosya.dev şifrelenmiş veriyi saklar. Vault’u Vault parolası veya kurtarma anahtarıyla yerelde açarsınız.

## Başlamadan önce

- Vault koruması mı yoksa normal depolamanın işbirliği özellikleri mi gerektiğine karar verin.
- Güvendiğiniz cihazda güncel tarayıcı kullanın.
- Kurulumdan önce kurtarma anahtarının saklanacağı yeri planlayın. Yalnızca bir kez gösterilir.
- Hesap parolanızın ve Vault parolanızın farklı şeyleri koruduğunu unutmayın.

## Adımlar: doğru depolama yöntemini seçin

1. Normal dosya tarayıcısı ve normal paylaşım akışları için **normal dosyalar** ile çalışın.
2. Alıcıya parolayla korunan bağlantı gerekiyorsa **parolalı paylaşım bağlantısı** kullanın. Bu, kayıtlı dosyayı Vault dosyası yapmaz.
3. Tarayıcıda şifreleme istiyor, ayrı Vault parolası ve kurtarma anahtarını yönetebiliyorsanız **Vault** bölümünü kullanın.
4. Vault içinde Bir **Alan** seçin veya oluşturun. **Alanlarım** size aittir. **Benimle paylaşılanlar**, başka üyenin size erişim verdiği şifrelenmiş alanları içerir.
5. Bitince, özellikle ortak cihazda Vault’u kilitleyin. Etkin bellek içi Vault oturumu temizlenir.

<figure class="help-screenshot"><a href="/screenshots/vault-setup-passphrase-2026-10-12.webp"><img src="/screenshots/vault-setup-passphrase-2026-10-12.webp" alt="Şifrelenmiş kimlik oluşturmadan ayrı Vault parolası ve tekrarını isteyen dosya.dev Vault kurulumu." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Vault kurulumu ayrı parolayla başlar. Parola ve kurtarma anahtarı birlikte kaybolursa şifrelenmiş dosyalar kurtarılamaz. <a href="/screenshots/vault-setup-passphrase-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

<figure class="help-screenshot"><a href="/screenshots/vault-encrypted-files-2026-10-12.webp"><img src="/screenshots/vault-encrypted-files-2026-10-12.webp" alt="Özel/paylaşılan şifrelenmiş alanlar, Uçtan uca şifreli rozeti, yükleme denetimi ve şifrelenmiş dosyalarla açık Vault." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Açık Vault, şifrelenmiş dosyaları alanlarda düzenler. Görselde yalıtılmış temsili dosya ve alan adları vardır. <a href="/screenshots/vault-encrypted-files-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Vault açıkken erişebildiğiniz alanları görüp şifrelenmiş dosyalarıyla çalışabilirsiniz. Yüklemede şifreleme ve indirmede şifre çözme tarayıcıda olur. Kilitleyince veya oturum bitince dosyaları okumak için yeniden açmalısınız.

## Sınırlar ve güvenlik kapsamı

- Unutulan Vault parolası sıfırlanamaz; kayıp kurtarma anahtarı yeniden oluşturulamaz.
- Tarayıcı mevcut şifrelenmiş klasörlerde gezinip tekil dosyaları açık klasöre yükler. Klasör ağacı içe aktarma yoktur. Klasör bırakmak hiyerarşiyi oluşturmaz veya alt içeriği yüklemez. Yanında bırakılan tekil dosyalar mevcut şifrelenmiş klasöre yüklenir.
- Normal paylaşım bağlantıları ve parolaları Vault erişiminden ayrıdır; Vault dosyalarının şifresini çözmez.
- Kurtarma anahtarınıza sahip herkes Vault kimliğinizin kilidini açabilir. Çok değerli gizli bilgi gibi saklayın.
- Uçtan uca şifreleme, Vault akışında dosya içeriğini korur. Cihazı, tarayıcı oturumunu ve hesabı güvene alma gereğini kaldırmaz.

## Sorun giderme

**Vault farklı parola istiyor.** Normal hesap parolası yerine kurulumdaki Vault parolasını girin.

**Bırakılan klasör görünmedi.** Tarayıcı klasör ağacı içe aktarmaz. Gereken tekil dosyaları doğru alana veya mevcut şifrelenmiş klasöre doğrudan yükleyin. Alt içeriğin yüklendiğini varsaymayın.

**Ekip arkadaşı Vault dosyasının normal paylaşımını açamıyor.** Vault şifrelenmiş alan üyeliği kullanır. Normal dosya bağlantısı göndermek yerine kişiyi Vault erişim akışından ekleyin.

**Kilitleyince dosyalar kayboldu.** Vault’u yeniden açın. Kilitlemek yerel oturumu kaldırır; şifrelenmiş alan veya dosyalarını silmez.

## İlgili kılavuzlar

- [dosya.dev Vault’u kurup açın](/files/vault-setup)
- [Şifrelenmiş Vault dosyaları yükleyip indirin](/files/vault-files)
- [dosya.dev Vault erişimini kurtarın](/files/vault-recovery)
- [Paylaşım bağlantısını parolayla koruyun](/sharing/password-link)
