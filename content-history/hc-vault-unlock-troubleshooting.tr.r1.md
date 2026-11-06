---
{
  "articleId": "hc-vault-unlock-troubleshooting",
  "locale": "tr",
  "revision": 1,
  "title": "Kilidi açılmayan Vault sorununu giderin",
  "summary": "Gizli bilgileri açığa çıkarmadan veya Vault’u yanlışlıkla yok etmeden şifreleme durumu, Vault parolası ve kurtarma anahtarı hatalarını teşhis edin.",
  "category": "troubleshooting",
  "articleSlug": "vault-unlock",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "Vault kimlik durumu yeniden denemesi, genel parola hatası, kurtarma anahtarı hatası ve yıkıcı sıfırlama önlemleri 2026-10-12 tarihinde yerel güncel web uygulaması/durum deposuyla incelendi. Görselde gerçek gizli bilgi yoktur. 2026-10-23 tarihli dar kaynak kontrolü: apps/api/src/pages/api/e2ee/user-keys.ts ve user-keys.delete.unit.test.ts ile yalnızca çağıranın kimlik/erişim izni/üyeliklerinin silindiği ve ortak verinin korunduğu doğrulandı. Geri alınamaz erişim kaybı kapsamı düzeltildi. Hesap parolası/TOTP ile yeniden doğrulama ve e-posta kodlu 2FA reddi doğrulandı. İlk tam inceleme tarihi korundu; üretimde Vault işlemi yapılmadı.",
  "related": [
    "hc-vault-recovery",
    "hc-vault-setup",
    "hc-vault-overview",
    "hc-two-factor-recovery"
  ],
  "keywords": [
    "Vault kilidi açılmıyor",
    "yanlış Vault parolası",
    "kurtarma anahtarı reddedildi",
    "şifreleme durumu hatası",
    "Vault sorun giderme",
    "Vault yok etme uyarısı"
  ],
  "sourceRevision": 2,
  "sourceHash": "1b55c18384e87f6f99519802c3f64d35a8d178948c41e7bc8870c96dd56cc133"
}
---
Vault kilit açma hatası genellikle üç aşamadan biridir: şifrelenmiş kimliğin varlığı kontrol edilemez, Vault parolası veya kurtarma anahtarı reddedilir. Değişiklikten önce aşamayı belirleyin.

## Başlamadan önce

- Varsa güvendiğiniz cihazdaki açık Vault oturumunu kapatmayın.
- Vault parolası/kurtarma anahtarını desteğe göndermeyin; kilit açma formu dışında sayfaya yapıştırmayın.
- Klavye düzeni, Caps Lock ve parola yöneticisi seçimini kontrol edin.
- **Vault'u yok et ve baştan başla** işlemini kalıcı veri kaybı sayın.
- Hizmet veya bağlantı belirsizse gizli bilgileri tekrar tekrar denemeden düzeltin.

## Adımlar: hatayı belirleyip düzeltin

1. **Vault** bölümünü açıp kart başlığı ve hatayı tam okuyun.
2. **Şifreleme durumu denetlenemedi.** yazıyorsa bağlantı kontrolünden sonra **Yeniden dene** seçeneğini seçin. Yeni kimlik oluşturmayın; uygulama eskisinin bulunup bulunmadığını belirlememiştir.
3. **Vault kilidini aç** yazıyorsa ayrı Vault parolasını girin. Hesap parolası farklı erişim bilgisidir.
4. Parola reddedilirse klavye ve otomatik doldurmayı doğrulayıp bir kez elle yazın. Şifrelenmiş kimlik ayrıntısı açıklamamak için bilerek genel hata verilir.
5. Vault parolası yoksa **Kurtarma anahtarı kullan** seçeneğini seçip kurulumdaki tam anahtarı yapıştırın. Boşluk ve tireler yok sayılır.
6. Kurtarma anahtarıyla açtıktan sonra bilinen dosyayı açın veya indirin. Doğru şifrelenmiş kimliğin açıldığını doğrulayın.

