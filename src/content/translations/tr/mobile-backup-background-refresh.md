---
{
  "articleId": "hc-mobile-backup-background-refresh",
  "locale": "tr",
  "revision": 1,
  "title": "Mobil arka plan yedeklemesini yeniden çalıştırın",
  "summary": "Dosya.dev arka planda ilerlemiyorsa yedekleme ayarlarını, ağ kurallarını, güç koşullarını ve iPhone kilitli ekran yüklemelerini denetleyerek otomatik bulut yedeklemesini düzeltin.",
  "category": "files",
  "articleSlug": "mobile-backup-background-refresh",
  "status": "published",
  "lastReviewed": "2026-10-23",
  "verification": "Otomatik yedekleme ilkesi, arka plan görevi kaydı, iOS kilitli ekran aktarımı, Yedek durum mesajları ve uyarı davranışı için güncel yerel ürün kaynağıyla 2026-10-14 tarihinde doğrulandı.",
  "related": [
    "hc-mobile-backup-retry-failed",
    "hc-mobile-background"
  ],
  "keywords": [
    "mobil yedekleme arka plan yenileme",
    "otomatik bulut yedekleme",
    "arka planda fotoğraf yükleme",
    "iPhone kilitliyken yedekleme",
    "Android arka plan yedekleme"
  ],
  "sourceRevision": 2,
  "sourceHash": "d7a8aebd4f48d5eb71e9fa4a187e359686b0bed3ec6f1a92f81e7c1c7f1b6ff0"
}
---
Otomatik mobil yedekleme; dosya.dev’de oturum açıkken, **Otomatik yedekleme** açıkken ve cihaz seçtiğiniz ağ/güç kurallarına uyduğunda çalışır. Arka plan süresini işletim sistemi verir. Bu yüzden ilerleme, her fotoğraftan hemen sonra değil, gruplar halinde gelebilir.

<figure class="help-screenshot"><a href="/screenshots/mobile-background-backup-map-2026-10-14.webp"><img src="/screenshots/mobile-background-backup-map-2026-10-14.webp" alt="Otomatik yedekleme, ağ, güç ve iPhone kilitli ekran ayarlarının arayüz haritası." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Arayüz haritası: otomatik yedekleme seçili ağ ve güç kurallarına bağlıdır. iPhone’da ayrıca Kilitliyken yükleme bulunur. <a href="/screenshots/mobile-background-backup-map-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

1. Dosya.dev’i açıp **Yedek** sekmesini seçin.
2. İlerleme halkasındaki durumu ve **N öğe ilginizi gerektiriyor** altındaki öğeleri okuyun.
3. **Wi-Fi bekleniyor** varsa Wi-Fi’a bağlanın veya **Ayarlar → Yedekleme ayarları** bölümünü açıp **Yalnızca Wi-Fi** ayarını kapatın.
4. Durum şarj cihazı bekliyorsa güç bağlayın veya **Yalnızca şarj olurken** ayarını kapatın.
5. **Otomatik yedekleme duraklatıldı** görünürse satıra veya yedekleme düğmesine dokunun. Elle çalışma, kayıtlı duraklamayı temizleyip kuyruğu yeniden dener.
6. **Yedeklenenler** en az bir cihaz klasörüyle istediğiniz fotoğraf/video türlerini içermelidir.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Otomatik fotoğraf yedeklemeyi ve mobil kullanılabilirliği anlatan dosya.dev mobil sayfası." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Dosya.dev mobil yedekleme kurulumdan sonra sürmek üzere tasarlanmıştır. Duraklama ve ilerleme için esas bilgi Yedek sayfasıdır. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar: arka plan yedeklemesini düzeltin

**Ayarlar → Yedekleme ayarları** bölümünü açıp şunları doğrulayın:

- **Otomatik yedekleme** açık.
- **Yalnızca Wi-Fi** kullandığınız ağa uygun.
- **Yalnızca şarj olurken** telefonun güç durumuna uygun.
- iPhone kilitliyken hazırlanmış yüklemeleri yerel arka plan aktarım hizmetinin sürdürmesi için **Kilitliyken yükleme** açık.

iPhone’da dosya.dev’i açık uygulamalar arasında tutun. Büyük ilk yedeklemede telefonu şarja takın. Yerel arka plan işleri etkinken Yedek sayfasında **Arka planda yükleniyor.** yazar. Uygulamayı zorla kapatmak normal arka plan çalışma fırsatlarını almasını engelleyebilir.

Her iki platformda da arka plan etkinliği kısıtlıysa dosya.dev’in işletim sistemi ayarlarını denetleyin. Arka plan etkinliğine ve veriye izin verin. Dosya.dev’i açıkça askıya alan pil kısıtlamalarını kaldırın. Denetim adları üreticiye ve işletim sistemi sürümüne göre değişir.

## Kontrollü deneme yapın

1. Dahil edilen klasöre yeni, hassas olmayan bir fotoğraf ekleyin.
2. Dosya.dev’i açıp **Yedek** sekmesine dönün ve yedekleme düğmesine bir kez dokunun.
3. Öğenin taramaya veya yüklemeye girmesini bekleyin. Sonra uygulamayı zorla kapatmadan ayrılın.
4. Uygulamayı yeniden açıp kapsam sayısını ve son etkinliği denetleyin.

Yeni öğe yüklendi olarak işaretlenip etkin dosya.dev çalışma alanında erişilebilir kalırsa deneme başarılıdır. Yalnızca uygulama görünürken çalışıyorsa işletim sistemi arka plan izinlerini ve iPhone **Kilitliyken yükleme** anahtarını yeniden denetleyin.

## Sorun giderme

Düşük pil otomatik çalışmanın başlamasını önleyebilir. Ağ kaybı, çalışma alanı depolama sınırı, iptal edilmiş üyelik veya eksik yükleme izni de motoru duraklatabilir. Dosya.dev, ciddi duraklamaları Yedek sayfasında gösterir ve **Duraklatıldı** bildirimi gönderebilir. Bildirimi açıp belirtilen nedeni düzeltin, ardından elle bir kez yeniden deneyin.

## Beklenen sonuç

Uygulama ön plandan ayrıldıktan sonra yeni deneme öğesi yüklenir. Yedek sayfasında artık ilke veya ciddi hata duraklaması görünmez.

## Sınırlar ve önemli ayrıntılar

Arka planın kesin zamanlamasını işletim sistemi belirler. Dosya.dev işleri hazırlayıp kaydedebilir. Ancak her yeni fotoğraftan hemen sonra çalışmayı garanti edemez.

## İlgili rehberler

- [Başarısız yedekleme öğelerini yeniden deneme](/files/mobile-backup-retry-failed)
- [Arka plan yedekleme sorunlarını giderme](/troubleshooting/mobile-background-backup)
