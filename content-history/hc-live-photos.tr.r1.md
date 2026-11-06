---
{
  "articleId": "hc-live-photos",
  "locale": "tr",
  "revision": 1,
  "title": "Live Photo ve eşlenmiş medyayla çalışın",
  "summary": "dosya.dev Live Photo eşlerini belirleyip hareketi güvenle oynatın. İki dosyayı da taşıyın veya kopyalayın. Silme ve indirmede fotoğrafla videoyu ayırmayın.",
  "category": "files",
  "articleSlug": "live-photos",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/api/src/lib/repo/repo-d1/live-pairs.ts, apps/web/src/components/live-photo-stage.tsx, apps/web/src/lib/live-photos.ts ve apps/web/src/pages/files.tsx üzerinden yerel doğrulama yapıldı. Üretim medyası taşınmadı veya silinmedi. Üretimde işlem yapılmadı.",
  "related": [
    "hc-preview-files",
    "hc-download-files",
    "hc-move-rename"
  ],
  "keywords": [
    "Live Photo eşleri",
    "eşlenmiş medya",
    "HEIC video eşleme",
    "bulut depolama",
    "dosya yönetimi"
  ],
  "sourceRevision": 6,
  "sourceHash": "f0d1f9d0a8ef7e0bb96ceea34af02c26f2674dd09e6986f2fa5d45e52779c8f0"
}
---
dosya.dev aynı klasörde uzantısız dosya adları büyük/küçük harf ayrımı olmadan eşleşen HEIC, HEIF, JPG veya JPEG fotoğrafıyla MOV veya MP4 videosunu Live Photo olarak eşler. Hareket dosyası en fazla 40 MiB olmalıdır. Eşleme kalıcı olarak saklanmaz, güncel listeden yeniden hesaplanır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/live-photos-workflow-map-2026-10-14.webp" data-light-href="/screenshots/live-photos-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/live-photos-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/live-photos-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/live-photos-workflow-map-2026-10-14.webp" alt="Uzantısız adla eşleme, hareket oynatma, birlikte taşıma, ayrı indirmeler ve videoyu da silme kutusunu gösteren Live Photo akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Bileşenlerden birini taşımadan, indirmeden veya silmeden eşlenmiş videonun adını ve boyutunu kontrol edin. <a class="workflow-map-full" href="/screenshots/live-photos-workflow-map-2026-10-14.webp" data-light-href="/screenshots/live-photos-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/live-photos-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

- IMG_0042.HEIC ve IMG_0042.MOV gibi iki dosyayı aynı klasörde aynı uzantısız adla tutun. Yalnızca birini yeniden adlandırmak veya taşımak sonraki listede eşlemeyi bozar.
- Aynı adla birden fazla uygun video varsa sorgu en düşük dosya kimliğini seçer. 41.943.040 bayt üstü video normal video kalır ve hareket olarak bağlanmaz.
- Eş, iki bağımsız dosya olarak depolama alanı kullanır. Fotoğrafı indirmek hareket bileşenini otomatik indirmez.

## Adımlar

1. **Live Photo** rozetli fotoğrafı bulun. Görüntüleyici film şeridi ve ızgara görünümü eşini tek durakta birleştirir. Liste ise video satırını fotoğrafın hemen altında tutup **Live Photo videosu** etiketler.
2. Fotoğrafı açın. Webde fareyle üzerine gelip sessiz hareketi bir kez oynatın veya **Live Photo'yu oynat** seçin. Görsel alanından çıkmak duraklatıp başa sarar. Azaltılmış hareket açıksa oynatma yalnızca düğmeye basınca başlar.
3. Mobilde 400 ms basılı tutun. Hareket basılıyken oynar. Tek oynatım için **CANLI** düğmesine dokunabilirsiniz. Video sessizdir ve döngüye girmez.
4. **Ayrıntılar** bölümünü açıp **Live Photo videosu** satırını bulun. Ad ve boyutunu doğrulayın. Tam yerel çift için o satırın **İndir** işlemini ve fotoğrafın normal **İndir** işlemini kullanın.
5. Fotoğrafı taşımak veya kopyalamak, dosya.dev’den videoyu ayrıca taşımasını veya kopyalamasını ister. İkinci istek fotoğraf başarılı olduktan sonra hata verebileceğinden hedefte iki satırı da doğrulayın.
6. Olağan silmede **Bunu da sil _video name_** seçili kalsın. İki öğe de çöp kutusuna gider. Yalnızca hareket dosyasının kalmasını bilerek istiyorsanız kaldırın.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Live Photo hareket katmanı altında sabit görsel olarak kullanılan dosya.dev görsel görüntüleyici." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Hareket bittiğinde veya eşlenmiş video yüklenemediğinde fotoğraf görünür kalır. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Hata ve geri alınamayan davranışlar

Hareket yüklenemezse **Live Photo'yu oynat**, **Video kullanılamıyor** ile kullanılamaz olur. Fotoğraf kullanılabilir kalır. Kopyalama **Kopyalandı** ile **Fotoğraf kopyalandı ancak videosu kopyalanamadı.** bildirebilir. Silme **Silindi** ile **Fotoğraf silindi ancak videosu silinemedi.** bildirebilir. Kısmi sonuçtan sonra iki klasörü de inceleyin.

Kalıcı silme, daha önce eşlenmiş diğer dosyayı otomatik kapsamaz. Çöp kutusu listesi eşleme alanlarını sunmaz. Amaçlanan her bileşeni ayrı ayrı seçip kalıcı olarak silin. Bu işlem geri alınamaz. Olağan silme her dosyayı çöp kutusunda tutar. Kalıcı olarak silinene kadar depolama alanı kullanılır.

## Beklenen sonuç

Fotoğraf tek Live Photo kimliği gösterir. Hareket eşlenmiş dosyadan oynar. İstendiğinde iki bileşen de amaçlanan klasöre veya çöp kutusuna ulaşır. Ayrı indirmeler ayrı yerel dosyalar kalır.

## İlgili kılavuzlar

- [Dosyaları önizleyin](/files/preview-files)
- [Dosyaları indirin](/uploading/download-files)
- [Dosyaları taşıyın](/files/move-and-rename)