<figure class="help-screenshot"><a href="/screenshots/vault-recovery-unlock-2026-10-12.webp"><img src="/screenshots/vault-recovery-unlock-2026-10-12.webp" alt="Anahtar alanı, Kilidi aç ve altta ayrı gösterilen yok edip baştan başlama seçeneğiyle dosya.dev Vault kurtarma modu." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Kurtarma modunu yalnızca kurulumda saklanan anahtarla kullanın. Baştan başlamak yıkıcıdır; şifrelenmiş dosyaları kurtarmaz. <a href="/screenshots/vault-recovery-unlock-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Başarılı Vault parolası veya kurtarma anahtarı denemesi mevcut şifrelenmiş alanları açar. Başarılı şifreleme durumu denemesi mevcut kimliğin üzerine yazmadan doğru kurulum/kilit açma ekranını gösterir.

## Sınırlar ve geri alınamaz işlemler

- Vault parolası sıfırlanamaz; kayıp kurtarma anahtarı yeniden oluşturulamaz.
- Hesap parolası sıfırlama Vault verilerinin şifresini çözmez.
- Mevcut sürüm kurtarma anahtarıyla açmanın kullanılamadığını söylüyorsa güncelleyip yeniden deneyin. İstemci sürümü sorununu aşmak için Vault’u yok etmeyin.
- Vault kimliğinizi yok etmek o kimlikle erişiminizi kalıcı olarak kaldırır; erişim izinlerinizi ve alan üyeliklerinizi siler. Başkalarının kimliğini veya ortak alan verisine erişimini yok etmez. Erişimi devam eden üyesi olmayan alanı açabilecek kimse kalmaz.
- Yıkıcı sıfırlama hesap parolası, onay ve kimlik doğrulama uygulamasıyla 2FA açıksa güncel kod ister. E-posta kodlu 2FA bu işlemi tamamlayamaz. Önce kimlik doğrulama uygulamasına geçin. Kontroller yok etmeye izin verir; eski verinin şifresini çözmez.

## Belirli mesajlarda sorun giderme

**Şifreleme durumu denetlenemedi.** Kimlik durumu/bağlantı kontrolüdür; kimlik bulunmadığının kanıtı değildir. Bağlantı düzelince **Yeniden dene** seçeneğini seçin.

**Vault parolası yanlış veya Vault kimliği bulunamadı.** Ayrı Vault parolasını, klavye düzenini ve hesabı doğrulayın. Hâlâ bulunamıyorsa kurtarma anahtarını kullanın.

**Bu kurtarma anahtarıyla Vault'un kilidi açılamadı.** Asıl güvenli kayıttan yeniden kopyalayın. Başındaki ve sonundaki boşlukları kaldırıp başını/sonunu kontrol edin. Bu hesabın Vault kimliğine ait olduğundan emin olun.

**Bu sürümde kurtarma anahtarıyla kilit açma henüz kullanılamıyor.** Güncel istemciye geçin veya yenileyip sonra deneyin. Şifrelenmiş veriyi koruyun. Sırf bu yol kullanılamıyor diye yıkıcı sıfırlama yapmayın.

**Başka kilidi açık cihazınız var.** Çevrimiçi tutup yıkıcı işlemden önce gerekli dosyaları indirin.

**İki erişim bilgisi de kayıp.** Parola yöneticisi geçmişini, çevrimdışı kayıtları ve güvenilir cihazları arayın. Hiçbiri yoksa destek şifrelemeyi aşamaz. Yalnızca tüm eski şifrelenmiş dosyalardan vazgeçilebiliyorsa baştan başlayın.

## İlgili kılavuzlar

- [dosya.dev Vault erişimini kurtarın](/files/vault-recovery)
- [dosya.dev Vault’u kurup açın](/files/vault-setup)
- [dosya.dev Vault’u anlayın](/files/vault-overview)
- [Hesabın iki adımlı doğrulama erişimini kurtarın](/account/two-factor-recovery)
