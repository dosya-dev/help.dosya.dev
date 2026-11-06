---
{
  "articleId": "hc-file-list-grid",
  "locale": "tr",
  "revision": 1,
  "title": "Liste ve ızgara görünümü arasında geçin",
  "summary": "Dosyalar’da ızgara/liste değiştirin; Live Photo ve sütun farklarını anlayın. Klasör, filtreler, seçim ve verinin korunduğunu doğrulayın.",
  "category": "files",
  "articleSlug": "file-list-grid",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/files.tsx, apps/web/src/lib/file-columns.tsx ve apps/web/src/pages/files.test.tsx ile incelendi. Üretimde tarayıcı depolaması değiştirilmedi.",
  "related": [
    "hc-search-files",
    "hc-organize-files"
  ],
  "keywords": [
    "dosya listesi ızgara",
    "arama, sıralama ve görünümler",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "482652cb325758104d7f60fc9d745f5483bbdb3e9c78ccb6d01330398ba050af"
}
---
Liste ve ızgara, mevcut Dosyalar sonucunun sunumunu değiştirir. Seçim bu tarayıcıda `dosya_files_view` altında saklanır. Çalışma alanını veya başka cihazın tercihini değiştirmez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/file-list-grid-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-list-grid-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-list-grid-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/file-list-grid-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/file-list-grid-workflow-map-2026-10-14.webp" alt="Dosyalar’ı açma, görünüm değiştirme, ad/işlem karşılaştırma ve yalnızca sunumun değiştiğini doğrulamanın açık/koyu dört adımı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Temaya uyumlu harita, görünüm modunu değiştirmeyi ve aynı dosya kümesini doğrulamayı gösterir. <a class="workflow-map-full" href="/screenshots/file-list-grid-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-list-grid-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-list-grid-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Görünüm farkları.** Kart ızgarası, **Klasörler** ve **Dosyalar** kartlarını ayırır; Live Photo fotoğrafını eş videosuyla tekleştirir. Liste tablo kullanır; eş videoyu ayrı satırda gösterebilir. Varsayılan sütunlar **Ad**, **Boyut**, **Oluşturulma tarihi** ve **Kaynak**. Seçici başka üstveri ekleyebilir; **Ad** zorunlu kalır.

## Adımlar

1. **Dosyalar** bölümünü açın. İstenen çalışma alanı, klasör ve filtrede birkaç adı ve sonuç sayısını not edin.
2. Araç çubuğunun iki görünüm simgesinden ızgara/liste seçin. Normal klasörde düğmelerin metin etiketi veya ipucu yoktur. Kart ızgarası ve satır listesi simgelerini kullanın.
3. Üstveri gerekirse listede sütun seçiciyi açın. Sıralama ve sayfalama aynı sorguya uygulanır.
4. Geri geçip klasör, filtreler, seçili öğeler, sıralama ve API sonucunun değişmediğini doğrulayın. Live Photo, çiftin sunumu nedeniyle ızgarada tek öğe ama listede birden fazla satır görünebilir.
5. Yenileyin. Aynı tarayıcı profilinde son seçili mod dönmelidir.

<figure class="help-screenshot"><a href="/screenshots/search-files-results-2026-10-12.webp"><img src="/screenshots/search-files-results-2026-10-12.webp" alt="Seçim kutusu, ad, boyut, oluşturulma tarihi, kaynak, görünüm düğmeleri ve Sütunlar denetimi bulunan dosya arama tablosu." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Görsel, daha sık liste sunumunu ve dosya üstverisi karşılaştırma araçlarını gösterir. <a href="/screenshots/search-files-results-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Tercihi ne sıfırlayabilir?** Site verisini temizlemek, gizli pencere veya tarayıcı/profil değiştirmek yerel ayarı kaldırır ya da ayırır. Çalışma alanı tercihi kişiler arasında senkronize etmez.

**Öğe kümeleri farklı görünüyorsa.** Eksik veri bildirmeden arama/filtreleri temizleyin, klasör URL’sini karşılaştırın ve Live Photo eşleşmesini dikkate alın. Görünüm değiştirmek yüklemez, kopyalamaz, taşımaz, yeniden adlandırmaz veya silmez. Gerçekten eksik öğe, aynı klasör iki modda yenilenince de bulunmamalıdır.

## Beklenen sonuç

Düzen yerelde korunur; mevcut klasör sorgusu ve kayıtlı dosyalar değişmez. Kart ızgarası görsel kartları vurgular; liste daha sık yerleştirilmiş satırlar ve ayarlanabilir üstveri sunar.

## İlgili kılavuzlar

- [Etkin Dosyalar görünümünde arayın](/files/search-files)
- [Düzen seçtikten sonra öğeleri düzenleyin](/files/organize-files)
