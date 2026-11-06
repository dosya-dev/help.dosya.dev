---
{
  "articleId": "hc-file-details",
  "locale": "tr",
  "revision": 1,
  "title": "Dosya ayrıntılarını görüntüleyin",
  "summary": "Boyut, MIME türü, bölge, yükleyen, zamanlar, kaynak, paylaşım durumu, sürümler ve izinli işlemleri doğrulamak için dosya.dev ayrıntılarını açın.",
  "category": "files",
  "articleSlug": "file-details",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/components/file-detail-panel.tsx, apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/versions/restore.ts, apps/api/src/pages/api/files/[id]/download.ts ve apps/api/src/pages/api/files/[id]/editor-config.ts ile yerelde doğrulandı. Üretim yeniden test edilmedi. 2026-10-23 tarihli dar kaynak kontrolü: apps/api/src/pages/api/files/[id]/versions/restore.ts üzerinden geri yüklemenin yanıttan önce tamamlandığı, apps/web/src/components/file-detail-panel.tsx üzerinden istemci hata işleme doğrulandı. Ret, belirsiz yanıttan ayrıldı. apps/api/src/pages/api/internal/files/purge-trash.ts üzerinden otomatik çöp kutusu temizliği doğrulandı. İlk tam inceleme tarihi korundu; üretimde işlem yapılmadı.",
  "related": [
    "hc-preview-files",
    "hc-organize-files"
  ],
  "keywords": [
    "dosya ayrıntıları",
    "dosya ayrıntıları ve kopyalama",
    "dosya.dev yardım",
    "bulut depolama",
    "dosya yönetimi"
  ],
  "sourceRevision": 7,
  "sourceHash": "bbe4c7471b1df8a592b08170f33a13a89bb8b541c6d8ff476a112a04cab85f75"
}
---
Dosya ayrıntıları seçili bulut nesnesini tanımlar. Ana işlemleri, sürüm denetimlerini ve biçime özel düzenleyici girişini tek panelde toplar. İndirme, paylaşma, kopyalama, geri yükleme, düzenleme veya silmeden kimlik alanlarını kullanın. Görünür denetimi seçtikten sonra sunucunun erişimi yeniden kontrol edeceğini unutmayın.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/file-details-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-details-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-details-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/file-details-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/file-details-workflow-map-2026-10-14.webp" alt="Kimlik alanları, paylaşım verisi, sürüm geçmişi, role göre süzülen dört ana işlem ve sunucunun kontrol ettiği sürüm denetimleriyle ayrıntı akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ana işlem, eski sürüm denetimi veya Office düzenleyicisini kullanmadan birden fazla kimlik alanını doğrulayın. <a class="workflow-map-full" href="/screenshots/file-details-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-details-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-details-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Ayrıntılar nerede görünür?

Tarayıcı listesinde dosya seçilince **Dosya ayrıntıları** büyük ekranda yanda, küçükte alttan açılan sayfada görünür. Dosya görüntüleyicisi ikinci inceleme panelini sunar. **İnceleme panelini aç/kapat** seçin veya `i` kısayoluna basıp **Ayrıntılar**, **Sürümler** ya da **Yorumlar** seçin. Görüntüleyici paneli masaüstü genişliğinde açık başlar. Küçük ekranda bağlantıdaki sekme gerektirmiyorsa kapalıdır.

Liste paneli ve görüntüleyici paneli benzer ama aynı değildir. Listede işlem düğmeleri ve etkin paylaşım bağlantısı kartları da vardır. Görüntüleyici; **Değiştirilme tarihi**, etkin paylaşım/yorum sayıları, varsa Live Photo eş bilgisi ve **Kaynak** rozeti ekler.

## Adımlar

