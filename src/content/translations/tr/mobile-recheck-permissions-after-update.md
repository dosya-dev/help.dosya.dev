---
{
  "articleId": "hc-mobile-recheck-permissions-after-update",
  "locale": "tr",
  "revision": 1,
  "title": "Sistem güncellemesinden sonra mobil izinleri kontrol edin",
  "summary": "Mobil güncellemeden sonra fotoğraf ve bildirim izinlerini kontrol edin, ilgili ekranları yenileyin ve sistemin izin vermemesiyle dosya.dev ayarlarını ayırt edin.",
  "category": "account",
  "articleSlug": "mobile-recheck-permissions-after-update",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/mobile/app/(tabs)/backup.tsx, apps/mobile/src/backup/scanner.ts, apps/mobile/app/notification-settings.tsx, apps/mobile/src/notifications/push.ts, apps/mobile/app/_layout.tsx ve izin testleriyle yerel olarak doğrulandı. Cihaz ayarları veya üretim durumu değiştirilmedi.",
  "related": [
    "hc-mobile-install",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "güncelleme sonrası mobil izin kontrolü",
    "Mobil kurulum ve izin ayrıntıları",
    "dosya.dev yardım",
    "güvenli bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "72b904931d276fbdf65cd49ee4869600b2e363fedcf38496563b8fc4683623fa"
}
---
Uygulama veya işletim sistemi güncellemesi kendiliğinden yeni erişim vermez. Güncellemeden sonra yedekleme veya anlık bildirim değişirse ilgili ekranı ve cihaz ayarlarını kontrol edin.

<figure class="help-screenshot"><a href="/screenshots/mobile-recheck-permissions-after-update-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-recheck-permissions-after-update-help-workflow-2026-10-14.webp" alt="Güncelleme sonrası fotoğraf erişimi, bildirim teslimatı ve Android dağıtım kanalı için mobil izin kontrolü." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Güncellemeden sonra dosya.dev uygulamasının sistem durumunu yeniden okuması için her özellik ekranını yeniden açın. <a href="/screenshots/mobile-recheck-permissions-after-update-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. dosya.dev uygulamasında **Ayarlar** bölümünü açıp alttaki **Sürüm** bilgisini not edin. Doğrudan Android derlemelerinde **X sürümü kullanılabilir** de görünebilir. Mağaza derlemeleri mağazanın güncelleyicisini kullanır.
2. **Yedek** sekmesini açın. Ekran her öne geldiğinde fotoğraf iznini yeniden okur. **Fotoğraf izni** kullanılabilir izin olmadığını, **Sınırlı fotoğraf erişimi** ise yalnızca seçili medyanın taranabildiğini belirtir.
3. Gerekirse ilgili uyarı satırına dokunun. Sınırlı erişimde sistem ayarları açılır. İlk izin isteği, dosya.dev açıklama akışından başlatılır.
4. Yedek sekmesine dönüp kapsam sayılarının yenilenmesini bekleyin. İzni kaldırmak, bulut kopyalarını silmeden galeri toplamını kullanılamaz hâle getirebilir.
5. **Ayarlar → Bildirimler** bölümünü açıp **Uygulama** ve **Anlık bildirimler** ayarlarını inceleyin. Bunları sistemin bildirim izniyle ve Android üzerinde **Bildirimler** kanalıyla karşılaştırın.
6. Anlık bildirimi yalnızca kayıt onarımı gerekiyorsa kapatıp açın. Mevcut cihazın kaydını silip yeniden kaydetmeye çalışır. Yeniden sorulabiliyorsa sistem izin penceresi gösterilebilir.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Yüklü platformu ve güncelleme kanalını doğrulamak için dosya.dev mobil uygulama sayfası." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>İzinleri düzeltmeye başlamadan önce hangi desteklenen derlemenin yüklü olduğunu doğrulayın. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Fotoğraf izni tam, sınırlı/seçili veya reddedilmiş olabilir. Anlık bildirim izni cihaz genelindedir; dosya.dev teslimat kanalı ise oturum açılan hesap için saklanır. Yeniden kurulum uygulamanın yerel izin istemini ve ayarlarını sıfırlar. Ancak telefondaki belirteçleri, önbelleği, yükleme kuyruğunu ve yedek ayarlarını da kaldırabilir.

## Beklenen sonuç

Yedek ekranı geçerli fotoğraf kapsamını doğru gösterir. Anlık bildirimler hem hesap ayarını hem sistem iznini yansıtır. Bu kontrol, mevcut bulut dosyalarını veya önceden kaydedilmiş bildirimleri değiştirmez.

## Sorun giderme

**Ayarlardan dönünce eski fotoğraf durumu görünüyor.** Öne gelme yenilemesini çalıştırmak için Yedek sekmesinden çıkıp yeniden açın. Sistem hâlâ sınırlı erişim gösteriyorsa orada eksik fotoğrafları ekleyin veya tam erişimi seçin.

**Anlık bildirim hâlâ gelmiyor.** Önce gelen kutusunu kontrol edin. Satır varsa odak modunu, uyarı/ses ayarlarını, Android kanal önemini, fiziksel cihaz durumunu ve kaydı kontrol edin. Yoksa Uygulama ayarını ve olay grubunu inceleyin.

**Güncelleme başka Android kanalından geldi.** Play ve doğrudan derlemelerin imzaları uyumsuzdur. Birini diğerinin üzerine kurmayın. Kanalı yalnızca yüklemeleri tamamladıktan ve kaldırma işleminin yerel verileri sıfırlamasını kabul ettikten sonra değiştirin.

## İlgili rehberler

- [Güncel mobil sürümü doğrulayın](/account/mobile-install)
- [Güncelleme sonrası tüm izinleri kontrol edin](/account/mobile-permissions)
