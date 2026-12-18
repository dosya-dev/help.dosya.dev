---
{
  "articleId": "hc-music-playlists",
  "locale": "tr",
  "revision": 1,
  "title": "Çalma listesi oluşturun, paylaşın ve sıralayın",
  "summary": "Müzik’te bir çalma listesi oluşturun, Dosyalar’dan şarkı ekleyin, şarkıları yeniden sıralayın veya kaldırın, listeyi çalışma alanı üyeleriyle paylaşın ve şarkıları kaybetmeden silin.",
  "category": "files",
  "articleSlug": "music-playlists",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "2026-12-18 tarihinde apps/web/src/pages/music/*, apps/web/src/components/music/*, apps/web/src/components/audio/{lyrics-panel,use-audio-keys}.tsx, apps/web/src/stores/music-player.ts, apps/web/src/lib/music-upload.ts, apps/web/src/i18n/messages/en.json, apps/desktop/src/renderer/pages/music/*, apps/desktop/src/renderer/components/music/*, apps/mobile/app/music/*, apps/mobile/app/player.tsx, apps/api/src/lib/music/{gate,extract,library}.ts, apps/api/src/pages/api/music/*, apps/api/src/pages/api/internal/music-scan.ts ve apps/api/src/pages/api/upload/[sessionId]/complete.ts kaynak dosyalarıyla yerelde karşılaştırılarak incelendi. Silindi bölümünden geri yüklenen bir şarkının çalma listesine dönüp dönmediği sorgulardan çıkarıldı, sınanmadı.",
  "related": [
    "hc-music-get-started",
    "hc-music-albums",
    "hc-music-player",
    "hc-mobile-offline-files"
  ],
  "keywords": [
    "çalma listesi",
    "çalma listesi oluşturma",
    "çalma listesi paylaşma",
    "çalma listesini yeniden sıralama",
    "çalma listesi silme",
    "çalma listesine şarkı ekleme",
    "ortak çalma listesi"
  ],
  "sourceRevision": 1,
  "sourceHash": "ce51ff5a5ba80608db2e18a73d348ead50ccdd21b9c7b7d0f42810a3e4088d3d"
}
---
Çalma listesi, çalışma alanının herhangi bir yerindeki şarkılardan oluşan kendi listenizdir. Şarkılar Dosyalar’da bulundukları yerde kalır. Liste yalnızca onlara işaret eder, bu yüzden bir dosyayı taşımak veya yeniden adlandırmak listeyi bozmaz.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/music-playlists-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-playlists-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-playlists-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/music-playlists-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/music-playlists-help-workflow-2026-12-18.webp" alt="Dört panel: çalma listesi oluşturma, Dosyalar’dan şarkı ekleme, listeyi bir rolle paylaşma ve şarkı sırasını kontrol etme." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Çalma listesi yalnızca şarkılara işaret eder. Dosyalar, Dosyalar’da bulundukları yerde kalır. <a class="workflow-map-full" href="/screenshots/music-playlists-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-playlists-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-playlists-help-workflow-2026-12-18-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

1. Müzik’te Şimdi dinle’de veya Çalma listeleri sekmesinde **Yeni liste** seçin.
2. Bir ad (en fazla 120 karakter) ve isterseniz bir açıklama girin, ardından **Oluştur** seçin. Yeni çalma listesi açılır.
3. **Şarkı ekle** seçin. **Dosyalardaki ses** listesinde arayın, şarkıları işaretleyin veya **Tümünü seç** kullanın, ardından ekleme düğmesini seçin.
4. Sırayı değiştirmek için satırları sürükleyin ya da bir satırın menüsündeki **Yukarı taşı** ve **Aşağı taşı** seçeneklerini kullanın.
5. Bir şarkıyı kaldırmak için satır menüsünü açıp **Listeden kaldır** seçin.
6. **Oynat** veya **Karıştır** seçin, ardından ilk şarkının beklediğiniz şarkı olduğunu kontrol edin.

Listede zaten bulunan şarkılar “Listede” olarak işaretlenir ve iki kez eklenemez. Bir çalma listesinde en fazla 5.000 şarkı olabilir. Liste dolarsa **Liste dolu** mesajını görürsünüz.

## Çalma listesini paylaşın

Yeni çalma listeleri özeldir. Pencerede **Bu listeyi paylaşana kadar yalnızca siz görürsünüz.** yazar. Çalışma alanı sahipleri ve yöneticileri de özel çalma listelerinizi göremez.

1. Çalma listesini açıp **Paylaş** seçin. Yalnızca listenin sahibi paylaşabilir.
2. Kişileri adıyla veya e-postasıyla ekleyin ya da **Bu çalışma alanındaki herkes** ayarını açın.
3. Her kişiye **Dinleyebilir**, **Şarkı ekleyebilir** veya **Düzenleyebilir** iznini verin.

Bir çalma listesi en fazla 100 kişiyle paylaşılabilir. Çalma listeleri için herkese açık bağlantı yoktur. Dosyalar’da bir şarkıyı açamayan kişi o şarkıyı görmez ve çalma listesi ona kaç şarkının gizli olduğunu söyler.

İki kişi aynı çalma listesini aynı anda değiştirirse **Liste değişti. Yeniden yükledik, tekrar deneyin.** mesajını görebilirsiniz. Değişikliğinizi güncel kopyada tekrarlayın.

## Yeniden adlandırın veya silin

Çalma listesinde **Diğer işlemler** menüsünü açın. **Yeniden adlandır** sahip ve düzenleyiciler için açıktır. **Listeyi sil** yalnızca sahip içindir ve önce **Emin misiniz?** diye sorar. Bir çalma listesini silmek şarkı dosyalarını hiçbir zaman silmez.

## Telefonda ve masaüstünde

- **Telefon uygulaması:** Yukarı taşı ve Aşağı taşı ile yeniden sıralayın. Bir çalma listesini telefonda tutmak için **Çevrimdışı kaydet** kullanın.
- **Masaüstü uygulaması:** bir çalma listesini bağlantı olmadan çalmak için listede **Bu Mac'te tut** ayarını açın. Saklanan şarkılar **Bu Mac'te** altında listelenir.

## Beklenen sonuç

Çalma listesi şarkıları sizin belirlediğiniz sırayla gösterir. Paylaştığınız kişiler doğru denetimleri görür ve şarkı dosyalarına dokunulmaz.

## İlgili rehberler

- [Müziğinizi dosya.dev’de dinleyin](/files/music-listen)
- [Müzik’te albüm oluşturun veya etiketlerinizden gelen albümleri kullanın](/files/music-albums)
