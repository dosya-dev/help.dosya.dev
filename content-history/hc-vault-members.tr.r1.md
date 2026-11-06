---
{
  "articleId": "hc-vault-members",
  "locale": "tr",
  "revision": 1,
  "title": "Vault alanına erişim verin veya kaldırın",
  "summary": "Şifrelenmiş alana başka dosya.dev hesabını davet edin. Anahtara güvenmeden kişiyi doğrulayın; anahtar yenileyerek gelecekteki erişimi kaldırın.",
  "category": "files",
  "articleSlug": "vault-member-access",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "Vault Üyeler listesi, davet, ilk kullanımda güven uyarısı ve geçersiz kılma onayı 2026-10-12 tarihinde yerel güncel web uygulaması/şifreleme deposuyla incelendi. Görseller yalıtılmış temsili üyeler kullanır.",
  "related": [
    "hc-vault-overview",
    "hc-vault-setup",
    "hc-vault-files",
    "hc-vault-unlock-troubleshooting"
  ],
  "keywords": [
    "vault alanı paylaşımı",
    "vault üyeleri",
    "şifrelenmiş alana davet",
    "vault erişimini geçersiz kılma",
    "alan anahtarını yenileme",
    "ilk kullanımda güven"
  ],
  "sourceRevision": 1,
  "sourceHash": "0ae680468132bb4a86be121193a74abaa5b6328f0e3aaca309c81ab1e2341b7b"
}
---
Vault erişimi şifrelenmiş alan başına verilir. **Üyeler** panelinden kişiyi dosya.dev e-posta adresiyle davet edin. Kişiyi başka kanaldan doğrulayın; bitmesi gerektiğinde erişimi oradan geçersiz kılın.

## Başlamadan önce

- Vault’u açıp paylaşılacak doğru alana girin.
- Alıcının dosya.dev hesap adresini güvenilir kanaldan doğrulayın.
- Önce Vault şifrelemesini kurmasını isteyin. Şifrelenmiş kimliği olmayan hesap henüz davet edilemez.
- Erişim vermeden paylaşılan alana ait olmayan dosyaları kaldırın.
- Geçersiz kılmanın üyenin önceden indirdiği kopyaları silemeyeceğini anlayın.

## Adımlar: üye davet edin

1. **Vault** bölümünü açıp kilidini açın; istenen alanı seçin.
2. Şifrelenmiş liste üzerinde **Üyeler** seçeneğini seçin.
3. Üyeleri ve başlıktaki alan adını inceleyin.
4. Alıcının tam dosya.dev e-posta adresini girin.
5. Mevcut erişim ilk kullanımda güven kullandığından adresi alıcıyla dosya.dev dışında doğrulayın.
6. **Davet et** düğmesine basıp liste yenilenene kadar bekleyin.
7. Alıcıdan Vault’u açıp alanı **Benimle paylaşılanlar** altında kontrol etmesini isteyin.

<figure class="help-screenshot"><a href="/screenshots/vault-members-2026-10-12.webp"><img src="/screenshots/vault-members-2026-10-12.webp" alt="Şifrelenmiş Board records alanı için üyeler, ilk kullanımda güven bilgisi ve davet alanıyla dosya.dev Vault Üyeler iletişim kutusu." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Davetten önce alan adını ve üyeleri kontrol edin. Gösterilenler yalıtılmış temsili hesaplardır. İlk anahtara güvenmeden gerçek kişiyi dosya.dev dışında doğrulayın. <a href="/screenshots/vault-members-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar: üyenin erişimini geçersiz kılın

1. Alanı açıp **Üyeler** seçeneğini seçin.
2. Erişimi bitecek tam e-postayı bulun.
3. Geçersiz kılma denetimini seçin.
4. Onayı okuyun. Alanın anahtarı yenilenir; üye gelecekteki içeriği okuyamaz. Önceden indirdiği kopyalar onda kalır.
5. **Geçersiz kıl** düğmesine basıp anahtar yenileme bitene kadar Vault’u açık tutun.
6. **Üyeler** panelini yeniden açıp e-postanın kaldırıldığını doğrulayın.

<figure class="help-screenshot"><a href="/screenshots/vault-revoke-access-2026-10-12.webp"><img src="/screenshots/vault-revoke-access-2026-10-12.webp" alt="Alan anahtarının yenileneceğini ama önceden indirilen dosyaların eski üyede kalacağını belirten Vault erişim iptal onayı." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Geçersiz kılmak, anahtarı yenileyerek gelecekteki alan içeriğini korur. Önceden indirilen dosyayı geri alamaz veya silemez. <a href="/screenshots/vault-revoke-access-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Davet edilen kişi Vault’u açınca şifrelenmiş alanı **Benimle paylaşılanlar** altında görür. Erişim geçersiz kılınıp anahtar başarıyla yenilendikten sonra çıkarılan kişi gelecekteki içeriği okuyamaz. E-postası üye listesinde görünmez.

## Sınırlar ve güven kapsamı

- Vault alan üyeliği normal çalışma alanı üyeliğinden ve paylaşım bağlantılarından ayrıdır.
- Mevcut arayüzde otomatik anahtar şeffaflığı koruması henüz yoktur. Yeni kişiyi başka kanaldan doğrulayın.
- Alıcının önceden Vault şifreleme kimliği olmalıdır.
- Geçersiz kılma, eski üyenin indirdiği veya başka biçimde sakladığı yerel kopyaları kaldıramaz.
- Büyük alanın anahtarını yenilemek zaman alabilir. Vault’u açık tutun ve etkin oturumu kapatmayın; arayüz onaylamadan işlemin bittiğini varsaymayın.

## Sorun giderme

**Davet, kişinin şifrelemeyi kurmadığını söylüyor.** Vault’u açıp şifreleme kimliği oluşturmasını, kurtarma anahtarını saklamasını isteyin. Bitirince yeniden deneyin.

**Yanlış e-posta davet edildi.** Hemen üyenin erişimini geçersiz kılın. Anahtar yenilenince doğrulanmış adresi davet edin.

**Alıcı alanı bulamıyor.** Tam hesap adresini doğrulayın. Vault’u açıp **Benimle paylaşılanlar** bölümünü kontrol etmesini, ardından mevcut oturumu yenilemesini isteyin.

**Üyeler yüklenmiyor.** Vault açık kalsın. Etkin alanı doğrulayıp bağlantıyı kontrol ettikten sonra yeniden deneyin. Çözüm olarak aynı alanın kopyasını oluşturmayın.

**Geçersiz kılma takılmış görünüyor.** Anahtar yenilenirken Vault açık kalsın. Hata verirse özel destek için görünen hatayı ve alan adını saklayın. Vault parolası veya kurtarma anahtarını asla eklemeyin.

## İlgili kılavuzlar

- [dosya.dev Vault’u anlayın](/files/vault-overview)
- [dosya.dev Vault’u kurup açın](/files/vault-setup)
- [Şifrelenmiş Vault dosyaları yükleyip indirin](/files/vault-files)
- [Açılmayan Vault sorununu giderin](/troubleshooting/vault-unlock)
