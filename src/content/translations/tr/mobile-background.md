---
{
  "articleId": "hc-mobile-background",
  "locale": "tr",
  "revision": 1,
  "title": "Duraklayan mobil arka plan yedeklemesini düzeltin",
  "summary": "İzin, ağ, güç, çalışma alanı, depolama, elle durdurma veya işletim sistemi zamanlaması kesintilerinden sonra dosya.dev fotoğraf yedeklemesini yeniden çalıştırın.",
  "category": "troubleshooting",
  "articleSlug": "mobile-background-backup",
  "status": "published",
  "lastReviewed": "2026-10-23",
  "verification": "2026-10-14 tarihinde apps/mobile/src/backup/background.ts; apps/mobile/src/backup/policy.ts; apps/mobile/src/backup/settings.ts; apps/mobile/src/backup/runState.ts; apps/mobile/src/backup/ui/engineStatus.ts; apps/mobile/src/backup/ui/CoverageRing.tsx; apps/mobile/src/backup/orchestrator.ts; apps/mobile/src/backup/ledger.ts; apps/mobile/src/onboarding/permissions.ts; apps/mobile/src/upload/uploadBlock.ts üzerinden kaynak incelemesi yapıldı. Fiziksel cihazda arka plan çalışması denenmedi. Yalnızca yerel kaynak kanıtı kullanıldı; üretime istek gönderilmedi.",
  "related": [
    "hc-mobile-permissions",
    "hc-mobile-backup-progress",
    "hc-storage-usage"
  ],
  "keywords": [
    "mobil yedekleme duraklatıldı",
    "arka planda fotoğraf yedekleme",
    "Wi-Fi bekleniyor",
    "dosya.dev yedekleme çalışmıyor"
  ],
  "sourceRevision": 6,
  "sourceHash": "b9f19b917a473df4c9550fb7df09671ff45a29d3b96d69246b9b0d71ba3d9e77"
}
---
Önce dosya.dev açıkken tek fotoğrafın yüklenebildiğini kanıtlayın. Ön plan hatası; izin, hesap, çalışma alanı, depolama veya dosya ilkesine işaret eder. Ön planda başarıdan sonra uygulama kapalıyken ilerleme yoksa sistem zamanlamasını veya arka plan kısıtlamalarını inceleyin.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-background-backup-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-background-backup-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-background-backup-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-background-backup-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-background-backup-workflow-map-2026-10-14.webp" alt="Mobil yedekleme kurtarma yolu: Yedek durumunu okuyun. Fotoğraf erişimi ve ilke beklemelerini düzeltip ön planda tek yükleme tamamlayın. Sonraki arka plan uyanmasını deneyin." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Uygulama kapalıyken denemeden önce yeni bir bulut kopyasını açın. Böylece aktarım reddini sistem zamanlama gecikmesinden ayırın. <a class="workflow-map-full" href="/screenshots/mobile-background-backup-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-background-backup-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-background-backup-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

**Yedek** sekmesini açıp üstteki çalışma alanını doğrulayın. Ortadaki etiket sonraki denetimi belirtir:

- **Wi-Fi beklenirken duraklatıldı**: Wi-Fi’a bağlanın veya yalnızca Wi-Fi ayarını kapatın.
- **Şarj cihazı beklenirken duraklatıldı**: güç bağlayın veya yalnızca şarjda yedeklemeyi kapatın.
- **Çevrimdışı duraklatıldı**: yeniden denemeden ağı düzeltin.
- **Cihaz soğuyor…**: ağır cihaz işlerini durdurup telefonu soğutun. Çalışma otomatik sürebilir.
- **Duraklatıldı** ve **Dokunup yeniden deneyin**: ciddi yükleme koşulu kaydedilmiştir. Görünen nedeni düzeltip engeli temizlemek ve yeniden denemek için bir kez dokunun.
- **Hazır**: otomatik yedekleme kapalıdır. Açın veya elle başlatın.
- **Korumalı**: motor açık ve boştadır. Sürekli yükleme göstergesi beklemek yerine kapsamı ve son Etkinliği inceleyin.

Önceden **Yedeği durdur** seçtiyseniz yedeklemeyi yeniden başlatana kadar otomatik tetikler durur. Yalnızca uygulamayı yeniden açmak bu seçimi geçersiz kılmaz.

## Fotoğraf erişimini ve seçimi düzeltin

Dosya.dev’in yüklemeden önce fotoğraf veya videoyu okuma izni olmalıdır. Sistem uygulama ayarlarında Fotoğraflar/Medya erişimi verin. iPhone’da **Limited Access** yalnızca dosya.dev için seçilenleri yedekler. Eksik öğeyi izinli seçime ekleyin veya amacınıza uygunsa daha geniş erişim verin.

