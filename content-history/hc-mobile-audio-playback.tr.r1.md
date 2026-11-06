---
{
  "articleId": "hc-mobile-audio-playback",
  "locale": "tr",
  "revision": 1,
  "title": "Mobil görüntüleyicide ses oynatın",
  "summary": "dosya.dev mobil uygulamasında kilitsiz ses oynatın. 500 parçalık kuyruğu, önceki/sonraki davranışını, arka plan denetimlerini, imzalı bağlantı tekrarını ve atlamaları öğrenin.",
  "category": "files",
  "articleSlug": "mobile-audio-playback",
  "status": "published",
  "lastReviewed": "2026-10-23",
  "verification": "2026-10-14 tarihinde apps/mobile/app/player.tsx, apps/mobile/src/player/controller.ts, apps/mobile/src/player/queue.ts ve apps/mobile/src/player/service.ts üzerinden yerel kaynak incelemesi yapıldı. Üretim davranışı denenmedi; bu revizyon yayımlanmayı bekliyor. 2026-10-23 dar denetim etiketi kontrolü: apps/mobile/app/player.tsx:144,156, audio.action.previousNextTrack ve audio.action.nextTrack (Previous track / Next track) kullanır. Davranış iddiaları değişmedi.",
  "related": [
    "hc-media-preview",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "mobil ses oynatma",
    "mobil medya görüntüleme",
    "dosya.dev yardımı",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "b7539377f9a89f9d45f16e7a7481d8844fcae79a53907081e668925748fb6216"
}
---
dosya.dev mobil uygulaması, geçerli klasör, filtre ve sıralamadan ses kuyruğu kurar. Geçerli parçayı çözümlenen URL’den akışla oynatır. Sonraki parçayı gerektiği anda hazırlar.

<figure class="help-screenshot"><a href="/screenshots/mobile-audio-playback-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-audio-playback-help-workflow-2026-10-14.webp" alt="Mobil ses dosyasını, oynatma denetimlerini, ilerleme doğrulamasını ve yenilemeyi gösteren koyu dört adımlı akış." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Akışta mobil görüntüleyicide medya açılır, oynatılır, konum seçme ve duraklatma denenir. İlerleme doğrulanıp görünüm yeniden açılır. <a href="/screenshots/mobile-audio-playback-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Kuyruk kuralları**

Üyenin dosya erişimi olmalıdır. Kuyruğa yalnızca kilit modu **none** olan ses satırları girer. Salt görüntüleme ve parolayla kilitli parçalar dışlanır. dosya.dev en fazla 500 oynatılabilir parça bulana kadar sonraki liste sayfalarını alır. Daha fazlası varsa **Kuyruk 500 parçayla sınırlandı.** mesajını gösterir. Boş kaynakta **Burada ses dosyası yok.** yazar.

## Adımlar

1. Mobil **Dosyalar** görünümünde doğru klasöre girin. İstediğiniz filtre veya sıralamayı uygulayıp kilitsiz ses dosyası açın.
2. **Oynat**, **Duraklat**, **Önceki parça**, **Sonraki parça**, **Karıştır** ve **Tekrarla** denetimlerini kullanın. Oynatıcı ekranı açıkken konum güncellenir.
3. Üç saniyeden sonra **Önceki parça** düğmesine basmak geçerli parçayı baştan başlatır. Üçüncü saniyede veya öncesinde önceki parçayı açar. İlk parçadaysanız başa döner.
4. **Sonraki parça** düğmesine basarsanız son parçadan ilk parçaya dönersiniz. Tekrar kapalıyken otomatik oynatma yine sonda durur. Tekrar; kapalı, kuyruk ve tek parça modları arasında döner.
5. Telefonu kilitleyin veya uygulamayı arka plana alın. Sistemin oynatma, duraklatma, önceki, sonraki ve konum seçme denetimlerini deneyin. Android, uygulama sonlandırılırsa oynatma bildirimini kaldırır.


**Oynatmayı kurtarma**

Oynatma hatasında dosya.dev o parçanın imzalı URL’sini bir kez yeniden çözümler, yükler, kayıtlı konuma dönüp sürdürür. Tekrar da başarısızsa **“_title_” çalınamadı. Sıradaki parçaya geçiliyor.** mesajını gösterir. Hata yolu, sonda başa dönmeden ilerler. Böylece oynatılamayan son parça sonsuz döngüye girmez.

Kilitli veya ses olmayan dosyayı tek oynatma isteğiyle açmak **Bu dosya oynatılamıyor.** döndürür. Oynatma ve yerel üstveri önbelleği, bulut kopyası veya yeni dosya sürümü oluşturmaz.

## Beklenen sonuç

Kilitsiz parça, klasöründen türeyen kuyrukta oynar. Oynatma denetimleri belirtilen sınırlara uyar. Bir URL yenileme denemesi ya konumu kurtarır ya da parçayı güvenle atlar.

## İlgili rehberler

- [Medya önizlemelerini kullanma](/files/media-preview-controls)
- [Mobilde indirme](/files/mobile-download-file)
