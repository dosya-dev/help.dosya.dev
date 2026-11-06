---
{
  "articleId": "hc-vault-setup",
  "locale": "tr",
  "revision": 1,
  "title": "dosya.dev Vault’u kurup kilidini açın",
  "summary": "Şifrelenmiş Vault kimliğinizi oluşturun. Bir kez gösterilen kurtarma anahtarını kaydedip Vault’a girin; sonra güvenle kilitleyin ve açın.",
  "category": "files",
  "articleSlug": "vault-setup",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "İlk Vault kimliği kurulumu, tek seferlik kurtarma anahtarı iletişim kutusu, Vault parolasıyla açma ve elle kilitleme 2026-10-12 tarihinde yerel güncel web uygulamasıyla incelendi. Gösterilen anahtar kurmaca ve yalıtılmıştır. 2026-10-23 tarihli dar kaynak kontrolü: apps/web/src/components/e2ee/unlock-gate.tsx, hasIdentity false olunca SetupCard’ı otomatik gösterir. Set up encryption bir CardTitle; iki parola alanından sonraki gönderim common.action.setUp kullanır. İngilizce/Türkçe katalog başlık/işlem farkı doğrulandı. İlk tam inceleme tarihi korundu; üretimde Vault kurulmadı.",
  "related": [
    "hc-vault-overview",
    "hc-vault-files",
    "hc-vault-recovery",
    "hc-two-factor"
  ],
  "keywords": [
    "Vault kurulumu",
    "Vault parolası",
    "kurtarma anahtarı",
    "Vault kilidini açma",
    "Vault kilitleme",
    "şifrelenmiş kimlik"
  ],
  "sourceRevision": 2,
  "sourceHash": "cec3e0920c19ff63f49876bc3eee9f70a5fec2314dbc29e880c20949099ed3e1"
}
---
Vault kurulumu, alanlarınızı açmak için şifrelenmiş kimlik oluşturur. Ayrı Vault parolası gerektirir; yalnızca kurulumda bir kez görünen kurtarma anahtarı üretir.

## Başlamadan önce

- Güvenilir cihaz ve özel tarayıcı oturumu kullanın.
- Anahtar için parola yöneticisi veya güvenli çevrimdışı konum hazırlayın.
- Saklayabileceğiniz benzersiz Vault parolası seçin. Hesap parolanız onun yerine geçmez.
- Ekran paylaşmadan veya kurtarma ekranını kaydetmeden kurulumu bitirin.

## Adımlar: Vault kimliğini oluşturun

1. dosya.dev’de oturum açıp **Vault** bölümünü açın.
2. İlk kurulum hesabında kimlik kontrolü bitene kadar bekleyin. Form **Şifreleme kurulumu** başlığı altında otomatik görünür. Başlık düğme değildir.
3. Güçlü Vault parolası girip aynısını tekrar yazın.
4. Kurtarma uyarısını okuyup parola alanlarının altında **Kur** düğmesine basın.
5. **Kurtarma anahtarınızı kaydedin** iletişim kutusu görününce anahtarın tamamını parola yöneticisine veya güvenli çevrimdışı kayda kopyalayın.
6. **Kaydettim** düğmesine basmadan kopyanın tam olduğunu kontrol edin. Kurulum anahtarı yeniden göstermez.

<figure class="help-screenshot"><a href="/screenshots/vault-setup-passphrase-2026-10-12.webp"><img src="/screenshots/vault-setup-passphrase-2026-10-12.webp" alt="Yeni Vault parolası, eşleşen tekrar ve kurtarma uyarısıyla ilk dosya.dev Vault kurulumu." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Ayrı Vault parolası oluşturun. Kurtarma anahtarı da kaybolursa parola sıfırlanamaz veya şifrelenmiş dosyalar kurtarılamaz. <a href="/screenshots/vault-setup-passphrase-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

<figure class="help-screenshot"><a href="/screenshots/vault-recovery-key-2026-10-12.webp"><img src="/screenshots/vault-recovery-key-2026-10-12.webp" alt="Kurulumdan sonra bir kez gösterilen kurmaca anahtar, saklama bilgisi ve onay düğmesiyle Kurtarma anahtarınızı kaydedin iletişim kutusu." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Tek seferlik iletişim kutusunu kapatmadan anahtarı kaydedin. Görseldeki kurmacadır; hiçbir Vault’u açamaz. Gerçek anahtarınızı asla yayımlamayın veya göndermeyin. <a href="/screenshots/vault-recovery-key-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar: Vault’u sonra açın ve kilitleyin

1. Oturum açıkken **Vault** bölümünü açın.
2. Vault parolasını girip **Kilidi aç** düğmesine basın.
3. Gereken alanda çalışın.
4. Bitince kilit denetimini seçin. Etkin Vault oturumu bellekten temizlenir.
5. Sonraki erişimde parolayı yeniden girin.

## Beklenen sonuç

Kurulum veya kilit açmadan sonra Vault, **Alanlarım** ve hesabınızın erişebildiği **Benimle paylaşılanlar** alanlarını gösterir. Kilitlemek şifrelenmiş veriyi silmeden kilit açma ekranına döndürür.

## Sınırlar ve önlemler

- Anahtar bir kez gösterilir. Sonradan “anahtarı göster” ekranı yoktur.
- Vault parolası ve kurtarma anahtarı birlikte kaybolursa mevcut şifrelenmiş dosyalar okunamaz.
- Tarayıcı otomatik doldurması hesap parolasıyla Vault parolasını ayıramayabilir. Göndermeden değeri kontrol edin.
- Etkin anahtarlar açık tarayıcı oturumu boyunca tutulur. Cihazı başkası kullanmadan Vault’u kilitleyin.

## Sorun giderme

**İki Vault parolası eşleşmiyor.** İkisini dikkatle yeniden girin. Klavye düzeni, harf büyüklüğü ve parola yöneticisi önerilerini kontrol edin.

**Kayıtlı kurtarma anahtarı eksik görünüyor.** Tek seferlik iletişim kutusunu kapatmayın. Yeniden kopyalayıp güvenli hedefte başını ve sonunu doğrulayın.

**Vault parolası kilidi açmıyor.** Hesaba oturum açma parolası değil Vault parolası kullandığınızı doğrulayın. Kayıpsa kurtarma anahtarıyla açmaya geçin.

**Yenileyince veya yeni oturumda Vault kilitleniyor.** Yeniden açın. Anahtarlar tarayıcı depolamasında tekrar kullanılabilir gizli bilgi olarak tutulmaz.

## İlgili kılavuzlar

- [dosya.dev Vault’u anlayın](/files/vault-overview)
- [Şifrelenmiş Vault dosyaları yükleyip indirin](/files/vault-files)
- [dosya.dev Vault erişimini kurtarın](/files/vault-recovery)
- [İki adımlı doğrulama kurun](/account/two-factor)
