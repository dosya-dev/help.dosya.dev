---
{
  "articleId": "hc-desktop-sync-reconnect",
  "locale": "tr",
  "revision": 3,
  "title": "Uyku veya ağ değişikliğinden sonra senkronizasyonu yeniden bağlayın",
  "summary": "Wi-Fi, uyku, vekil sunucu veya oturum kesintisi sonrası senkronizasyonu kurtarın. Otomatik deneme sürelerini anlayın. Sürdürülen dosyaları iki uçta doğrulayın.",
  "category": "desktop",
  "articleSlug": "desktop-sync-reconnect",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "Yeniden bağlantı durumu `apps/desktop/src/main/sync/network-errors.ts`, `remote-client.ts`, `index.ts`, `remote-poller.ts` ve Senkronizasyon Genel bakış kontrolleri üzerinden 2026-10-14 tarihinde incelendi. Üretimde kurtarma yapılmadı.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-modes"
  ],
  "keywords": [
    "masaüstü senkronizasyonu yeniden bağlama",
    "gelişmiş masaüstü senkronizasyonu",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "894c2dfbab5522d377e3c6bf959ad40f3e3c53995f28204ad5620076e070f380"
}
---
dosya.dev hizmete ulaşamazsa etkilenen eşleştirmeyi **Çevrimdışı** durumunda bekletir. Bağlantı gelince sürdürür. Tam mesaj: **Şu anda dosya.dev'e bağlanılamıyor. Bağlantı yeniden kurulduğunda senkronizasyon otomatik olarak sürdürülür.** Ağı düzeltirken uygulamayı çalışır tutun.

<figure class="help-screenshot">
  <a class="workflow-map-link" href="/screenshots/desktop-sync-reconnect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-reconnect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-reconnect-workflow-map-2026-10-14-dark.webp">
    <picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-reconnect-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-reconnect-workflow-map-2026-10-14.webp" alt="Yeniden bağlantı akışı: bağlantıyı düzeltme, otomatik denetimi bekleme ve sürdürülen senkronizasyon etkinliğini kontrol etme." width="1200" height="675" loading="lazy" decoding="async" /></picture>
  </a>
  <figcaption>Önce bağlantı sorununu giderin. Başka döngüyü zorlamadan önce bekletilen çiftin denetlenmesine ve senkronizasyonun sürdürülmesine izin verin. <a class="workflow-map-full" href="/screenshots/desktop-sync-reconnect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-reconnect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-reconnect-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Başlamadan önce

- Etkilenen yerel klasörün veya harici sürücünün hâlâ bağlı olduğunu doğrulayın. Ağ bağlantısının yeniden kurulması, bulunamayan yerel yolu geri getirmez.
- Yeniden başlatmadan önce satırdaki durumu ve hata ipucunun tamamını not edin. **Çevrimdışı**, **Bekliyor**, **İzin gerekiyor**, **İşlem gerekiyor** ve **Hata** durumları farklı müdahaleler gerektirir.
- Kurtarma sırasında kısmi yerel dosyaları ve dosya.dev'in geçici verilerini yerinde tutun. Bunları kaldırırsanız indirmeye kaldığı yerden devam etmek için gereken durum bilgileri kaybolabilir.
- Bağlantı yeniden kurulduktan sonra çalışma alanı ve dosya izinleri geçerliliğini korur. Wi-Fi bağlantısının düzelmesi, kimliği doğrulanmış üyenin yetersiz erişim izinlerini değiştirmez.

## Adımlar

