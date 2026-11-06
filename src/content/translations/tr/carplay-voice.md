---
{
  "articleId": "hc-carplay-voice",
  "locale": "tr",
  "revision": 1,
  "title": "dosya.dev ses dosyalarını sesli komutla oynatın",
  "summary": "Siri ile tek bir dosya.dev ses dosyasını bulun. Etkin çalışma alanı, belirsiz veya boş sonuçlar, kapalı uygulamayı başlatma ve güvenlik sınırlarını öğrenin.",
  "category": "files",
  "articleSlug": "carplay-voice",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/mobile/src/incar/voice.ts, apps/mobile/src/incar/search.ts, apps/mobile/modules/dosya-siri-search/ios/SiriSearchModule.swift, apps/mobile/modules/dosya-siri-search/ios/DosyaPlayMediaIntentHandler.swift, apps/mobile/src/incar/carplayNative.ts ve apps/mobile/app.config.ts üzerinden yerel olarak doğrulandı. Üretimde Siri’nin ses tanıması yol üzerinde denenmedi.",
  "related": [
    "hc-media-preview",
    "hc-mobile-browse"
  ],
  "keywords": [
    "carplay sesli komut",
    "araç içi ses",
    "dosya.dev yardımı",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "749977d1a0fa58d40d90cfc573259daf0165fffe1ade9eae1a7b118d2b2bc301"
}
---
Siri medya komutu kodu yalnızca `DOSYA_CARPLAY=1` ile oluşturulan dosya.dev iOS derlemelerinde bulunur. Apple’ın kısıtlı CarPlay Audio izni kullanılamadığı sürece olağan üretim derlemelerinde yer almaz. Gerekli izne sahip derlemede köprü, söylenen medya, sanatçı veya albüm metnini etkin çalışma alanında aramaya iletir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/carplay-voice-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-voice-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-voice-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/carplay-voice-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/carplay-voice-workflow-map-2026-10-14.webp" alt="Gerekli Apple iznine sahip Siri akışı: dosya.dev komutlarını doğrulayın, kilidi açık tek ses dosyasını isteyin, Şu An Çalınan başlığını kontrol edin." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Gerekli Apple iznine sahip Siri akışı: dosya.dev medya komutlarının bulunduğunu doğrulayın. Kilidi açık, tek eşleşen ses dosyasını isteyin ve yerel Şu An Çalınan ekranında başlığı kontrol edin. <a class="workflow-map-full" href="/screenshots/carplay-voice-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-voice-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-voice-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

### Başlamadan önce

- Yüklü dosya.dev derlemesinde Siri medya bağlantısının bulunduğunu doğrulayın. Araca bağlanmadan önce iPhone’da oturum açıp doğru çalışma alanını seçin.
- Yalnızca bir sonuç verecek ses dosyası adı veya yol ifadesi seçin. Arama dosya.dev sonuçlarını kullanır. Tarayıcının ayrıştırdığı sanatçı veya albüm etiketleriyle anlamsal eşleşme yapmaz.
- Araç park hâlindeyken deneyin. Bağlantının ekranında belirsiz sonuçları seçme denetimi yoktur. JavaScript işleyicisi sesli kurtarma yönlendirmesi de sunmaz.

## Adımlar

1. İstediğiniz ses dosyasını telefonda **Dosyalar** içinde doğrulayın. Kayıtlı adının ayırt edici bir bölümünü not edin.
2. Gerekli Apple iznine sahip derlemede bu benzersiz ifadeyle Siri’den dosya.dev üzerinden medya oynatmasını isteyin. Tam ifade cihazın Siri diline ve uygulama için kullanılabilen kelimelere göre değişebilir.
3. dosya.dev mobil oturumu geri yükler ve son etkin çalışma alanını okur. Uygulama kapalıyken gelen istek, JavaScript işleyicisi hazır olana kadar tutulur. Uygulama çalışırken gelen istek bir olay olarak iletilir.
4. Arama dosyaları ses türüne göre süzer ancak kilitli sonuçları elemez. Tam olarak bir ses dosyası ve sıfır klasör varsa dosya.dev, oynatıcıdan tek parçalık **Arama sonuçları** kuyruğu ister. Oynatılabilir ve kilidi açık dosya başlar. Kilitli veya başka nedenle uygun olmayan sonuç kuyruk oluşturulurken elenir, başlamaz ve **Bu dosya oynatılamıyor.** mesajı görünebilir.
5. Yerel Şu An Çalınan ekranında istediğiniz başlığı doğrulayın. Hiçbir şey başlamazsa önce telefonda dosyanın kilitli olup olmadığını veya oynatmanın reddedilip reddedilmediğini kontrol edin. Ardından etkin çalışma alanını doğrulayın. Sonuç belirsizse daha ayırt edici bir ifade kullanın.


### Sonuç bulunamaması, belirsizlik ve hatalar

Hiçbir dosya veya klasör eşleşmezse oynatma başlamaz ve görünür açıklama gösterilmez. Kilitli veya başka nedenle oynatılamayan tek ses sonucu için **Bu dosya oynatılamıyor.** mesajı gösterilebilir. Buna rağmen sesli arama çözümleyicisi oynatıcıdan başlatmasını istedikten sonra içeride `played` döndürür. Arama hataları yalnızca uygulama günlüğüne yazılır. Birden fazla dosya veya bir dosyanın yanında tek bir klasör bile belirsiz sayılır ve oynatılmaz. Boş sorgu, etkin çalışma alanının olmaması veya oturumun açık olmaması durumunda işlem yapılmaz.

Sesli komut ses dosyasını yeniden adlandırmaz, taşımaz, silmez veya düzenlemez. Buluttaki dosyayı ayırt etmek için yeniden adlandırmak ayrı ve kalıcı bir işlemdir. Bağlantıları veya birlikte çalışanları etkileyebilir. Gerçek dosyaları yeniden adlandırmadan önce ayırt edici bir test öğesi kullanın.

## Beklenen sonuç

Gerekli Apple iznine sahip derlemede oynatılabilir, kilidi açık ve tek eşleşen ses dosyası tek öğelik kuyrukta başlar. Belirsiz, boş, oturum kapalı, hatalı, kilitli veya başka nedenle oynatılamayan sonuçları telefonda doğrulamak gerekir.

## İlgili rehberler

- [CarPlay ses kitaplığına göz atın](/files/carplay-browse-library)
- [Mobilde yedeklenmiş dosyalara göz atın](/files/mobile-browse-files)
