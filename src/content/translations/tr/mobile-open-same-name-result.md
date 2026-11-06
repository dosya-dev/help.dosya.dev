---
{
  "articleId": "hc-mobile-open-same-name-result",
  "locale": "tr",
  "revision": 1,
  "title": "Mobilde aynı adlı arama sonucunu güvenle açın",
  "summary": "Klasör yolu gösterilmeyen mobil aramada aynı adlıları çalışma alanı, boyut, tarih, önizleme ve ayrıntılarla ayırt edin.",
  "category": "files",
  "articleSlug": "mobile-open-same-name-result",
  "status": "published",
  "lastReviewed": "2026-10-23",
  "verification": "2026-10-14 tarihinde apps/mobile/app/search.tsx, apps/mobile/src/files/search-view.ts, apps/mobile/src/files/FileRow.tsx, apps/mobile/app/(tabs)/(files)/file/[id].tsx, apps/mobile/src/viewer/viewerModel.ts üzerinden yerel kaynak incelemesi yapıldı. Üretim davranışı denenmedi. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-switch-account"
  ],
  "keywords": [
    "mobil aynı adlı sonucu aç",
    "mobil gezinme ve arama ayrıntıları",
    "dosya.dev yardımı",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "f5e9699c6c3619e1373b0df48a7db897b15114ae4dd5c22ce60343ff2f2399ed"
}
---
Mobil arama etkin çalışma alanıyla sınırlıdır. Dosya satırında ad, boyut, eklenme tarihi ve kilit/paylaşım göstergeleri bulunur. Dosyayı içeren klasörün yolu gösterilmez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-open-same-name-result-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-open-same-name-result-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-open-same-name-result-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-open-same-name-result-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-open-same-name-result-help-workflow-2026-10-14.webp" alt="Alanı doğrulama, Dosyalar filtresi/sıralaması, boyut-tarih karşılaştırma, önizleme ve dosya ayrıntılarıyla aynı ad arama akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Alanı doğrulayıp **Dosyalar** filtresini uygulayın. Adayları sıralayın. Boyut/tarih, önizleme ve ayrıntıları karşılaştırıp işlemden önce doğrulayın. <a class="workflow-map-full" href="/screenshots/mobile-open-same-name-result-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-open-same-name-result-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-open-same-name-result-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Sıralama uygulamada dönen arama sayfasına uygulanır. **Ad A-Z**, **Ad Z-A**, **Önce en yeniler**, **Önce en eskiler** seçilebilir. **Tümü** sekmesinde klasörler dosyalardan önce kalır.

## Adımlar

1. **Ara** ekranını açmadan başlıktaki alanı doğrulayın.
2. Sonucu daraltacak kadar dosya adı girip **Dosyalar** seçeneğini seçin.
3. Eklenme tarihi en iyi ayrım ise **Önce en yeniler** veya **Önce en eskiler** seçeneğini kullanın.
4. Aynı adlıların boyut, tarih, kilit ve etkin bağlantı simgesini karşılaştırın.
5. Birini açıp önizleyin. **Dosya ayrıntıları** bölümünü genişletip varsa tür, zamanlar, yükleyen, bölge, sürüm, bağlantılar ve uzantıyı inceleyin.
6. İçerik eşleşene kadar Aramaya dönüp tekrarlayın. Ancak sonra kaydedin, paylaşın, yeniden adlandırın, taşıyın veya silin.

### Mobil sonucun vermediği bilgiler

Arama ve genişletilmiş dosya ayrıntıları üst klasör yolunu göstermez. **Konum** dizin değil, depolama bölgesinin şehridir. Yerleşim belirleyiciyse bilinen klasör ağacından ilerleyin veya o bağlamı gösteren başka dosya.dev istemcisini kullanın.

Doğrudan aramadan açılan sonuçta klasör görüntüleyicisinin komşu listesi de yoktur. Yakın dosyalar arasında kaydırmak burada güvenilir karşılaştırma değildir.

### Hatalar ve eski ipuçları

Etkin paylaşım simgesi içeriği tanımlamaz; yalnızca en az bir bağlantı olduğunu söyler. Sürüm yalnızca 1’den büyükse, Değiştirilme tarihi Eklendi’den farklıysa görünür. Önizleme hatası **Yeniden dene** seçeneğini sunar. Aynı adlı dosyanın yanlış olduğuna dair kanıt saymayın.

## Beklenen sonuç

İşlem yaptığınız dosya, doğrulanmış alanda istenen içeriğe ve mevcut üstveriye uyar. Klasör yolu eksikliği yüzünden adaylar ayrılamıyorsa durup klasör ağacından doğrulayın.

## İlgili rehberler

- [Mobilde dosyalara göz atma](/files/mobile-browse-files)
- [Mobil hesap değiştirme](/account/mobile-switch-account)
