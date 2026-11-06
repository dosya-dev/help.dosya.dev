---
{
  "articleId": "hc-mobile-navigate-nested-folder",
  "locale": "tr",
  "revision": 1,
  "title": "Mobilde iç içe klasöre gidin",
  "summary": "Alan başlığı, güncel klasör adı ve Geri geçmişiyle mobilde derin klasöre ulaşın. Aramanın tüm çalışma alanını kapsadığını dikkate alın.",
  "category": "files",
  "articleSlug": "mobile-navigate-nested-folder",
  "status": "published",
  "lastReviewed": "2026-10-23",
  "verification": "2026-10-14 tarihinde apps/mobile/app/(tabs)/(files)/index.tsx, apps/mobile/app/(tabs)/(files)/folder/[id].tsx, apps/mobile/src/files/FileBrowser.tsx, apps/mobile/src/files/FolderRow.tsx, apps/mobile/app/search.tsx üzerinden yerel kaynak incelemesi yapıldı. Üretim davranışı denenmedi. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-switch-account"
  ],
  "keywords": [
    "mobil iç içe klasöre git",
    "mobil gezinme ve arama ayrıntıları",
    "dosya.dev yardımı",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "ccb30b4b7a0faad110bb2f3a3b833585e125e695eee962521cc89de2537e30a4"
}
---
Mobilde klasörleri açtıkça ekranlar üst üste eklenir. Her klasör, başlığında kendi adı bulunan yeni bir ekran açar. Yayımlanan Dosyalar tarayıcısı tam klasör yolu göstermez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-navigate-nested-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-navigate-nested-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-navigate-nested-folder-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-navigate-nested-folder-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-navigate-nested-folder-help-workflow-2026-10-14.webp" alt="Alan doğrulaması, sırayla klasör açma, yerel başlık, Geri ve son dosya listesi doğrulamasıyla iç içe klasör akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Alanı doğrulayıp klasörleri sırayla açın. Başlık ve öğe sayısını denetleyin. Yanlış klasörü açarsanız Geri okunu kullanın. Son listeyi doğrulayın. <a class="workflow-map-full" href="/screenshots/mobile-navigate-nested-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-navigate-nested-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-navigate-nested-folder-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Klasör satırında ad, öğe sayısı, kilit, varsa gizli durum ve ok vardır. Başlıktaki arama yalnızca o klasörü değil, tüm etkin çalışma alanını arar.

## Adımlar

1. Yola girmeden Dosyalar başlığındaki etkin alanı doğrulayın.
2. İlk klasörü açıp adının başlık olduğunu denetleyin.
3. Her satırın adını ve öğe sayısını hedef yolla karşılaştırarak her seferinde bir klasör ilerleyin.
4. Yanlış klasöre girince hemen yerel Geri okunu kullanın. Yol parçaları seçicisi yoktur.
5. Son düzeyde başlık, beklenen dosyalar, filtre, sıralama ve liste/ızgarayı doğrulayın.
6. Kaydetme, paylaşma, taşıma veya silmeden hedefin adını ve önizlemesini doğrulayın.

### Klasörde arama davranışı

Klasör başlığındaki büyüteç **Ara** ekranını açar. API sorgusu yalnızca etkin alanla sınırlıdır. Başka klasörlerden sonuç gelebilir. Satırlar klasör yolu göstermez. Aynı adlıları boyut, eklenme tarihi, önizleme ve ayrıntıyla ayırın.

### Yükleme ve erişim durumları

**Dosyalar yüklenemedi.** mesajıyla **Tekrar** seçeneği sunulur; bu, klasörün boş olduğu anlamına gelmez. **Bu klasör boş**, listenin başarıyla yüklendiğini ancak görünür öğe bulunmadığını belirtir. Kilit simgesi erişim kısıtlamasıdır. Klasörle sınırlı rol atanmış kökün üstüne veya dışına çıkamayabilir.

Aşağı çekmek güncel klasörü yeniler. Sona yaklaşınca sonraki sayfalar alınır. Alttaki yükleme bitmeden büyük klasörün tüm içeriğinin yüklendiğini varsaymayın.

## Beklenen sonuç

Her düzeyde yerel başlık güncel klasörü adlandırır. Geri, yığında bir düzey döner. Son dosya listesi seçili çalışma alanı/klasör yoluna aittir. Arama alan genelinde kalır.

## İlgili rehberler

- [Mobilde dosyalara göz atma](/files/mobile-browse-files)
- [Mobil hesap değiştirme](/account/mobile-switch-account)
