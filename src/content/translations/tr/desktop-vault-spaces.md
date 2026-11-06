---
{
  "articleId": "hc-desktop-vault-spaces",
  "locale": "tr",
  "revision": 1,
  "title": "Masaüstünde Vault alanlarına göz atın",
  "summary": "Etkin çalışma alanına bağlı Vault alanlarını bulun. Kendi ve paylaşılan alanları ayırın. Şifreli klasör ağaçlarını masaüstünde güvenle açın.",
  "category": "desktop",
  "articleSlug": "desktop-vault-spaces",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/desktop/src/renderer/components/vault/VaultBrowser.tsx, VaultSpaces.tsx, apps/desktop/src/renderer/lib/vault/store.ts ve apps/api/src/pages/api/e2ee/my-workspaces.ts üzerinden yerelde doğrulandı. Üretim davranışı test edilmedi, üretimde işlem yapılmadı.",
  "related": [
    "hc-vault-overview",
    "hc-vault-recovery"
  ],
  "keywords": [
    "masaüstü Vault alanları",
    "masaüstü uygulamasında Vault",
    "dosya.dev yardım",
    "masaüstü bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "2a6645559ece7b0e766423781270d870b5b061258177f9f8ca0fe42ad7c6be53"
}
---
Vault alanları masaüstü uygulamasındaki uçtan uca şifreli kapsayıcılardır. Liste oturum açtığınız hesaba göre belirlenir. **Alanlarım** etkin depolama çalışma alanı için oluşturduğunuz alanları gösterir. **Benimle paylaşılanlar**, başka dosya.dev hesabının size erişim verdiği şifreli alanları gösterir.

<figure class="help-screenshot"><a href="/screenshots/desktop-vault-spaces-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-vault-spaces-help-workflow-2026-10-14.webp" alt="Masaüstü Vault akışı: Alanlarım, Benimle paylaşılanlar, seçili alan ve şifreli klasörün gezinti yolu." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Şifreli klasör gezinti yolunu izlemeden önce doğru Vault alanını seçin. <a href="/screenshots/desktop-vault-spaces-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

- dosya.dev masaüstü uygulamasında oturum açın. Kendi alanlarını görmek istediğiniz depolama çalışma alanını seçin. Vault ayrı plan anahtarı olmadan oturum açmış hesaplara sunulur.
- Vault parolanızla veya kurtarma anahtarınızla **Vault** kilidini açın. Kilitliyken alan tarayıcısı gizlenir.
- İlk yenilemenin bitmesini bekleyin. İstemci arka planda gerçek adının şifresini çözerken yeni paylaşılan öğede önce **Paylaşılan alan** yazabilir.

## Adımlar

1. Masaüstü kenar çubuğunda **Vault** bölümünü seçin. Kilidi açık başlıkta **Uçtan uca şifrelenmiş** ve **Kilitle** düğmesi olmalıdır.
2. **Alanlarım** bölümünde etkin depolama çalışma alanına bağlı alanı seçin. Kayıtlı çalışma alanı ilişkisi olmayan eski alanlar da burada görünür.
3. Başka üyenin erişim verdiği alan için **Benimle paylaşılanlar** bölümünü kullanın. İzin hesabınıza ait olduğundan etkin depolama çalışma alanını değiştirince bu alanlar görünür kalır.
4. **Şifrelenmiş klasör** etiketli klasör kartını açın. Alan köküne veya önceki klasöre dönmek için tarayıcı üstündeki gezinti yolunu kullanın.
5. Yüklemeden, indirmeden veya **Üyeler** bölümünü açmadan önce dosya ve klasör adlarının amaçlanan alanla eşleştiğini doğrulayın.

<figure class="help-screenshot"><a href="/screenshots/vault-overview-2026-10-13.webp"><img src="/screenshots/vault-overview-2026-10-13.webp" alt="İstemci tarafı şifreleme ve hizmette şifreli depolamayı gösteren dosya.dev Vault genel bakışı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Vault dosya içeriklerini dosya.dev depolamadan önce cihazda şifreler. <a href="/screenshots/vault-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Alan seçiminin davranışı

Alan açılırken imzalı üyelik geçmişi doğrulanır, dizinin şifresi yerelde çözülür ve kök klasör yüklenir. Sunucu yalnızca oturum açan hesabın güncel üyesi olduğu alan kimliklerini döndürür. Bu cihazda oluşturulan alan, yerelde güvenilen kurucu kaydı olarak tutulur. Keşfedilen veya paylaşılan alan ilk kullanımda güven kontrolleriyle açılır.

Görünüm alanı en fazla 1.000 piksel genişlikteyse alan menüsü otomatik daralır. Daha genişken **Daralt** veya **Genişlet** seçeneğini kullanın. Bu tercih yalnızca bu bilgisayarda kaydedilir.

## Alan eksikse veya açılmıyorsa

- **Paylaşılan alanlar denetlenemedi.** Masaüstü oturumunun çevrimiçi olduğunu doğrulayın. Hesap üyelik listesini yeniden istemek için Vault kilidini kapatıp açın.
- **Alan açılamadı.** Alanı yeniden oluşturmayın. Bağlantı ve üyeliği kontrol edip yeniden deneyin. Başka alan oluşturmak farklı şifreli kapsayıcı üretir.
- Çıkarılan üye, geçersiz kılma sonrasında alanı keşif sırasında artık göremez. Gerekli çalışma alanı iznine sahip üyeden yeniden erişim vermesini isteyin.
- Hesap değiştirirken istemci sonraki hesabı yüklemeden önce önceki hesabın alan adlarını, etkin alanını, üyelerini ve tek seferlik kurtarma anahtarını bellekten temizler.

## Beklenen sonuç

Seçilen alan şifreli kökünde açılır. Gerçek adı geçici yer tutucunun yerini alır. Tarayıcı yalnızca o alan için şifresi çözülen kayıtları listeler. Yalnızca göz atmak yükleme, silme, yeniden adlandırma veya üyelik değişikliği yapmaz.

## İlgili kılavuzlar

- [Vault işleyişini anlayın](/files/vault-overview)
- [Vault kurtarma](/files/vault-recovery)
