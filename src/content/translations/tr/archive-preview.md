---
{
  "articleId": "hc-archive-preview",
  "locale": "tr",
  "revision": 1,
  "title": "Dosya çıkarmadan önce arşivi inceleyin",
  "summary": "ZIP, ISO ve IMG içeriğini tüm dosyayı çıkarmadan inceleyin. dosya.dev'deki listeleme sınırlarını, önizleme kurallarını ve güvenli kaydetme adımlarını öğrenin.",
  "category": "files",
  "articleSlug": "archive-preview",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/components/archive-viewer/archive-viewer.tsx, apps/desktop/src/renderer/components/files/ArchiveViewer.tsx, apps/api/src/pages/api/files/[id]/archive/index.ts, apps/api/src/lib/zip/central-directory.ts ve apps/api/src/lib/container/iso/directory.ts üzerinden yerel doğrulama yapıldı. Canlı ortam davranışı yeniden test edilmedi.",
  "related": [
    "hc-preview-files",
    "hc-organize-files"
  ],
  "keywords": [
    "arşiv önizleme",
    "ZIP dosyası",
    "arşivden çıkarma",
    "bulut depolama",
    "dosya yönetimi"
  ],
  "sourceRevision": 6,
  "sourceHash": "c0a407fc96b1cbc6d98ad1fa070674c0967262ee0b8043f62227b9979c1c8d0e"
}
---
dosya.dev, `.zip`, `.iso` ve `.img` dosyalarını tarayıcıda ve masaüstü uygulamasında tüm arşivi çıkarmadan inceleyebilir. EPUB ve CBZ için kendi okuyucuları kullanılır. `.img` dosyası ISO 9660 görüntüsü içermelidir. Ham FAT veya ext4 görüntüleri bu görüntüleyicide desteklenmez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-preview-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-preview-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-preview-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-preview-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-preview-workflow-map-2026-10-14.webp" alt="Kayıt ağacı, dosya seçimi, önizleme alanı ve güvenli kaydetme kararıyla arşiv inceleme akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Arşivden bir şey indirmeden veya kaydetmeden önce adları, boyutları ve desteklenen kayıt türlerini inceleyin. Ekran görüntüsü İngilizce arayüzü gösterir. <a class="workflow-map-full" href="/screenshots/archive-preview-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-preview-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-preview-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

- Saklanan arşivi ve onu içeren tüm klasörleri görüntüleme erişiminiz olmalıdır. Tam kilit veya gizli üst klasör arşivin açılmasını engelleyebilir.
- Listeleme salt okunurdur. İndirme ve **dosya.dev'e kaydet** için ayrı izin denetimleri yapılır.
- Tanımadığınız kayıt adlarına güvenmeyin. dosya.dev güvensiz görünen adları etkisizleştirir ve kayıtları dizin indeksiyle belirler. Çıkarılan dosyanın güvenliğini sizin yerinize değerlendirmez.

## Adımlar

1. **Dosyalar** sayfasında ZIP, ISO veya IMG dosyasını açın. Görüntüleyici **Açılıyor…** gösterip yalnızca arşiv dizinini yüklerken bekleyin.
2. Ağacın üzerindeki özeti okuyun. Toplam kayıt sayısını, saklanan arşiv boyutunu ve dosyanın arşiv mi disk görüntüsü mü olarak açıldığını bildirir.
3. **Arşiv içeriği** bölümünde klasörleri genişletin. Büyük arşivlerde tüm alt satırların aynı anda oluşturulmaması için klasörler kapalı başlar.
4. Ağaç uzunsa **Kayıtları filtrele** alanına adın bir kısmını yazın. Filtre sonuç görünümünde üst klasörleri açtığından eşleşen alt kayıtlara erişilebilir.
5. Uygun dosyayı seçin. Sıkıştırma yöntemleri 0 ve 8 olan Stored ve Deflate kayıtları açılabilir. Kilit, parolayla şifrelenmiş ve burada açılamayan kaydı belirtir. Araç ipucunda **Bu kayıt için parola gerekiyor.** yazar. Diğer sıkıştırma yöntemleri kullanılamıyor olarak işaretlenir ve yöntem numarası gösterilir.
6. Sağdaki görüntüleme alanını inceleyin. Görsel, PDF, video, ses ve okunabilir metin burada önizlenebilir. Diğer biçimlerde önizleme yerine **Dosyayı indir** sunulur.
7. Yolun, görünen adın ve sıkıştırılmamış boyutun beklediğiniz gibi olduğunu doğruladıktan sonra yerel kopya için **İndir**, yeni bulut dosyası için **dosya.dev'e kaydet** seçeneğini seçin.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Arşiv kaydının adı ve boyutunu önizleme alanındaki içerikle karşılaştırmaya yarayan örnek görsel önizlemesi." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Görsel kaydı kendi içeriğini göstermelidir. Açıklamasında kaydın temizlenmiş adı ve sıkıştırılmamış boyutu bulunmalıdır. Ekran görüntüsü İngilizce arayüzü gösterir. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Listeleme sınırları ve hatalar

dosya.dev en fazla 20.000 kayıt listeler. ZIP merkezi dizin verisi ve ISO dizin verisi için ayrı ayrı 16 MiB işleme sınırı vardır. Çözümlenen kayıt adlarının toplam sınırı 2 MiB'dir. ISO taraması 400 dizin okumadan sonra durur. Geçerli arşiv dizin sınırını aşarsa hizmet 413 ret yanıtı döndürür. Görüntüleyici dosyayı indirmenizi ister. Eksik sonuçta **Showing the first X of Y entries** görünür. Filtre yalnızca dönen kayıtlarda arama yapar.

**This file isn't a valid zip** veya disk görüntüsüne ait karşılığı, ayrıştırıcının arşivi reddettiğini belirtir. **Bu arşiv açılamadı.** iletisi erişim, depolama veya ağ hatasından da kaynaklanabilir. Dosya sürümünü ve bağlantıyı doğrulayıp bir kez yeniden deneyin. 413 iletisi sürüyorsa özgün arşivi indirip güvenilir bir yerel araçla inceleyin.

Arşiv indeksi ve kayıt yanıtları özel önbellekte en fazla 3.600 saniye saklanabilir. dosya.dev isteklerine seçili sürümü ekler. Başka yükleme daha yeni sürüm oluşturursa görüntüleyiciyi kapatıp istediğiniz sürümü açın. Eski ağacın yeni veriyi de tanımladığını varsaymayın.

## Beklenen sonuç

Sol panelde arşiv ağacının izin verilen bölümü görünür. Açılabilir dosya seçildiğinde sağda aynı indeksli kayıt gösterilir. İnceleme tek başına klasör veya çıkarılmış dosya oluşturmaz, kaynak arşivi değiştirmez.

## İlgili rehberler

- [Dosyaları önizleme](/files/preview-files)
- [Dosyaları düzenleme](/files/organize-files)