1. **Senkronizasyon → Genel bakış** bölümünü açın. Bulut klasörünü ve yerel yolu kontrol ederek ilgili çifti bulun. Durum yüklenemiyorsa **Senkronizasyon durumu okunamadı.** ve **Uygulama senkronizasyon motoruna erişemedi. dosya.dev'i yeniden başlatmayı deneyin.** mesajları görünür. Yeniden başlatmadan önce **Yeniden dene** seçeneğini seçin.
2. Wi-Fi, Ethernet, VPN veya vekil sunucu erişimini düzeltin. Normal dosya.dev çalışma alanı görünümünü kullanarak hizmete ulaşılabildiğini kontrol edin. Yeni eşleştirme oluşturmayın.
3. Masaüstü sürecini açık tutun. Yeniden denenebilir ağ hatalarında yaklaşık **1, 3 ve 8 saniye** beklenir. Çevrimdışı durumunda bekletilen çift, motorun **30 saniyelik** kurtarma döngüsünde denetlenir.
4. Tarayıcının `online` olayı veya bilgisayarın uyanması, hemen bir kurtarma denetimi yapılmasını ister ve önbellekteki vekil sunucu kararını temizler. Aksi halde, vekil sunucu yolu değiştiğinde yeniden hesaplanmadan önce **60 saniyeye** kadar önbellekte kalabilir.
5. Etkinlik bölümünde **Connection restored - resuming sync** kaydını izleyin. Moda göre izleyici ve yoklayıcı yeniden başlar, yeni bir tarama yapılabilir. Takılan etkin döngüde 30 saniyeden uzun süre ilerleme olmazsa **Still working:** kaydının oluşturulma koşulu sağlanır. Kontrol, sonraki 30 saniyelik kurtarma adımında yapılır. Kayıt normalde son ilerlemeden yaklaşık 30–60 saniye sonra görünür.
6. Bağlantı sağlıklıyken yeni bir senkronizasyon turu başlatmak isterseniz satırdaki **Şimdi senkronize et** seçeneğini seçin. Ayarlanmış çiftin çalışma örneği kaybolmuşsa bu kontrol onu yeniden başlatmayı da dener.
7. Etkilenen dosyayı hedefte doğrulayın. Kaldığı yerden devam edebilen indirme işlemi, `.dosya-sync-tmp` dosyasını ve doğrulayıcıları kullanır. Çok parçalı yüklemeler eksik parçalardan devam edebilir. Son dosya adı, yalnızca indirme tamamlanıp dosya son konumuna taşındığında görünmelidir.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="Kesinti sonrası kurtarmayı doğrulamak için son klasör işlemlerini gösteren dosya.dev masaüstü Senkronizasyon Etkinlik görünümü." width="1100" height="800" loading="lazy" decoding="async" /></a>
  <figcaption>Bağlantı kurtarma ve sonraki aktarım kayıtlarını etkilenen klasörle eşleştirin. Ardından hedef kopyasını inceleyin. <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Beklenen sonuç

Başarılı sunucu denetimi sonrası Çevrimdışı uyarısı temizlenir. Çift çalışmaya döner. Bekleyen uygun değişiklikler moduna göre sürer. Kesintiden önce tamamlanan dosyalar tamamlanmış kalır. Sürdürmek için eşleştirmeyi yeniden kurmak gerekmemelidir.

Uyku ve uyanma geçici duraklatma kullanır. Uyku sonrasındaki uyanma, senkronizasyonu sürdürür; bu süreç elle yapılan genel duraklatma olarak kaydedilmez. Bilerek seçilen **Senkronizasyonu duraklat** veya **Tümünü duraklat** farklıdır. Sizin sürdürmeniz gerekir. Süreli duraklatmalar uygulama yeniden başlatılsa da 30 dakikalık, 1, 4 veya 8 saatlik sona erme zamanını korur.

## Sorun giderme

**Mesaj: Oturum süresi doldu. Yeniden oturum açın.** Yeniden oturum açın. Yenilenen oturum hemen kurtarma denetimi tetikler. Arka plan döngüsü de süresi dolmuş çiftleri her 30 saniyede denetler. Yalnızca ağı yeniden bağlamak kimlik doğrulamayı yenilemez.

**Satırda Bekliyor yazıyor.** Gösterilen istek sıklığı sınırı süresini bekleyin. Motor, sunucunun yeniden deneme aralığına bir saniye ekleyerek kurtarmayı planlar. Şimdi senkronize et kontrolüne tekrar tekrar basmak süreyi kısaltmaz.

**macOS yeniden izin istiyor.** **Klasörü yeniden seç** seçeneğini seçip aynı yerel klasörü belirleyin. Bu, ağ hatası değil yalıtılmış uygulama klasör yer imi sorunudur.

**Çevrimdışı olmadan bağlantı değişti.** VPN veya kurumsal vekil sunucu değişimi uygulamanın çevrimiçi olayını üretmeyebilir. 60 saniyelik vekil önbelleğini bekleyin. Yol güncellenmezse dosya.dev uygulamasını yeniden başlatın.

**Kurtarma sonrası hatalar sürüyor.** **N dosya senkronize edilmedi** listesini genişletin. Her nedeni düzeltip listenin **Yeniden dene** kontrolünü seçin. Bağlantı aktarımı sürdürürken kilit, depolama sınırı veya dosya sistemi izni dosyayı engelleyebilir.

## İlgili kılavuzlar

- [Masaüstü senkronizasyonunu tanılayın](/desktop/sync-issues)
- [Senkronizasyon modu seçin](/desktop/sync-modes)
