---
{
  "articleId": "hc-desktop-vault-upload",
  "locale": "tr",
  "revision": 1,
  "title": "Masaüstünde şifreli Vault dosyası yükleyin",
  "summary": "Kilidi açık Vault alanına dosya yükleyin. Yerel şifreleme ve depolama sınırlarını anlayın. Klasör veya kota hatalarından sorunsuz kurtarın.",
  "category": "desktop",
  "articleSlug": "desktop-vault-upload",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/desktop/src/renderer/components/vault/VaultBrowser.tsx, apps/desktop/src/renderer/lib/vault/store.ts, packages/e2ee-core/src/chunker.ts ve apps/api/src/pages/api/e2ee/chunk-upload-url.ts üzerinden yerelde doğrulandı. Üretim davranışı test edilmedi, üretimde işlem yapılmadı.",
  "related": [
    "hc-vault-overview",
    "hc-vault-recovery"
  ],
  "keywords": [
    "masaüstü Vault yükleme",
    "masaüstü uygulamasında Vault",
    "dosya.dev yardım",
    "masaüstü bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "7d0ddfbc90654f7ef7cf55f748aad175b35deb8efea9fc8400a4131c131f42a3"
}
---
Vault seçilen her dosyayı bilgisayarda şifreler, sonra şifrelenmiş veri yüklenir. Güncel masaüstü yükleyicisi dosyanın tamamını belleğe okur. İçeriğe göre bölünen parçaların hedef minimumu 256 KiB, ortalaması yaklaşık 1 MiB ve kesin düz metin üst sınırı 4 MiB olur. Son parça 256 KiB altında olabilir.

<figure class="help-screenshot"><a href="/screenshots/desktop-vault-upload-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-vault-upload-help-workflow-2026-10-14.webp" alt="Kilidi açık alan seçiminden Yüklendi onayına kadar masaüstü Vault yükleme akışı." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Amaçlanan alan içinde dosyaları seçin. Adı belirten yükleme onayını bekleyin. <a href="/screenshots/desktop-vault-upload-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

- **Vault** kilidini açın. Alanı açıp gezinti yolunda gösterilen hedef klasöre gidin.
- Alana bağlı depolama çalışma alanındaki boş alanı kontrol edin. Vault baytları sahibin etkin planına ve tam GB cinsinden çalışma alanı depolama üst sınırına sayılır. Kota reddi çöp kutusunu boşaltmaya veya kapasite artırmaya yönlendirir.
- Cihazın boş belleğine sığan dosyalar seçin. Masaüstü arayüzü şifrelemeden önce her dosyayı bellekte tuttuğundan bulut kotası yeterliyken bile çok büyük dosyalar yerelde başarısız olabilir.
- Şifreli alanın hâlâ üyesi olmalısınız. Yükleme ayrı Vault planıyla sınırlanmaz. Ancak hedef çalışma alanı mevcut ve kotası yeterli olmalıdır.

## Adımlar

1. **Vault** içinde doğru alanı seçip hedef klasörü açın.
2. **Yükle** seçeneğini seçin. Bir veya daha fazla dosya seçip işletim sistemi seçicisini onaylayın. Dosyalar sırayla işlenirken ızgara meşgul görünür.
3. Ya da tekil dosyaları kesikli çizgili Vault alanına bırakın. Bırakılan seçim dizin içeriyorsa **Vault'ta klasörler henüz desteklenmiyor.** görünür. Yalnızca üst düzey tekil dosyalar yüklenir. İç içe klasör içerikleri içe aktarılmaz.
4. Dosya adını veya sayısını belirten **Yüklendi** bildirimi gelene kadar uygulamayı açık tutun.
5. Her yeni şifreli dosya kartının aynı klasörde göründüğünü doğrulayın. Karttaki uzantı etiketi addan türetilir. Şifresi çözülmüş önizleme değildir.

<figure class="help-screenshot"><a href="/screenshots/vault-overview-2026-10-13.webp"><img src="/screenshots/vault-overview-2026-10-13.webp" alt="Düz metin cihazda kalırken şifreli veri parçalarının buluta girmesini gösteren Vault şifreleme genel bakışı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Yükleme yolu özgün dosya içerikleri yerine şifreli veri parçalarını ve şifreli üstverileri gönderir. <a href="/screenshots/vault-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Depolama, şifreleme ve kurtarma

Her şifreli veri parçası en fazla 4.194.304 düz metin baytı içerir. Kimlik doğrulamalı şifreleme, aktarımda parçaya 16 bayt ekler. Şifreli dosya içerik listesi parça sırasını ve bütünlük kökünü kaydeder. Ayrı imzalanmış kök içerik listesi klasör dizininin Merkle kökünü bağlar. Parça sınırı 4 MiB dosya boyutu sınırı değildir.

Eski alanın geçerli depolama çalışma alanı ilişkisi yoksa ilk yükleme HTTP 412 alabilir. Masaüstü uygulaması alanı etkin depolama çalışma alanına bağlar ve bir kez yeniden dener. Baytların hangi çalışma alanına sayılacağını bu ilişki belirler. Yüklemeden önce etkin çalışma alanını doğrulayın.

## Sorun giderme

- **Dosya yüklenemedi.** ardından kota mesajı: o çalışma alanının çöp kutusunu boşaltın, yöneticiden depolama üst sınırını artırmasını isteyin veya hesap genelinde yeterli alan sunan plana geçin.
- **This Space is not attached to a storage workspace yet - attach it to one of your workspaces before adding files** geçerli çalışma alanına kullanım yazılamadığını belirtir. Geçerli etkin çalışma alanını seçip yeniden deneyin.
- **Dosya yüklenemedi.** Bellek/bağlantı sorununu belirli dosyadan ayırmak için küçük bir dosyayı yeniden deneyin. Çoklu seçimde önceki başarılı dosyalar yüklenmiş kalır. İşlem tümüyle başarılı veya başarısız olan toplu işlem değildir.
- Klasör bırakmanın ağacını koruduğunu varsaymayın. Önce desteklenen istemciyle gereken yapıyı oluşturun veya dosyalarını mevcut Vault klasörüne yükleyin.

## Beklenen sonuç

dosya.dev **Yüklendi** bildirimini gösterir. Seçili klasörü yenileyip başarıyla kaydedilen her öğeyi gösterir. İçerikler yerelde şifrelenmiştir. Depolamaya şifreli veri parçaları, şifreli dosya içerik listesi ve şifreli klasör dizini gider. Ayrı imzalanmış kök içerik listesi klasör dizininin Merkle kökünü bağlar. Sonraki dosyanın başarısızlığı tamamlanmışları geri almaz.

## İlgili kılavuzlar

- [Vault işleyişini anlayın](/files/vault-overview)
- [Vault kurtarma](/files/vault-recovery)
