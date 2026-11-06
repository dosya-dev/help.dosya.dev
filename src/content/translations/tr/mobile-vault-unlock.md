---
{
  "articleId": "hc-mobile-vault-unlock",
  "locale": "tr",
  "revision": 1,
  "title": "Mobilde Vault kilidini açın",
  "summary": "Telefonda Vault kilidini parolası veya kurtarma anahtarıyla açın. Beş dakikalık arka plan kilidini ve gösterilen kilit açma hatalarının çözümünü anlayın.",
  "category": "files",
  "articleSlug": "mobile-vault-unlock",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/mobile/src/vault/ui/UnlockCard.tsx, apps/mobile/src/vault/store.ts, apps/mobile/src/vault/engine.ts, apps/mobile/src/vault/backend.ts ve apps/api/src/pages/api/e2ee/oprf-evaluate.ts ile yerel olarak incelendi. Bu belge güncellemesinde üretim davranışı denenmedi.",
  "related": [
    "hc-vault-setup",
    "hc-vault-members"
  ],
  "keywords": [
    "mobil Vault kilidini açma",
    "Mobil uygulamada Vault",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "66186b1984c002ace54e91734aa0b909d15ccab8ad28bae8bad773baab57a360"
}
---
Vault her telefonda yerel olarak açılır. Vault parolanız güçlendirilerek şifreli kimliğinizi açmakta kullanılır. dosya.dev parolayı almaz veya yerine geçecek değer tutmaz. Vault kimliğine sahip hesapta oturum açmalısınız. Mobil istemci kilit açma kontrolünde ayrı plan ya da çalışma alanı rolü denetlemez.

<figure class="help-screenshot"><a href="/screenshots/mobile-vault-unlock-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-vault-unlock-help-workflow-2026-10-14.webp" alt="Vault parolası alanı, Kilidi aç düğmesi ve Kurtarma anahtarı kullan kontrolüyle mobil Vault kilit kartı." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Vault kilit kartı bir kerede tek gizli değer kabul eder ve her denemeden sonra alanı temizler. <a href="/screenshots/mobile-vault-unlock-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

- Yerel Vault çalışma zamanını içeren yayımlanmış dosya.dev mobil derlemesine güncelleyin. Expo Go gerekli yerel kripto modülünü sağlamaz.
- Açık dosya.dev hesabını doğrulayın. Vault kimlikleri ve alan üyelikleri yalnızca seçili depolama çalışma alanına değil hesaba aittir.
- Tam Vault parolasını veya kurulumda oluşturulan 64 karakterlik küçük harfli onaltılık kurtarma anahtarını hazır tutun. Yapıştırılan anahtardaki boşluk, satır sonu ve kısa çizgiler yok sayılır.
- Kilidi açarken çevrimiçi kalın. Parolayla açma kayıtlı anahtar paketini, açık OPRF anahtarını ve kimlik doğrulanmış OPRF değerlendirmesini ister. Kurtarma anahtarı kayıtlı paketi alır ama OPRF gidiş dönüşünü atlar.

## Adımlar

1. **Vault** sekmesini açın. Uygulamanın mevcut hesapta Vault kimliği olup olmadığını denetlemesini bekleyin.
2. **Vault'un kilidini açın** ekranında **Vault parolası** alanına değeri girip **Kilidi aç** seçeneğine dokunun. Alan boşken veya deneme sürerken düğme kullanılamaz.
3. Vault parolası yoksa **Kurtarma anahtarı kullan** seçeneğine dokunun. Kayıtlı anahtarı **Kurtarma anahtarı** alanına yapıştırıp **Kurtarma anahtarıyla kilidi aç** seçeneğini seçin. Geri geçmek için **Vault parolanızı kullanın** seçeneğine dokunun.
4. Kilit açılınca **Alanlarım** bölümünün göründüğünü doğrulayın. Başkalarının paylaştığı alanlar ayrı **Benimle paylaşılanlar** bölümündedir.
5. Bilerek kilitlemek için Vault ekranındaki **Kilitle** satırını kullanın. Uygulama arka planda beş dakika sonra da Vault’u kilitler. Dönünce yeniden yerel kilit açma gerekir.

<figure class="help-screenshot"><a href="/screenshots/vault-overview-2026-10-13.webp"><img src="/screenshots/vault-overview-2026-10-13.webp" alt="Alanlarım, Benimle paylaşılanlar, Yeni alan ve Kilitle kontrolleriyle açık dosya.dev Vault görünümü." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Kilidi açık oturum, alan listelerini ve açık Kilitle işlemini gösterir. <a href="/screenshots/vault-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Telefon çözülmüş kimliği yalnızca etkin Vault oturumunda tutar ve o hesaba atanmış alanları açabilir. Kilit açmak şifrelenmemiş dosya dışa aktarmaz; çalışma alanı, üye, plan veya bulut nesnesini değiştirmez.

## Sorun giderme

**“Şifreleme durumu denetlenemedi.” görünüyor.** Kimlik sorgusu başarısızdır. Bağlantıyı kontrol edip **Tekrar** seçeneğine dokunun. Kurulumu başlatmayın; kimliğin kontrol edilememesi hesapta Vault olmadığını kanıtlamaz.

**“Vault kilidi açılamadı. Vault parolanızı kontrol edip yeniden deneyin.” görünüyor.** Asıl parolayı yeniden girin. Alan önceki dokunuştan hemen sonra temizlenmiştir. Parola değerlendirmesi her mevcut API yalıtılmış çalışma örneğinde kişi başına saatte 10 denemeyle sınırlıdır. Sayaç küresel olarak paylaşılmaz. Mobil, HTTP 429 dâhil tüm kilit açma hatalarını aynı genel cümleyle değiştirir; `Retry-After` veya sıfırlanma saatini göstermez. Uygulamada geri sayım beklemeyin. Tekrarlanan denemeleri durdurup daha sonra deneyin.

**“Kurtarma anahtarı Vault'un kilidini açmadı.” görünüyor.** Anahtarın bu hesaba ait olduğunu ve tüm onaltılık karakterlerin kopyalandığını doğrulayın. Biçim boşlukları ve kısa çizgiler zararsızdır. Eksik veya değişmiş karakterler kurtarılamaz.

**Okurken veya indirirken uygulama kilitlendi.** Arka planda beş dakika Vault oturumunu bitirir, etkin indirmeleri iptal eder, aktarım satırlarını temizler ve çözülmüş Vault önbelleğini siler. Kilidi açıp dosyayı yeniden açın. Şifreli bulut kopyası sağlam kalır.

## İlgili rehberler

- [Vault’u ayarlayın](/files/vault-setup)
- [Vault üyelerini yönetin](/files/vault-member-access)