**Yedek → Yedeklenenler** bölümüne dönüp albüm, medya türü, tarih ve boyut filtrelerini denetleyin. Dışlanan öğe kapsam toplamına girmez, bekleyen olmaz. İndirilemeyen iCloud aslı veya yeni kısıtlanan fotoğraf gibi yerel olarak elde edilemeyen arşiv öğeleri sonraki çalışmada yeniden denenir ve ilgilenilmesi için gösterilir.

## Güç ve ağ ilkesini denetleyin

Varsayılan ayar yalnızca Wi-Fi kullanır, şarj cihazı istemez. Şarja bağlı değilken yalnızca pil en az %20 ise başlar. Pil alt sınırı başlatma koşuludur. Süren yükleme; bağlantı, Wi-Fi veya yalnızca şarj koşulları değişince bekletilir. Çalışırken pilin alt sınıra düşmesi tek başına etkin aktarımı duraklatmaz.

Arka planın gerçek çalışma zamanını işletim sistemi belirler. Dosya.dev en az 15 dakika aralıklı iş ister. Android/iOS pil, ısı, ağ veya zamanlama nedeniyle geciktirebilir. 15 dakika istenen alt sınırdır; teslim garantisi değildir.

Cihaz ayarlarında dosya.dev’e arka plan ve veri izni verin. Sürekli yedekleme önemliyse zamanlanmış işi engelleyen uygulamaya özel pil optimizasyonunu kapatın. iPhone’da desteklenen yüklemeler kilit sonrası yerel arka plan aktarımıyla sürebilir. Android aktarımda ön plan yedekleme hizmetini kullanır. Zorla durdurma veya sistem kısıtlaması sonraki uyanmaları engelleyebilir.

## Yükleme yolunu ön planda kanıtlayın

1. İzinli ağ ve yeterli güçle dosya.dev’i **Yedek** ekranında açık tutun.
2. Güncel filtrelerin dahil ettiği, yeni ve hassas olmayan tek fotoğraf seçin.
3. Bir kez yedekleme başlatın veya yeniden deneyin. **Taranıyor…**, kuyruk etkinliği ve dosya yükleme durumunu izleyin.
4. Depolama, üyelik, yükleme izni, engelli uzantı veya dosya boyutu reddi varsa belirtilen çalışma alanında düzeltin. Arka plan zamanlaması sunucu ilkesini atlayamaz.
5. Öğenin bekleyen/kuyruk etkinliğinden çıkmasını bekleyin. Aynı çalışma alanında **Dosyalar** bölümünü açıp bulut kopyasını açın.

Tekrarlayan okuma veya yükleme hatası olan her öğenin otomatik sınırı beş denemedir. Sonra başarısız öğeler görünümünden açıkça yeniden deneyene kadar hata sayısında kalır. **Çok büyük** öğe, boyut filtresi veya kaynak değişmeden yeniden denenmez. Sınırı değiştirmeden dokunmak aynı baytları kabul edilir yapmaz.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Platformun arka plan ayarlarını denetlemeden yüklü iPhone veya Android istemcisini tanımak için dosya.dev mobil kullanılabilirlik sayfası." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Yüklü mobil platformun sistem adımlarını izleyin. Tarayıcı izinleri, yerel fotoğraf yedeklemesini yönetmez. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Ön plan örneği başarılıysa otomatik yedeklemeyi açık bırakın. Filtrelere uyan yeni, zararsız bir fotoğraf oluşturun. Telefonu kilitleyin veya uygulamadan normal şekilde ayrılın; zorla durdurmayın. Sonra dosya.dev’i açın. Ön plana dönmek tamamlanan arka plan işlerini sonuçlandırıp eksikleri denetler. **Etkinlik** bölümünü inceleyip **Dosyalar** içinde yeni bulut kopyasını açın.

Hesaptan çıkış yapılmışsa, otomatik yedekleme kapalıysa, hedef çalışma alanı seçilmemişse, motor elle durdurulmuşsa, ilke engeli varsa veya ciddi yükleme engeli elle yeniden deneme bekliyorsa arka plan çalışması atlanır. Ön plan kopyası çalışıp tekrarlayan arka plan fırsatları çalışmıyorsa özel destek talebine telefon modelini, sistem ve dosya.dev sürümlerini, görünen Yedek durumunu, çalışma alanını, güç/ağ ilkesini, yaklaşık deneme zamanını ve zorla durdurulup durdurulmadığını ekleyin. Destek onaylı aktarım yolu sunmadıkça özel fotoğraf içeriği eklemeyin.

## İlgili rehberler

- [Mobil izinleri yönetme](/account/mobile-permissions)
- [Yedekleme ilerlemesini izleme](/files/mobile-backup-progress)
- [Depolama alanı kullanımını anlama](/uploading/storage-usage)
