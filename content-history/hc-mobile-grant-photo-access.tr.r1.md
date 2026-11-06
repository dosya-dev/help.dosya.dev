---
{
  "articleId": "hc-mobile-grant-photo-access",
  "locale": "tr",
  "revision": 1,
  "title": "Mobil yedekleme için fotoğraf erişimi verin",
  "summary": "Mobil yedekleme için tam veya seçili fotoğraf arşivi erişimi verin. Her izin kapsamının açtıklarını öğrenin. Sistem ayarı değişince dosya.dev’i yenileyin.",
  "category": "account",
  "articleSlug": "mobile-grant-photo-access",
  "status": "published",
  "lastReviewed": "2026-10-23",
  "verification": "2026-10-14 tarihinde apps/mobile/src/onboarding/steps/PhotoAccessStep.tsx, apps/mobile/src/onboarding/permissions.ts, apps/mobile/src/backup/scanner.ts, apps/mobile/app/(tabs)/backup.tsx ve izin/tarama testleri üzerinden yerel olarak incelendi. Cihaz arşivi veya üretim yedeklemesi açılmadı.",
  "related": [
    "hc-mobile-install",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "mobil fotoğraf erişimi ver",
    "mobil kurulum ve izin ayrıntıları",
    "dosya.dev yardımı",
    "güvenli bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "ae7f17991cc3ee188a5012408387f7518f30c1bd0a03bb3094e5849c484e13fd"
}
---
Fotoğraf izni, yedekleme için bulunabilen yerel fotoğraf/videoları belirler. İzin tek başına yüklemez. Cihazdan neyin çıkacağını yine yedekleme çalışması ve hedef ayarları belirler.

<figure class="help-screenshot"><a href="/screenshots/mobile-grant-photo-access-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-grant-photo-access-help-workflow-2026-10-14.webp" alt="Tam erişim, sınırlı seçim, ret ve yenilenen Yedek ekranını ayıran fotoğraf arşivi izin akışı." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>İzin, taranabilecek yerel medyayı belirler. Tek başına yükleme başlatmaz. <a href="/screenshots/mobile-grant-photo-access-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. İlk kurulumda **Fotoğraf yedeklemeyi aç** ekranını okuyup **Devam et** seçeneğini seçin. Gerçek iOS/Android izin penceresi açılır. Açıklama ekranının görünmesi tek başına izin istemez.
2. Tüm uygun medya ele alınmalıysa tam erişim seçin. Yalnızca elle seçilenler görünmeliyse seçili/sınırlı erişim seçin.
3. Kurulumu bitirin veya sonra **Yedek** sekmesini açın. İzin reddinde **Fotoğraf izni** ve tam çözünürlüklü asıllar için izin gerektiği açıklanır.
4. Yedek ekranında **Sınırlı fotoğraf erişimi** varsa cihaz Ayarlarını açmak için seçin. İzinli seçimi genişletin veya değiştirin.
5. **Yedek** sekmesine dönün. Ekran odaklanınca verilen/sınırlı erişimi yeniden denetler. Güncel fotoğraf/video, klasör ve tarih filtreleriyle arşiv sayısını yeniden hesaplar.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="iOS/Android fotoğraf arşivi yedekleme izinleri için dosya.dev mobil kullanılabilirlik referansı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Desteklenen iki mobil platform da tam veya seçili medya erişimi sunabilir. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Güncel iOS kısmi kapsamı **Limited**, Android 14 **Select photos** olarak sunar. Arşiv modülü ikisini sınırlı erişim olarak normalleştirir. Tarama, en yeniden başlayarak **100 öğelik** gruplar ister. Baytları almadan kimlik/üstveri okur. Erişilemeyen iCloud/sınırlı öğe okunamaz olarak atlanır; sonraki çalışma yeniden deneyebilir.

Erişimi değiştirmek buluttan dosya silmez. İzni kaldırmak yeni taramaları durdurur, kapsam toplamını erişilemez kılabilir. Önceden yüklenen asıllar, siz orada silmedikçe hedef çalışma alanında kalır.

## Beklenen sonuç

Yedek ekranında artık **Fotoğraf izni** görünmez. Tam erişim izinli tüm arşivi sayabilir. Sınırlı erişim kullanılabilir kalır ama **Yalnızca seçili fotoğraflar yedekleniyor. Tam erişim izni vermek için Ayarlar’a dokunun.** mesajını gösterir.

## Sorun giderme

**Sistem kutusu yeniden gelmiyor.** iOS/Android istemi yalnızca bir kez gösterebilir. Cihazda dosya.dev uygulama ayarlarını açıp Fotoğraflar/Fotoğraflar ve videolar iznini değiştirin.

**Bazı izinli medya hâlâ hata veriyor.** iCloud aslı indirilemiyor, yerel URI okunamıyor veya dosya sıfır bayt olabilir. Android **1,5 saniye** bekleyip sıfır boyutlu öğeyi bir kez daha denetler. Çözülemeyenler sonraki çalışmaya kalır.

**İzin verildi ama seçim yok.** **Yedeklenecekleri seçin** ekranını inceleyin. Dâhil etme modunda klasörsüz filtre geçerli boş seçimdir. Taramanın medya bulması için en az bir klasör gerekir.

## İlgili rehberler

- [Fotoğraf yedeklemeyi destekleyen derlemeyi yükleme](/account/mobile-install)
- [Tüm mobil izinleri karşılaştırma](/account/mobile-permissions)
