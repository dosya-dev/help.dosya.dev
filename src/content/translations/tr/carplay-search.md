---
{
  "articleId": "hc-carplay-search",
  "locale": "tr",
  "revision": 1,
  "title": "Araç ekranından dosya.dev ses dosyalarını arayın",
  "summary": "Araçta yalnızca Siri ile çalışan dosya.dev ses aramasını, tek eşleşme kurallarını ve belirsiz, boş veya oturum kapalı sonuçların neden sessiz kaldığını öğrenin.",
  "category": "files",
  "articleSlug": "carplay-search",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/mobile/src/incar/search.ts, voice.ts, apps/mobile/src/player/queue.ts, controller.ts, apps/mobile/src/files/api.ts, apps/mobile/app.config.ts ve apps/api/src/pages/api/search.ts üzerinden yerel olarak doğrulandı. Üretimde Siri veya CarPlay kullanılmadı.",
  "related": [
    "hc-media-preview",
    "hc-mobile-browse"
  ],
  "keywords": [
    "carplay arama",
    "araç içi ses",
    "dosya.dev yardımı",
    "bulut depolama",
    "dosya yönetimi"
  ],
  "sourceRevision": 7,
  "sourceHash": "815520cdad8eac9be26ce8a1b338d633451b9108825df1d60d777bea969a2117"
}
---
dosya.dev uygulamasında yazarak kullanılan bir **Ara** denetimi veya CarPlay arama şablonu yoktur. Araç içi Siri araması yalnızca `DOSYA_CARPLAY=1` ile oluşturulan ve gerekli Apple iznine sahip iOS derlemelerinde bulunur. Apple’ın kısıtlı CarPlay Audio izni kullanılamadığı sürece olağan derlemelerde Siri ve CarPlay köprüleri yer almaz. Özellik etkinken Siri, etkin çalışma alanını arar ve yalnızca tek, belirsiz olmayan ses sonucunu oynatır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/carplay-search-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-search-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-search-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/carplay-search-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/carplay-search-workflow-map-2026-10-14.webp" alt="Siri ses araması: etkin çalışma alanı, ses filtresi, tek eşleşmede oynatma ve belirsiz sonuçlarda sessizlik." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Oynatma başlamadan önce çalışma alanı aramasının tam bir ses dosyası ve sıfır klasör döndürmesi için ayırt edici bir sorgu kullanın. <a class="workflow-map-full" href="/screenshots/carplay-search-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-search-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-search-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Arama kuralları

Siri köprüsü, uygulama çalışırken veya kapalıyken başlatıldığında sorguyu alabilir. dosya.dev, etkin çalışma alanını okumadan önce kayıtlı oturumu geri yükler.

Çalışma alanında arama için rolün `access_files` izni gerekir. Varsayılan ilk sayfada en fazla 50 dosya ve 50 klasör eşleşmesi döner. dosya.dev eşleşen klasörleri tutar, dosyaları ise tanınan ses türleriyle sınırlar. Sesli arama çözümleyicisi yalnızca tam olarak bir ses dosyası ve sıfır klasör eşleşmesi olduğunda oynatmayı dener. **Arama sonuçları** adlı tek parçalık kuyruk oluşturur.

Birden fazla ses sonucu, bir ses dosyasıyla birlikte bir klasör veya yalnızca klasörler varsa sonuç belirsizdir. Hiç klasör ve ses sonucu yoksa eşleşme bulunamamıştır. Dinleyici alternatif liste veya sesli bildirim sunmaz. Her iki durumda da oynatma değişmez. Bu Siri akışı ikinci sayfayı istemediğinden ilk 50 dosya veya ilk 50 klasör eşleşmesinden sonraki sonuçlar kararı etkileyemez.

Tek ses eşleşmesinin kilidi de açık olmalıdır. Arama, kendi `lock_mode` değeri ayarlanmış bir dosyayı döndürebilir. Sesli arama çözümleyicisi bu durumda içeride yine `played` bildirir. Oynatıcı kilitli parçayı eler, oynatmayı değiştirmez ve telefonda **Bu dosya oynatılamıyor.** mesajını gösterir.

## Adımlar

1. iPhone’da oturum açın, istediğiniz çalışma alanını seçin ve `access_files` izni olan bir rol kullanın.
2. Kilidi açık bir ses dosyasının adından, aynı zamanda klasör adı olmayan ayırt edici bir parça seçin.
3. Araç park hâlindeyken dosya.dev Siri ses komutunu çağırıp bu ifadeyi söyleyin.
4. Tek eşleşmenin oynatılmasını bekleyin.
5. Şu An Çalınan ekranını beklenen dosya adıyla karşılaştırın.
6. Ses gelmezse ifadeyi daha sonra netleştirin veya klasörlere göz atın. Araç kullanırken ekranla etkileşime girmeyin.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Tek eşleşmeli Siri sorgusundan önce ses dosyasının tam adını doğrulamak için telefonda önizleme." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Söylediğiniz kelimelerin buluttaki başka bir sonuçla çakışmaması için dosya adını ve klasörü telefonda doğrulayın. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Klasörle çakışmayan, kilidi açık tek ses sonucu tek parçalık kuyrukta başlar. Arama hiçbir öğeyi değiştirmez.

Oturum açılmadan başlatma, boş sorgu, çalışma alanının olmaması, API hatası, belirsizlik veya eşleşme bulunamaması oynatmayı değiştirmez. Hatalar CarPlay uyarısı yerine telefondaki günlüğe yazılır.

## Sorun giderme

- **Ara düğmesi yok.** Siri’yi kullanın. Araçta yazarak arama yapılamaz.
- **Tam başlığı söylemek sonuç vermiyor.** Eşleşen klasör, ikinci bir ses dosyası veya ilk 50 eşleşmenin dışında kalan sonuç olup olmadığını kontrol edin.
- **Telefonda Bu dosya oynatılamıyor. yazıyor.** Tek ses eşleşmesi kilitlidir. Siri sorgusunu yinelemeden önce **Dosyalar** içinde kilidini açın.
- **Bu rol için sonuç bulunmuyor.** Çalışma alanı yöneticisinden `access_files` izni isteyin veya bu izni olan bir role geçin.
- **Yanlış çalışma alanı aranıyor.** Önce telefondaki etkin çalışma alanını değiştirin.
- **Uygulama kapalıyken başlatılınca ses gelmiyor.** Oturumu geri yükleyip araç park hâlindeyken yeniden deneyin.
- **Kelimelerle bir PDF eşleşiyor.** Ses dosyası olmayanlar elenir.

## İlgili rehberler

- [Medya önizleme denetimleri](/files/media-preview-controls)
- [Mobilde dosyalara göz atın](/files/mobile-browse-files)
