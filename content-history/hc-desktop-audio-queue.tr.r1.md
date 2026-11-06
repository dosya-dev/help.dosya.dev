---
{
  "articleId": "hc-desktop-audio-queue",
  "locale": "tr",
  "revision": 1,
  "title": "Masaüstü uygulamasında ses kuyruğunu kullanın",
  "summary": "Aynı klasördeki sesleri mevcut sırayla oynatın, başka parça seçin. Önceki, sonraki ve otomatik geçişin kuyruğun başında ve sonunda nasıl çalıştığını öğrenin.",
  "category": "desktop",
  "articleSlug": "desktop-audio-queue",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/desktop/src/renderer/components/files/audio/AudioPlayer.tsx, apps/desktop/src/renderer/components/files/audio/QueuePanel.tsx, apps/desktop/src/renderer/components/files/audio/useAudioKeys.ts, apps/desktop/src/renderer/lib/file-type.ts ve apps/desktop/tests/e2e/audio-viewer.spec.ts üzerinden yerel kaynak incelemesi yapıldı. Aynı klasördeki dosyaların süzülmesi, sabit kuyruk sırası, gezinme sınırları, üç saniyelik yeniden başlatma kuralı ve otomatik sonraki parça davranışı doğrulandı. Üretim davranışı yeniden denenmedi.",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "masaüstü ses kuyruğu",
    "masaüstü medya oynatma",
    "dosya.dev yardımı",
    "masaüstü bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "6088a10e7fe95e4be7e1c44f024c70784c059b6b51718eca43a4daec4031fc15"
}
---
Masaüstü kuyruğu, dosya görüntüleyicisine yüklenmiş aynı klasördeki seslerden otomatik oluşur. Mevcut sırayı izler. Kuyruk panelinde yeniden sıralama veya ekleme denetimi yoktur.

<figure class="help-screenshot"><a href="/screenshots/desktop-audio-queue-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-audio-queue-help-workflow-2026-10-14.webp" alt="Ses oynatıcısında aynı klasördeki parçaların sabit görüntüleyici sırası ve vurgulanmış etkin satırla kuyruk paneli." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Sıradakiler, görüntüleyicide zaten bulunan aynı klasördeki seslerden oluşur. Elle yeniden sıralanamaz. <a href="/screenshots/desktop-audio-queue-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

Tanınan en az bir başka ses dosyası içeren klasörden ses dosyası açın. **Sıradakiler** sekmesi yalnızca kuyrukta birden fazla parça varsa görünür. Erişim dosya erişimiyle aynıdır. Ayrı kuyruk planı veya rol ayarı yoktur.

## Adımlar

1. İlk parçayı açıp **Sıradakiler** sekmesini seçin. Rozet, görüntüleyicinin aynı klasör listesindeki ses dosyası sayısını gösterir.
2. Vurgulanan satırı kontrol edin. Her satırda sıra numarası, parça adı ve dosya boyutu görünür. Etkin satırda oynatma göstergesi bulunur.
3. Başka bir satır seçerek o dosyayı açın. Görüntüleyici seçilen bulut dosyasına geçer, kopyalamaz veya taşımaz.
4. Mevcut parça sonuncu değilse **Sonraki parça** ile ilerleyin. İlk üç saniye içinde **Önceki parça** düğmesi önceki öğeyi açar. Üç saniyeden sonra aynı düğme mevcut parçayı 00:00’dan başlatır.
5. Otomatik geçişi denemek için parçanın bitmesini bekleyin. Sırada öğe varsa bitince açılır. Son öğede oynatma durur.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Sıradakiler dizisini belirleyen, yüklenmiş aynı klasör sesleriyle dosya.dev masaüstü kitaplığı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Kuyruk bu görüntüleyici bağlamını kullanır. Sırayı denemeden önce klasörü ve görünen aynı düzeydeki dosyaları doğrulayın. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Klavye işlemleri biraz farklıdır. **Shift+Right Arrow** sonraki parçayı açar. **Shift+Left Arrow** geçen oynatma süresinden bağımsız olarak her zaman önceki parçayı açar. Girdi, seçim veya düzenlenebilir denetimde yazarken oynatıcı bu tuşları yok sayar.

## Beklenen sonuç

Kuyruk satırını seçmek tam o ses dosyasını açar. Tamamlanınca mevcut sıra bir kez izlenir. Kuyruk kullanımı kayıtlı öğeleri yeniden adlandırmaz, sıralamaz veya başka şekilde değiştirmez.

## Sorun giderme

**Sıradakiler** yoksa klasöre dönüp desteklenen birden fazla ses dosyası varken parça açın. Süzülmüş veya eksik dosya listesi tek öğelik kuyruk oluşturabilir.

Sonraki veya önceki çalışmıyorsa kuyruğun ilgili ucunda olup olmadığınızı kontrol edin. Oynatma hatasında **“Bu ses biçimi uygulamada çözümlenemedi. Başka bir uygulamada oynatmak için dosyayı indirin.”** gösterilir.

## İlgili rehberler

- [Medya önizlemelerini kullanın](/files/media-preview-controls)
- [Ses kuyruğunu yönetin](/files/audio-queue)
