---
{
  "articleId": "hc-mobile-file-remove-local-copy",
  "locale": "tr",
  "revision": 1,
  "title": "İstenmeyen mobil indirmeyi güvenle kaldırın",
  "summary": "Mobil önbellek baytlarını güvenle temizleyin. İşlemin tüm önbelleği etkilediğini öğrenin. Uygulama önbelleğini Galeri veya Dosyalar kopyalarından ayırın.",
  "category": "files",
  "articleSlug": "mobile-file-remove-local-copy",
  "status": "published",
  "lastReviewed": "2026-10-23",
  "verification": "2026-10-14 tarihinde apps/mobile/app/(tabs)/settings.tsx, apps/mobile/src/files/cacheControl.ts, apps/mobile/src/files/fileCache.ts, apps/mobile/src/files/cachePolicy.ts, apps/mobile/src/upload/store.ts üzerinden yerel kaynak incelemesi yapıldı. Üretim davranışı denenmedi. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "mobil dosya yerel kopyayı kaldır",
    "mobil dosya işlemi ayrıntıları",
    "dosya.dev yardımı",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "794c5e7d25f8bb5081604cc28821239a6ec8349698650a75380b509e79e2af25"
}
---
Mobilde dosya başına **Remove local copy** işlemi yoktur. Desteklenen yol **Ayarlar** → **Depolama alanı** → **Önbellek depolama alanı** → **Temizle** şeklindedir. Yeniden elde edilebilir uygulama önbelleklerini birlikte temizler.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-file-remove-local-copy-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-remove-local-copy-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-remove-local-copy-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-file-remove-local-copy-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-file-remove-local-copy-help-workflow-2026-10-14.webp" alt="Önbellek depolama alanını, kuyrukta/yüklenen/hazır veya yeniden denenebilir hata satırı olmadığını, Temizle işlemini, sonucu ve bulut doğrulamasını gösteren akış." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>**Önbellek depolama alanı** bölümünü denetleyin. Yeniden denenebilir tüm yüklemeleri bitirin veya çözün. **Temizle** düğmesine dokunup **Önbellek temizlendi** mesajını doğrulayın. Bulut dosyasını yeniden açın. <a class="workflow-map-full" href="/screenshots/mobile-file-remove-local-copy-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-remove-local-copy-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-remove-local-copy-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Bu işlem açıkça Android İndirilenler, SD kart, iOS Dosyalar, Fotoğraflar veya Galeriye kaydettiğiniz kopyaları kaldırmaz. Bunlar özel önbellek dışındadır; ilgili sistem uygulamasından silinmelidir.

## Adımlar

1. **Ayarlar** bölümünü açın. **Önbellek depolama alanı** seçeneğini **Depolama alanı** altında bulun.
2. Ölçülen boyutu okuyun. Küçük görseller, açılan dosyalar, geçici kopyalar, Live Photo çıkarma verisi ve çözülmüş Vault önbelleği dâhildir.
3. Temizlemeden önce tüm `queued`, `uploading`, hazırlanmış veya yeniden denenebilir `error` yüklemeleri bitirin/çözün. Etkin aktarım engellenir. Tek başına hata satırı engellemez.
4. **Temizle** düğmesine dokunup **Önbellek temizlendi** mesajını bekleyin. Düğmede **Temizleniyor…** yazarken ayrılmayın.
5. Ölçümün düştüğünü doğrulayın. Temizleme elden geldiğince yapılır; sistemin kaldırmadığı bileşende bayt kalabilir.
6. Kısıtsız bulut dosyasını açıp yeniden indirildiğini ve sunucu kopyasının değişmediğini doğrulayın.

### Temizlerken korunanlar

Bitmemiş yükleme satırı başka uygulamadan gelen dosyanın tek hazırlanmış kopyasına işaret edebilir. Şu an `queued` veya `uploading` öğe varsa temizleme **Yükleme sürüyor. Önbelleği temizlemeden önce bitmesini bekleyin.** ile durur.

Genel dosya önbelleği temizliği, bitmemiş satırların URI’lerini alır. Ancak önceki Live Photo, geçici bayt ve Vault temizlikleri bu koruma kümesini kullanmaz. Bu alanlardaki hazır veya yeniden denenebilir hata kaynağı, satırı kalsa bile silinebilir. **Temizle** düğmesine basmadan yüklemeyi bitirin, aslını başka yerde koruyup hata satırını kaldırın veya yeniden denenebilir satırların önbelleğe bağlı olmadığını doğrulayın. Her temizlik elden geldiğince yapılır. Biri hata verse de sonrakiler sürer.

### Geri alınamayanlar

Önbellek indirmeleri sunucudan yeniden alınabilir. Bulut dosyası, yorum, sürüm, paylaşım bağlantısı ve çalışma alanı üyeliği değişmez. Dış Dosyalar/İndirilenler/Galeri kopyasını silmek ayrıdır. O uygulamanın çöp kutusu politikası dışında geri alınamayabilir.

## Beklenen sonuç

Yeniden kullanılabilir ve geçici baytlar mümkün olduğunca kaldırılır. Bulut dosyaları erişilebilir kalır. Ön denetim, önbelleğe bağlı yeniden denenebilir hazır/hatalı satır bırakmadığından bekleyen kaynak kaybolmaz. Açıkça dışa aktarılanlar, oradan kaldırılana kadar sistem hedeflerinde kalır.

## İlgili rehberler

- [Mobilde dosyalara göz atma](/files/mobile-browse-files)
- [Mobilde dosya indirme](/files/mobile-download-file)
