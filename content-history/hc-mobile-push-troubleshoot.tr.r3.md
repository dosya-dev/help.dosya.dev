---
{
  "articleId": "hc-mobile-push-troubleshoot",
  "locale": "tr",
  "revision": 3,
  "title": "Mobil anlık bildirimler gelmiyorsa sorunu giderin",
  "summary": "dosya.dev kanalı, işletim sistemi izni, fiziksel cihaz kaydı, geçerli hesap ve desteklenen yönlendirme üzerinden anlık bildirim sorununu bulun.",
  "category": "account",
  "articleSlug": "mobile-push-troubleshoot",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/mobile/app/notification-settings.tsx, apps/mobile/src/notifications/push.ts, apps/mobile/src/notifications/remote.ts, apps/mobile/app/_layout.tsx, apps/mobile/app.config.ts, apps/api/src/lib/notifications/push.ts, apps/api/src/lib/notifications/notify.ts ve anlık bildirim testleriyle yerel olarak incelendi. Fiziksel cihaz kaydı veya üretimde teslimat yapılmadı.",
  "related": [
    "hc-mobile-permissions",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "mobil anlık bildirim sorun giderme",
    "Mobil etkinlik ve bildirimler",
    "dosya.dev yardım",
    "güvenli bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "dc897c2a6d045ac68333d2aa79c94735da9ee0749b7ee98269a77f2793b923bb"
}
---
Anlık bildirim teslimatında bağımsız aşamalar vardır: uygun olay, hesap tercihleri, sunucuda kayıtlı aboneliğin bulunması, geçerli Expo belirteci, Expo iletimi ve işletim sisteminin gösterim kuralları.

<figure class="help-screenshot"><a href="/screenshots/mobile-push-troubleshoot-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-push-troubleshoot-help-workflow-2026-10-14.webp" alt="Uygulama içi teslimat, anlık bildirim tercihi, sistem izni, belirteç kaydı ve yönlendirme üzerinden mobil bildirim tanısı." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Başarısız olan anlık bildirim aşamasını bulmak için gelen kutusu kaydını cihazda gösterimden ayrı inceleyin. <a href="/screenshots/mobile-push-troubleshoot-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. **Ayarlar** bölümünde hesap e-postasını doğrulayın. Ardından **Bildirimler** bölümünü açın. Anlık bildirim kaydı bu hesaba ve bu kuruluma aittir.
2. **Uygulama** ayarını ayrıca kontrol edin. Kapatıldığında gelen kutusundaki satırlar gizlenir. Ancak teslimat planlayıcısı etkin e-posta veya anlık bildirim kanalından göndermeye devam edebilir; mevcut mobil uyarı bu ilişkiyi olduğundan geniş gösterir.
3. **Anlık bildirimler** ayarını kapatıp isteğin tamamlanmasını bekleyin. Sonra açın. Bu işlem kanalı kaydeder ve Expo belirtecini kaydetmeden önce işletim sisteminden açıkça izin ister.
4. Sorulursa bildirimlere izin verin. İzin penceresi gösterilemiyorsa iOS/Android ayarlarında dosya.dev bildirimlerini açın.
5. Etkin bir gruba ait, hassas olmayan bir olayla fiziksel telefonda deneyin. Simülatörlerde **Bildirimler gerçek cihaz gerektirir.** gösterilir.
6. Bildirim görünmese bile gelen kutusunu açın. Satır varsa bildirim oluşturulmuştur. Ancak anlık bildirim kaydı sorgusu, belirteç doğrulaması, Expo teslimatı veya sistemde gösterim yine de başarısız olabilir.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Fiziksel cihazdaki anlık bildirim sorunları için dosya.dev mobil uygulama sayfası." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Mağaza ve doğrudan dağıtılan derlemelerin kaydolabilmesi için platformun anlık bildirim ayarı çalışmalıdır. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Oturum açıldığında dosya.dev bir kez izin isteyerek kayıt yapar. Cihaz genelindeki izin isteği denendikten sonra sonraki açılışlarda yalnızca izin zaten varsa sessizce kaydeder. EAS ayarı eksik derlemede **Bu derlemede anlık bildirim ayarlanmamış (EAS proje kimliği yok).** gösterilir. Android uygulaması **Bildirimler** adlı yüksek önem düzeyli kanal oluşturur; bu kanal sistem ayarlarında yine de sessize alınabilir.

Ön plandaki bildirimler başlık, bildirim listesi kaydı ve ses ister; rozet ayarlamaz. Uygulama kapalıyken bildirime dokunulursa oturum geri yüklenene kadar bekletilir. Yalnızca web üzerinde olan bir yol, mobilde olmayan ekran yerine gelen kutusunu açar.

## Beklenen sonuç

Uygun olay hesap gelen kutusunda ve işletim sistemi izin veriyorsa cihaz bildirimi olarak görünür. Seçildiğinde sizi desteklenen mobil kaynağa veya bunun yerine gelen kutusuna yönlendirir.

## Sorun giderme

**Anlık bildirim anahtarı açık ama izin reddedilmiş.** Ayarlar, cihaz kaydından önce kaydedilir. Sistem iznini değiştirin, ardından belirtecin kaydı için anlık bildirimi kapatıp açın.

**Hesap değişince anlık bildirimler durdu.** Çıkış sırasında erişim bilgileri henüz mevcutken kayıt silinmeye çalışılır. Oturum açıldığında belirteç yeniden atanır. Bu adımlarda cihaz çevrimdışıysa yeni hesabı doğrulayıp kaydı yineleyin.

**Olay gelen kutusunda ama hiçbir cihaza ulaşmıyor.** Sunucu etkin iOS/Android bildirim kayıtlarını okur, Expo biçimine uymayan belirteçleri atlar ve kalan iletileri Expo üzerinden gönderir. Önce kaydı yeniden deneyin. Destek ekibi daha sonra eksik bildirim kaydı sorgusu ile Expo iletim hatasını ayırt edebilir.

**Yalnızca bazı konular geliyor.** **Bildirim konuları** bölümünü inceleyin. Sessize alınan grup isteğe bağlı olayları engeller. Zorunlu e-posta farklı işler; ulaşması, anlık bildirimin de geleceğini göstermez.

## İlgili rehberler

- [İşletim sistemi düzeyinde bildirim iznini kontrol edin](/account/mobile-permissions)
- [Genel bildirim kontrol listesini uygulayın](/troubleshooting/notifications)
