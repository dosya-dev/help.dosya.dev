---
{
  "articleId": "hc-audio-keyboard-controls",
  "locale": "tr",
  "revision": 1,
  "title": "Ses oynatmak için klavye kontrollerini kullanın",
  "summary": "Tarayıcıdaki sesi Boşluk, K, J, L, M ve ok kısayollarıyla denetleyin. Atlama sürelerini, kuyruk geçişlerini ve girdi alanına odaklanma istisnalarını öğrenin.",
  "category": "files",
  "articleSlug": "audio-keyboard-controls",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/components/audio/use-audio-keys.ts, apps/web/src/components/audio/audio-player.tsx ve apps/web/src/components/audio/audio-player.test.tsx üzerinden yerel doğrulama yapıldı. Üretim ortamında klavye davranışı yeniden denenmedi.",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "ses klavye kontrolleri",
    "Gelişmiş ses oynatma",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "196dd68c30b2038e337251464d09381ebec05d69407811513e59fdcaa5e3a5c6"
}
---
dosya.dev tarayıcı ses görüntüleyicisi, oynatıcı açıkken kısayolları etkinleştirir. Yazmanın oynatmayı değiştirmemesi için metin alanları, seçim kutuları ve düzenlenebilir kontrollerden gelen tuşları yok sayar.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-keyboard-controls-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-keyboard-controls-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-keyboard-controls-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-keyboard-controls-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-keyboard-controls-help-workflow-2026-10-14.webp" alt="Ses klavye akışı: oynatmaya izin verin, odağı düzenlenebilir kontrollerden çıkarın, desteklenen atlama ve sesi kapatma tuşlarını deneyip her tuşta tek oynatıcı tepkisi olduğunu doğrulayın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ses klavye akışı: oynatmaya izin verin, odağı düzenlenebilir kontrollerden çıkarın, desteklenen atlama ve sessiz tuşlarını deneyip her tuşta tek oynatıcı tepkisi olduğunu doğrulayın. <a class="workflow-map-full" href="/screenshots/audio-keyboard-controls-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-keyboard-controls-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-keyboard-controls-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

### Kısayollar

- Boşluk veya K, oynatma ile duraklatma arasında geçiş yapar.
- J, 15 saniye geri gider. L, 15 saniye ileri gider.
- Sol Ok ve Sağ Ok, 5 saniye geri veya ileri gider.
- Shift+Sol Ok önceki, Shift+Sağ Ok sonraki kuyruk parçasını seçer.
- M, sesi kapatır veya açar.

## Adımlar

1. Web görüntüleyicisinde oynatılabilir ses dosyası açın. Tarayıcının medya oynatmaya izin vermesi için **Oynat** düğmesini bir kez seçin.
2. Odağı metin girdisinden, seçim kutusundan veya düzenlenebilir yorum alanından çıkarın.
3. Boşluk veya K tuşuna basın. Oynatma/duraklatma simgesiyle geçen sürenin birlikte tepki verdiğini doğrulayın.
4. 15 saniyelik hareketi denemek için J ve L tuşlarına basın. Başlangıç ve sona yakınken hedef, 0 ile bilinen süre arasında tutulur.
5. 5 saniyelik ayar için ok tuşlarını tek başına deneyin. dosya.dev işlediği okların dış dosya görüntüleyicisinde gezinmesini engeller.
6. **Sıradakiler** içinde başka parçalar varsa Shift+Sol ve Shift+Sağ kullanın. Klavyedeki Shift+Sol her zaman önceki satırı ister. Görünen **Önceki parça** düğmesinden farklı olarak 3 saniyeyi geçmiş parçayı önce yeniden başlatmaz.
7. M tuşuna basın. Ses simgesinin sessiz veya sesi açılmış durumu yansıttığını doğrulayın.


### Kısayol tepki vermiyorsa

Meta, Control veya Alt ile birlikte basılan tuşlar yok sayılır. Odak input, textarea, select veya düzenlenebilir öğedeyken de komut yok sayılır. Oynatıcı arka planına tıklayıp yeniden deneyin. Önceki ve sonraki kuyruk işlemleri liste sınırlarında durur.

Oynatıcı **Bu tarayıcı bu ses biçimini çözümleyemiyor. Dosyayı indirip başka bir uygulamada oynatın.** mesajını gösteriyorsa kısayollar tarayıcının bu ses biçimini çözmesini sağlayamaz. İndirmek yerel kopya oluşturur. Buluttaki dosyayı onarmaz.

## Beklenen sonuç

Desteklenen her kısayol için geçen süre, oynatma durumu, sesi kapatma durumu veya etkin kuyruk satırı tam bir kez değişir. Asıl dosya ve kuyruk sırası değişmez.

## İlgili kılavuzlar

- [Ses oynatma kuyruğunu yönetin](/files/audio-queue)
- [Dalga biçimiyle ses içinde ilerleyin](/files/audio-waveform-seek)