1. İstenen çalışma alanında **Dosyalar** bölümünü açıp tek dosya seçin. **Dosya ayrıntıları** üstünde tam adı kontrol edin.
2. Özet satırındaki boyut, MIME türü ve göreli oluşturulma zamanını karşılaştırın. Güncel sürüm birden büyükse `vN` rozeti görünür.
3. **Özellikler** bölümünü inceleyin: **Yükleyen**, depolama **Bölge**, **Oluşturulma tarihi** ve **Uzantı**. Senkronize dosyada **Senkronize — Evet**, içe aktarılanda **Kaynak** ve **Hesap** eklenebilir.
4. Birden fazla sürüm varsa **Sürümler** bölümünü inceleyin. Satırda numara, boyut, yükleyen, göreli zaman ve indirme bağlantısı vardır. Güncel olmayan her satır **Geri yükle** gösterir; seçmek yine API’de `upload_files` gerektirir.
5. **Paylaşım bağlantıları** altında etkin URL, görüntülenme sayısı, geçerlilik süresi etiketi ve **Parola** rozetini inceleyin. Yalnızca tam o bağlantıyı dağıtacaksanız **Kopyala** kullanın.
6. Hangi ana işlemlerin bulunduğunu doğrulayın. Dosyalar sayfası **İndir**, **Dosyayı kopyala**, **Paylaş** ve **Dosyayı sil** işlemlerini yalnızca rolde ilgili izin varsa sağlar. **Dosyayı görüntüle** her zaman vardır. Eski sürüm indirme, güncel olmayan **Geri yükle** ve Office adlarında **Düzenleyicide aç**, bu dört işlemden bağımsız gösterilir. Sunucu yine isteği reddedebilir veya düzenleyicinin yazma erişimini kısıtlayabilir.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Seçili kampanya görselinin boyut, tür, bölge, yükleyen ve zaman alanlarını gösteren açık tarayıcı inceleme paneli." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Görüntüleyicinin **Ayrıntılar** sekmesi önizlemeyi üstveriyle yan yana gösterir. Bilginin aynı dosyaya ait olduğunu doğrulamaya yardım eder. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Kilitler, paylaşımlar ve sürümler

Tam kilit, panel içeriğini **Bu dosya kilitli**, **Parolanızı girin** alanı ve **Kilidi aç** ile değiştirir. Reddedilen parola sunucu mesajını veya **Parola yanlış. Kontrol edip yeniden girin.** gösterir; alanı temizler. Kilit açılınca panel o oturumda sürümleri yükleyebilir. Salt görüntüleme dosyası görünür kalır; **Salt görüntüleme** rozeti alır. Dört ana işlem yine Dosyalar sayfasına bağlıdır. Sürüm ve Office denetimleri görünür kalıp son karar için uç noktalarına dayanır.

**Bağlantıyı geçersiz kıl**, o paylaşım URL’sinin erişimini bitirir. Başarıdan sonra etkin listeden kaybolur; alıcılar kullanamaz. Hatada **Geçersiz kılınamadı. — Paylaşım bağlantısı geçersiz kılınamadı. Yeniden deneyin.** görünür. URL’yi kopyalamak yalnızca panoyu değiştirir.

Güncel olmayan sürümü geri yüklemek `upload_files` isteyen ayrı istek gönderir. Kabul edilince **vN sürümüne geri yüklendi.** bildirir. Güncel içeriği değiştirir; **Geri yükle** seçmeden hedefi önizleyin. Ret, o istekle güncel sürümü değiştirmeden **Geri yüklenemedi. Yeniden deneyin.** bildirir. Yanıt kayıp veya belirsizse geri yükleme tamamlanmış olabilir. Yeniden denemeden **Sürümler** listesini yenileyip güncel içeriği inceleyin. Sürüm indirme bağlantısı geri yüklemeden seçili eski sürümü ister; görünmesi uç noktanın baytları vereceğini garanti etmez.

Ayrıntılardan silmek normal onay akışıyla önce çöp kutusuna taşır; dosya depolamayı kullanır. Sonra açık kalıcı silme işlemi veya plana göre otomatik temizlikle geri alınamaz biçimde silinebilir. Üstveriyi görmek, paneli kapatmak veya sekme değiştirmek dosya verisini değiştirmez.

## Bilgi eksikse

Yükleyende **Bilinmiyor**, çözümlenmiş ad bulunmadığını söyler. Dosyayı oluşturan kimse olmadığını kanıtlamaz. Paylaşım kartları ve sürüm satırları ayrı yüklenir. Geçici hata temel özellikler görünürken bu bölümleri eksik bırakabilir. Geçmiş veya etkin bağlantı yok demeden Dosyalar sayfasını yenileyin. Dört ana işlemden biri yoksa sayfa genellikle mevcut role o işlemi sunmamıştır. Görünen sürüm/düzenleyici denetimleri yine sunucu kontrolünü geçmelidir.

## Beklenen sonuç

Görünen ad ve boyut, MIME türü, yükleyen, bölge veya zaman gibi en az iki bağımsız alan hedef dosyayla eşleşir. İncelemek sürüm, paylaşım bağlantısı, kopya, indirme veya silme oluşturmaz.

## İlgili kılavuzlar

- [Dosyaları önizleyin](/files/preview-files)
- [Dosyaları düzenleyin](/files/organize-files)
