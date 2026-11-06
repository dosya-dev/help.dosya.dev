---
{
  "articleId": "hc-desktop-store-updates",
  "locale": "tr",
  "revision": 1,
  "title": "Uygulama mağazasından güncelleme kurun",
  "summary": "Microsoft Store, Mac App Store veya Snap kurulumlarını kendi mağazalarından güncelleyin. Ardından kurulu dosya.dev sürümünü ve senkronizasyon durumunu doğrulayın.",
  "category": "desktop",
  "articleSlug": "desktop-store-updates",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/desktop/src/renderer/pages/ProfilePage.tsx, apps/desktop/src/renderer/pages/AboutPage.tsx, apps/desktop/src/renderer/lib/about-info.ts, apps/desktop/src/renderer/lib/store-surfaces.ts, apps/desktop/src/main/distribution.ts ve apps/desktop/src/main/updater.ts üzerinden yerel olarak doğrulandı. Mağaza denetimleri, kanal tanıma ve güncelleme işleyicileri incelendi. Üretim mağazaları açılmadı, üretimde işlem yapılmadı.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-sync-issues"
  ],
  "keywords": [
    "masaüstü mağaza güncellemeleri",
    "masaüstü uygulama yaşam döngüsü",
    "dosya.dev yardımı",
    "bulut depolama"
  ],
  "sourceRevision": 8,
  "sourceHash": "1643431a3d5223586f8f3813074cd8fe7a1b3ca04c4d5115e0b5412805df6aff"
}
---
Microsoft Store, Mac App Store ve Snap kurulumlarını mağaza yönetir. İki güncelleme sistemi aynı kurulumu değiştirmek için yarışmasın diye dosya.dev bu derlemelerde doğrudan indirme güncelleyicisini kapatır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-store-updates-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-store-updates-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-store-updates-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-store-updates-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-store-updates-workflow-map-2026-10-14.webp" alt="Microsoft Store, Mac App Store ve Snap kurulumları için mağaza yönetimli masaüstü güncelleme akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>dosya.dev hakkında bölümündeki mağaza işlemini kullanın. Sonra kurulu sürümü doğrulamak için dönün. <a class="workflow-map-full" href="/screenshots/desktop-store-updates-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-store-updates-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-store-updates-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

- **dosya.dev hakkında** içinde **Dağıtım kanalı** ve **Sürüm** değerlerini okuyup kurulu derlemeyi doğrulayın. Microsoft Store ve Mac App Store derlemelerinde mağaza güncelleme sayfasını açma işlemi vardır. Snap’te uygulama içi mağaza işlemi yoktur.
- Mağaza güncellemesinden önce çalışmayı kaydedip etkin aktarımların bitmesini bekleyin.
- Mağaza teslimi dosya.dev planı veya çalışma alanı rolü gerektirmez. Sistem mağaza hesabınız, yönetici ilkesi ve paket yöneticisi izinleri kuruluma karar verir.
- Mağaza kopyası üzerine doğrudan kurucu indirmeyin. Mağaza derlemeleri **Profil → Hakkında** bölümünde doğrudan indirme güncelleyicisini gizler.

## Adımlar

1. **dosya.dev hakkında** içinde görünen **Sürüm** ve **Dağıtım kanalı** değerlerini not edin.
2. Microsoft Store için **Mağazayı aç: Microsoft Store** seçeneğini seçin. dosya.dev mağazanın güncelleme sayfasını açar. Orada güncellemeleri isteyip dosya.dev kaydını kurun.
3. Mac App Store için **Mağazayı aç: Mac App Store** seçeneğini seçin. App Store güncelleme sayfası açılır. Kullanılabilir dosya.dev sürümünü uygulamaya sahip Apple ID ile kurun.
4. Snap Store için mağaza açma düğmesi yoktur. snapd kendi takviminde yeniler. Hemen istemek için terminalde o makinenin gereken izinleriyle **snap refresh dosya** komutunu çalıştırın.
5. Mağaza veya snap komutunun bitmesini bekleyin. Platform yeniden başlatmadıysa dosya.dev uygulamasından tam çıkıp yeniden açın.
6. **dosya.dev hakkında** bölümünü açıp görünen **Sürüm** değerini güncelleme öncesiyle karşılaştırın.

<figure class="help-screenshot"><a href="/screenshots/desktop-workspace-2026-10-10.webp"><img src="/screenshots/desktop-workspace-2026-10-10.webp" alt="Mağazadan gelen sürümü ve devam eden dosya etkinliğini doğrulamak için yeniden açılan dosya.dev masaüstü çalışma alanı." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Yeni sürümü dosya.dev içinde doğrulayın. Beklenen çalışma alanının ve aktarımların sağlıklı olduğunu kontrol edin. <a href="/screenshots/desktop-workspace-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Mağaza neleri yönetir?

Mağaza derlemesi içeride **store-managed** bildirir. Kendi güncelleme denetimi, kurulum ve indirilen dosyayı gösterme işleyicileri işlem yapmaz. Güncelleyici dosya.dev yürütülebilir akışına bağlanmaz. Microsoft Store ve Mac App Store derlemeleri kendi güncelleme sayfalarını açabilir. Snap, snapd kullanır, tıklanabilir sayfa sunmaz.

İndirme boyutunu, dağıtım zamanını, onay istemlerini, geri dönüş bulunmasını ve kurumun sürümü engellemesini mağaza yönetir. dosya.dev kurulu sürümü gösterebilir ama geciken mağaza dağıtımını zorla getiremez.

## Sorun giderme

- Mağaza işleminden sonra kurulu sürüm görünmüyorsa kurulum başarısız demeden önce dosya.dev uygulamasını tam yeniden başlatıp **dosya.dev hakkında** bölümünü kontrol edin.
- Microsoft Store veya Mac App Store dosya.dev güncellemesi olmadan açılıyorsa listesini yenileyip uygulamayı aynı mağaza hesabının kurduğunu doğrulayın. Aşamalı sürüm cihaza henüz sunulmamış olabilir.
- **snap refresh dosya** yetersiz izin bildirirse makinenin onaylı yönetici sürecini kullanın. Dağıtım kanalı değiştirmek istemiyorsanız snap yerine AppImage kurmayın.
- Doğrudan indirme denetimleri görünüyorsa kurulum **direct** olarak tanınmıştır. Mağaza yerine doğrudan güncelleme rehberini kullanın.
- Sürüm değişip senkronizasyon duruyorsa ilgili çalışma alanını yeniden açıp senkronizasyonu ayrıca inceleyin. Mağaza kurulumu bulut dosyalarını değiştirmez.

## Beklenen sonuç

İlgili mağaza uygulama paketini değiştirir. dosya.dev hakkında kurulu sürümü gösterir. Bulut verileri hesapta kalır. Güncellemeyi geri alma mağaza kurallarına bağlıdır. Paket değişiminden önce senkronize edilmemiş yerel çalışmayı koruyun.

## İlgili rehberler

- [Masaüstü uygulamasını kurun](/desktop/install-and-sign-in)
- [Masaüstü senkronizasyonunu inceleyin](/desktop/sync-issues)
