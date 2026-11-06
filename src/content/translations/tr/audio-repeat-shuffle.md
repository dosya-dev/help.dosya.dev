---
{
  "articleId": "hc-audio-repeat-shuffle",
  "locale": "tr",
  "revision": 1,
  "title": "Tekrarlama ve karıştırma modlarını seçin",
  "summary": "Web Kuyruğu karıştır ve Kuyruğu tekrarla kontrollerinin şu anda etkin olmadığını öğrenin. Çalışan sıralı kuyruğu ve A-B döngüsünü varsayımda bulunmadan kullanın.",
  "category": "files",
  "articleSlug": "audio-repeat-shuffle",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/components/audio/audio-player.tsx, apps/web/src/components/audio/audio-modes.ts, apps/web/src/components/audio/queue-panel.tsx ve ilgili birim testleri üzerinden yerel doğrulama yapıldı. Üretim ortamında oynatma kontrolleri yeniden denenmedi.",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "ses tekrarlama karıştırma",
    "Gelişmiş ses oynatma",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "10b3d621e45010ddb0c7450d3916ae526374440a5161e73ada5755a8a16e1394"
}
---
Tarayıcı oynatıcısı **Kuyruğu karıştır** ve **Kuyruğu tekrarla** kontrollerini gösterir. Ancak bu kontrollerin tıklama işleyicisi yoktur ve oynatmayı değiştirmezler. Web kuyruğu sırayla ilerler.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-repeat-shuffle-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-repeat-shuffle-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-repeat-shuffle-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-repeat-shuffle-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-repeat-shuffle-help-workflow-2026-10-14.webp" alt="Ses modu akışı: web Kuyruğu karıştır ve Kuyruğu tekrarla kontrollerinin etkin olmadığını gözlemleyin, sıralı seçim veya A-B döngüsünü kullanıp görünen sıranın korunduğunu doğrulayın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ses modu akışı: web Kuyruğu karıştır ve Kuyruğu tekrarla kontrollerinin etkin olmadığını gözlemleyin, sıralı seçim veya A-B döngüsünü kullanıp görünen sıranın korunduğunu doğrulayın. <a class="workflow-map-full" href="/screenshots/audio-repeat-shuffle-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-repeat-shuffle-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-repeat-shuffle-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

### Şu anda çalışan kontroller

**Sıradakiler** ile doğrudan satır seçebilirsiniz. **Önceki parça** ve **Sonraki parça** listede ilerler. Biten parçadan sonra aynı listedeki sonraki parçaya geçilir. Son parçadan ilkine dönülmez. Tek dosyadaki A-B döngüsü, kuyruk tekrarlamadan ayrı uygulanır.

## Adımlar

1. Aynı listeden en az iki ses dosyası yüklenmişken bir ses dosyası açın. **Sıradakiler** bölümünü genişletin.
2. Satır sırasını kaydedin. Ortadan bir satır seçip üç çubuklu etkin göstergesini doğrulayın.
3. **Kuyruğu karıştır** düğmesine basın. Satır sırasının, etkin durumun veya mod bilgisinin değişmediğini gözlemleyin. Simgeyi rastgele oynatmanın doğrulandığı şeklinde yorumlamayın.
4. **Kuyruğu tekrarla** düğmesine basın. Bu da web oynatıcısında parça veya kuyruk tekrarını açmaz.
5. Bir bölümü tekrarlamak için **A-B** kullanın. Başlangıç noktasında bir kez, sonda ikinci kez basın. Üçüncü kez basarak temizleyin. dosya.dev en az 2 saniyelik bölge uygular. Gerektiğinde sonu A noktasından en az iki saniye sonraya taşır.
6. Normal dinleme için doğrudan satır seçimini veya atlama kontrollerini kullanın. Sırayla ilerlenmesini bekleyin.


### Mod ayrıntıları

Başka parça açılınca önceki A-B sınırları temizlenir. Konumlar dosyalar arasında güvenle aktarılamaz. Ayarlanmış uyku zamanlayıcısı ayrıdır ve parça değiştiğinde korunabilir. Oynatma hızı 0,5×, 0,75×, 1×, 1,25×, 1,5×, 1,75× ve 2× arasında döner. Kuyruk sırasını değiştirmez.

Kuyruk kontrolleri yüklenmiş nesneleri değiştirmez. Bu yüzden bunları denedikten sonra bulut verilerini kurtarma adımı gerekmez. Tarayıcı oturumu karıştırıyor veya tekrarlıyor gibi görünüyorsa bildirmeden önce etkin satırı görünen listeyle karşılaştırıp yeniden yükleyin. Mevcut kaynak kodda bu simgeler için web durum geçişi yoktur.

## Beklenen sonuç

Web oynatıcısı aynı listedeki dosyaların sırasını izler. Etkin olmayan karıştırma ve tekrarlama simgeleri bu sırayı değiştirmez. A-B yalnız mevcut parçanın seçilen bölümünü tekrarlar.

## İlgili kılavuzlar

- [Ses oynatma kuyruğunu yönetin](/files/audio-queue)
- [Yanlış parçayı oynatan kuyruğu düzeltin](/files/audio-queue-wrong-track)