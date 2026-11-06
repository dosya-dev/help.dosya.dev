---
{
  "articleId": "hc-mobile-backup-limited-photo-access",
  "locale": "tr",
  "revision": 1,
  "title": "Mobil yedeklemede sınırlı fotoğraf erişimini genişletin",
  "summary": "Sınırlı arşiv iznini değiştirerek dosya.dev’in daha çok iPhone fotoğrafını yedeklemesini sağlayın. Seçili kapsamı yeniden tarayıp yeni izin verilen tek öğeyi doğrulayın.",
  "category": "files",
  "articleSlug": "mobile-backup-limited-photo-access",
  "status": "published",
  "lastReviewed": "2026-10-23",
  "verification": "Fotoğraf izni algılama, Sınırlı fotoğraf erişimi uyarısı, cihaz ayarlarına yönlendirme, arşivi yeniden sayma ve yedekleme taraması için güncel yerel ürün kaynağıyla 2026-10-14 tarihinde doğrulandı. Görsel ve yinelenen metin, mevcut görev adımları ve ekran görüntüsü konusuyla karşılaştırıldı. Geçiş: apps/help/scripts/rewrite-task-copy.mjs. Ürün davranışı veya görseller değişmedi.",
  "related": [
    "hc-mobile-backup-retry-failed",
    "hc-mobile-background"
  ],
  "keywords": [
    "sınırlı fotoğraf erişimi yedekleme",
    "iPhone fotoğraf yedekleme izni",
    "bulut fotoğraf yedekleme",
    "dosya.dev tüm fotoğraflara izin ver",
    "mobil yedekleme eksik fotoğraflar"
  ],
  "sourceRevision": 3,
  "sourceHash": "fbe6b1e738398dcc33bd9f0c95c6bf723de71a4320ae03361c1eb4958720b925"
}
---
iPhone fotoğraf erişimi sınırlıysa dosya.dev yalnızca sistemin uygulamaya açtığı fotoğraf ve videoları tarayıp yedekleyebilir. Yedek sayfasında **Sınırlı fotoğraf erişimi** ve **Yalnızca seçili fotoğraflar yedekleniyor.** açıklaması görünür. İzni genişletmek tek başına yüklemez. Sonraki taramanın daha çok uygun medya görmesini sağlar.

<figure class="help-screenshot"><a href="/screenshots/mobile-limited-photo-access-map-2026-10-14.webp"><img src="/screenshots/mobile-limited-photo-access-map-2026-10-14.webp" alt="Mobil yedeklemede sınırlı fotoğraf erişimini genişletme: Fotoğraflar iznini açın. Kapsamı dosya.dev filtrelerinin belirlemesi için tam arşiv erişimi seçin veya sınırlı seçime yalnızca istediğiniz fotoğrafları ekleyin. Etkin çalışma alanında Dosyaları açıp bulut kopyasını doğrulayın." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Arayüz haritası: izin uyarısını açın, telefon ayarını değiştirin. Dosya.dev’e dönüp doğrulanan bir yeniden tarama yapın. <a href="/screenshots/mobile-limited-photo-access-map-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

- **Yedek** başlığındaki etkin çalışma alanını doğrulayın.
- Şu an izin verilen seçimin dışında kalan, hassas olmayan tek fotoğraf seçin.
- **Yedeklenenler** bölümünü inceleyin. İzin genişlese de cihaz klasörü, medya türü, tarih ve dosya boyutu filtreleri geçerlidir.
- Telefon çevrimiçi olsun. Deneme öğesine yetecek bulut alanı olan çalışma alanı kullanın.

## Adımlar: fotoğraf erişimini genişletin

1. Dosya.dev’i açıp **Yedek** sekmesini seçin.
2. Uyarı listesindeki **Sınırlı fotoğraf erişimi** öğesine dokunun. Uygulamanın sistem ayarları açılır.
3. Fotoğraflar iznini açın. Kapsamı dosya.dev’in seçili filtrelerinin belirlemesi için tam arşiv erişimi verin. Ya da sınırlı seçime yalnızca istediğiniz fotoğrafları ekleyin.
4. Dosya.dev’e dönüp **Yedek** sekmesini yeniden açın. Sayfa her odaklandığında fotoğraf iznini denetler.
5. Kapsam toplamını inceleyin. Yeni erişilebilir öğeler artık sayılabildiği için artabilir.
6. Yeniden taramak için yedekleme düğmesine dokunun.
7. Deneme fotoğrafının bekleyen/yüklenen durumuna girmesini izleyin. Sonra **Yedeklendi** altında görünmesini bekleyin.
8. Etkin çalışma alanında **Dosyalar** bölümünü açıp bulut kopyasını doğrulayın.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Tam çözünürlüklü otomatik fotoğraf yedeklemeyi anlatan dosya.dev mobil kullanılabilirlik sayfası." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Fotoğraf izni, mobil uygulamanın görebildiklerini belirler. Dosya.dev filtreleri görünen öğelerden hangilerinin yedek kapsamına girdiğini belirler. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Tam erişim verilince sınırlı erişim uyarısı kaybolur. Sınırlı erişim korunursa yeni seçilen öğeler görünür olur. Kapsam toplamı erişilebilir, filtrelenmiş arşivi yansıtır. Deneme fotoğrafı doğru dosya.dev çalışma alanında erişilebilir olur.

## Sınırlar ve önemli ayrıntılar

- Tam erişim **Cihaz klasörleri**, **Fotoğraflar**, **Videolar**, **Başlangıç** veya **Büyük dosyaları atla** ayarlarını geçersiz kılmaz.
- Telefon izni değişince önceki bulut kopyaları dosya.dev’de kalır.
- Fotoğraf erişimini kaldırmak yeni taramaları engeller. Çalışma alanında saklanan dosyaları silmez.
- Genişleyen izin kapsamı, sonraki taramada bekleyen sayısını çok artırabilir.

## Sorun giderme

**Ayar değişse de uyarı sürüyor.** Yedek sekmesinden ayrılıp yeniden açın. Sistemin dosya.dev iznini kaydettiğini doğrulayın. Sistem ayarları ekranından düzgün dönülmediyse uygulamayı yeniden başlatın.

**Yeni izin verilen fotoğraf hâlâ yok.** Cihaz klasörü, medya türü, tarih ve boyut filtrelerini denetleyin. Fotoğraf hem telefon izninden hem yedekleme filtrelerinden geçmelidir.

**Öğe görünüyor ama yüklenmiyor.** Wi-Fi, şarj, depolama alanı, üyelik veya yükleme izni beklemeleri için Yedek durumunu okuyun. Sonra bir kez yeniden deneyin.

## İlgili rehberler

- [Başarısız yedekleme öğelerini yeniden deneme](/files/mobile-backup-retry-failed)
- [Arka plan yedekleme sorunlarını giderme](/troubleshooting/mobile-background-backup)
