---
{
  "articleId": "hc-vault-verify-recovery-key",
  "locale": "tr",
  "revision": 1,
  "title": "Vault kurtarma anahtarını doğrulayın",
  "summary": "Vault kurtarma anahtarını gerçek mobil kilit açma yoluyla sınayın. Tam hata mesajını belirleyin; tek çevrimdışı kurtarma kopyasını koruyun.",
  "category": "files",
  "articleSlug": "vault-verify-recovery-key",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/mobile/src/vault/ui/onboarding/RecoveryKeyStep.tsx, apps/mobile/src/vault/ui/UnlockCard.tsx, apps/mobile/src/vault/store.ts, apps/mobile/src/vault/engine.ts, packages/e2ee-client/src/session.ts ve packages/e2ee-core/src/keys.ts ile yerelde incelendi. Bu belge güncellemesinde üretim test edilmedi. 2026-10-23 tarihli dar kaynak kontrolü: kaldırılmış RecoveryKeyCard başvurusu mevcut onboarding/RecoveryKeyStep.tsx ile değiştirildi. UnlockCard.tsx kurtarma seçimi, alanı ve gönderimini yönetir; her eşzamansız denemeden önce değeri temizler. RecoveryKeyStep.tsx anahtarı bir kez gösterip Finish setup ile temizler. Görev talimatları değişmedi. İlk tam inceleme tarihi korundu; üretimde kurtarma denenmedi.",
  "related": [
    "hc-vault-recovery",
    "hc-vault-unlock-troubleshooting"
  ],
  "keywords": [
    "Vault kurtarma anahtarını doğrulama",
    "Vault kurtarma ve tanılama",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "d5028d36de1848d9739be34a5419f21bc95a46a2f9bc943cf10251458b1e109f"
}
---
dosya.dev’de ayrı kurtarma anahtarı denetleyicisi yoktur. Doğrulama, kayıtlı anahtarla mevcut Vault kimliğini gerçekten açmaktır. Başarı, alanların kullandığı aynı şifrelenmiş kimliği çözebildiğini kanıtlar. Anahtarı yenilemez; girmediğiniz basılı kopyayı doğrulamaz.

<figure class="help-screenshot"><a href="/screenshots/vault-verify-recovery-key-help-workflow-2026-10-14.webp"><img src="/screenshots/vault-verify-recovery-key-help-workflow-2026-10-14.webp" alt="Mobilde Kurtarma anahtarı kullan ve Kurtarma anahtarıyla kilidi aç ile anahtar doğrulama akışı." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Asıl çevrimdışı kurtarma kaydını saklarken mevcut hesap kimliğine karşı doğrulayın. <a href="/screenshots/vault-verify-recovery-key-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

- Asıl çevrimdışı anahtarı yerinde tutun. Giriş için geçici kopya yapın. Kontrolde tek kopyayı taşımayın veya yok etmeyin.
- Açık hesabın anahtarı oluşturan hesap olduğunu doğrulayın. Başka dosya.dev hesabının doğru anahtarı doğrulamadan geçmez.
- Kurtarma gizli değeri rastgele 32 bayttır; 64 küçük harfli onaltılık karakter gösterilir. Mobil ayrıştırıcı çevredeki boşluk, satır sonu ve tireleri kabul eder.
- Şifrelenmiş hesap anahtarı paketi alınsın diye ağa bağlanın. Kurtarmayla açmak anahtarı dosya.dev’e göndermez; Vault parolası OPRF uç noktasını çağırmaz.

## Adımlar

1. Vault açıksa **Kilitle** düğmesine dokunun. Etkin oturum ve çözülmüş Vault önbelleği temizlenir. Bulut verisi veya kayıtlı kurtarma anahtarıyla şifrelenmiş kimlik paketi değişmez.
2. **Vault'un kilidini açın** ekranında **Kurtarma anahtarı kullan** seçeneğine dokunun.
3. Geçici kopyayı **Kurtarma anahtarı** alanına yapıştırın. İlk/son grupları çevrimdışı asılla gözle karşılaştırın.
4. **Kurtarma anahtarıyla kilidi aç** düğmesine dokunun. Başarılı olsa da olmasa da gönderilir gönderilmez alan temizlenir.
5. Beklenen **Alanlarım** ve **Benimle paylaşılanlar** kayıtlarını doğrulayın. Bilinen alan ve klasörü açın; kurtarılan kimliğin mevcut erişim izinlerini kullanabildiğini kanıtlayın.
6. Tekrar kilitleyin. Geçici pano/not kopyasını kaldırıp korunan çevrimdışı aslı saklayın.

<figure class="help-screenshot"><a href="/screenshots/vault-recovery-unlock-2026-10-12.webp"><img src="/screenshots/vault-recovery-unlock-2026-10-12.webp" alt="Kurtarma anahtarı alanı ve kurtarma gönderimiyle dosya.dev Vault kilit açma ekranı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Başarılı kurtarmayla kilit açma, aynı kimliği bu oturum için belleğe geri getirir. <a href="/screenshots/vault-recovery-unlock-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Vault açılır; bilinen alan içeriğinin şifresi mevcut kimlikle çözülür. Kontrol Vault parolasını, kurtarma anahtarıyla şifrelenmiş kimlik paketini, açık anahtarları, üyeliği, dosyaları veya planı değiştirmez. Vault parolası sonra kaybolursa tek yedek yol kurtarma anahtarıdır.

## Sorun giderme

**“Kurtarma anahtarı Vault'un kilidini açmadı.” görünüyor.** Hesabı ve 64 karakterin tamamını kontrol edin. Boşluk/tire otomatik kaldırılır. Eksik onaltılık basamak, onaltılık olmayan karakter, başka hesabın anahtarı veya değişmiş kayıtlı kurtarma anahtarıyla şifrelenmiş kimlik paketi doğrulanamaz.

**“Şifreleme durumu denetlenemedi.” görünüyor.** Doğrulamadan önce hesap anahtar paketi sorgusu tamamlanamadı. Bağlantıyı düzeltip **Tekrar** düğmesine dokunun. Kimlik durumu bilinmiyorken kurulum seçmeyin.

**Kilit açılıyor ama alan eksik.** Anahtar hesap kimliğini geri getirir; geçersiz kılınan üyeliği değil. Listeyi yenileyin. Paylaşılan alansa mevcut üyeden erişimi incelemesini isteyin.

**Kurulumda anahtarı saklamadan “Kurtarma anahtarını kaydedin” ekranını kapattınız.** Üretilen değer bir kez gösterilir; sonra mobil durum yönetimi unutur. Sonradan açıklanamaz veya yeniden oluşturulamaz. Vault parolasını koruyun. İki gizli bilgi kayıpsa şifrelenmiş kimlik/verisi kurtarılamaz.

**Kurtarmanın yeni Vault parolası ayarlamasını bekliyordunuz.** Mevcut mobil akış yalnızca kurtarmadan türetilen anahtarla oturum açar. Kimliği yeniden paketlemez veya eski Vault parolasını değiştirmez.

## İlgili kılavuzlar

- [Vault’u kurtarın](/files/vault-recovery)
- [Vault kilit açma sorunlarını giderin](/troubleshooting/vault-unlock)
