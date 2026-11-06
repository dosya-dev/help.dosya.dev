---
{
  "articleId": "hc-mobile-backup-network",
  "locale": "tr",
  "revision": 1,
  "title": "Wi-Fi veya mobil veriyle yedeklemeyi seçin",
  "summary": "Mobil veri, Wi-Fi, şarj ve düşük pil davranışını yönetin. Sonraki otomatik yedeklemelerin ilkesini değiştirmeden tek çalışmalık istisna kullanın.",
  "category": "files",
  "articleSlug": "mobile-backup-network",
  "status": "published",
  "lastReviewed": "2026-10-23",
  "verification": "apps/mobile/app/backup-settings.tsx, app/(tabs)/backup.tsx, src/backup/policy.ts, background.ts, orchestrator.ts, upload/pacing.ts ve ilgili testlerle yerel olarak doğrulandı. Üretime başvurulmadı; yayımlama bekliyor. 2026-10-23 dar etiket kontrolü: apps/mobile/src/backup/ui/CoverageRing.tsx, elle başlatmada common.action.startBackup (Start backup) kullanır. Davranış değişmedi.",
  "related": [
    "hc-mobile-backup-setup",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "mobil yedekleme ağ",
    "Wi-Fi fotoğraf yedekleme",
    "mobil veri yedekleme",
    "bulut depolama",
    "dosya yedekleme"
  ],
  "sourceRevision": 7,
  "sourceHash": "d34974b68d3e9fa0237616ab2b9afb76646ac08578b89246374440882eb69194"
}
---
Mobil yedekleme ilkesi, otomatik çalışmanın başlayıp başlayamayacağını ve etkin aktarımın ne zaman bekleyeceğini belirler. Elle çalışma, sonraki otomasyonu zayıflatmadan geçici mobil veri veya şarj istisnası kullanabilir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-network-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-network-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-network-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-network-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-network-workflow-map-2026-10-14.webp" alt="Otomatik Wi-Fi beklemesini elle mobil veri onayıyla karşılaştıran ağ ilkesi akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Kalıcı ilkeyi Yedekleme ayarlarında seçin. Elle başlattığınız çalışma için bu ilkeye bir kerelik istisna tanıyıp tanımayacağınıza ayrıca karar verin. <a class="workflow-map-full" href="/screenshots/mobile-backup-network-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-network-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-network-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. **Ayarlar → Yedekleme** bölümünü açıp **Yedekleme zamanı** ayarını bulun.
2. Mobil veride otomatik başlamayı önlemek için **Yalnızca Wi-Fi** ayarını açık tutun. Sürekli mobil veri kullanımı uygunsa kapatın. Değişiklik hemen kaydedilir.
3. Otomatik işler dış güç beklemeliyse **Yalnızca şarj olurken** ayarını açın. Kapalıyken bile şarja bağlı olmayan cihazın pili %20’nin altındaysa yeni çalışma başlamaz.
4. Yedek sekmesindeki uyarıyı inceleyin. **Wi-Fi bekleniyor** otomatik yedeklemenin mobil veride durduğunu, **Çevrimdışısınız** bağlantı dönünce süreceğini belirtir.
5. **Yalnızca Wi-Fi** açıkken bir kerelik mobil veri çalışması için **Yedekle** düğmesine basın. **Bu kez mobil veriyle yedeklensin mi?** sorusunu inceleyip **Mobil veri kullan** seçeneğini seçin. İletişim kutusu yalnızca bu çalışmanın istisna olduğunu açıklar.
6. Elle **Yedekle**, o çalışmada **Yalnızca şarj olurken** koşulunu da atlar. Çalışmanın durdurulması veya kuyruğun bitmesi geçici istisnayı kaldırır. Sonraki otomatik işler yine kayıtlı ayarları kullanır.

Uygun koşuldaki çalışma sırasında bağlantı kaybolur, Wi-Fi kesilir veya şarj cihazı çıkarılırsa yüklemeler **offline**, **waiting for Wi-Fi** veya **waiting for charger** ile bekler. Tarayıcı en fazla 5 dakika bekler. Koşul düzelmezse çalışma sorunsuz biçimde sona erer. Tamamlanmamış kayıt satırları beklemede kalır; sonraki çalışmada sürdürülebilir.

%20 pil kuralı yalnızca cihaz şarja bağlı değilken, çalışma başlamadan önce denetlenir. Pil %19’a düşünce süren aktarımı kesmez. İşletim sistemi yine de kendi pil ve zamanlama kurallarıyla arka plan işini geciktirebilir veya durdurabilir.

Uygulama etkinken Android yedeklemede veri senkronizasyonu ön plan hizmeti kullanır. iPhone, **Kilitliyken yükleme** açıksa desteklenen yüklemeleri yerel arka plan aktarımına verebilir. Expo Go bu yerel iOS aktarımını sunmaz.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Ağa duyarlı yedekleme denetimli yerel uygulamayı edinmek için dosya.dev mobil platform kartları." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Yayımlanan yerel uygulama, bu denetimlerin kullandığı ağ, pil ve arka plan API’lerini sunar. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Otomatik çalışma yalnızca izin verilen ağ ve güç koşullarında başlar. Elle başlatılan çalışma, onaylanan istisna sayesinde mobil veride veya şarja bağlı olmadan sürer. **Yalnızca Wi-Fi** ve **Yalnızca şarj olurken** sonraki otomatik çalışma için kayıtlı değerlerini korur.

**Yedekle**, **Önce fotoğraf erişimine izin verin. Bu ekranın üst kısmındaki listeye bakın.** mesajını gösterirse ağ ilkesini denemeden arşiv iznini düzeltin. **Yedekleme tamamlanamadı: <message>** mesajı istek düzeyinde bir sorunu belirtir. Depolama, üyelik veya yükleme izni hatası da düzeltilip yeniden denenene kadar otomatik yedeklemeyi duraklatabilir.

## İlgili rehberler

- [Önce Wi-Fi ile telefon yedeklemesine başlama](/files/mobile-photo-backup)
- [Tüm yedekleme denetimlerini inceleme](/files/mobile-backup-settings)
