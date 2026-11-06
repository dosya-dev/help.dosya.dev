---
{
  "articleId": "hc-version-history",
  "locale": "tr",
  "revision": 1,
  "title": "Sürüm geçmişini kullanın ve önceki sürümü geri yükleyin",
  "summary": "Kayıtlı sürümleri görüntüleyicide bulun, eski sürümü önizleyin. Önceki en yeni sürümü atmadan onu güncel yapın.",
  "category": "files",
  "articleSlug": "version-history",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "Sürüm denetimleri ve geri yükleme üstverileri, 2026-10-10 tarihinde yalıtılmış yerel API’ye bağlı gerçek web uygulamasında doğrulandı: v2 en yeniyken v1’i geri yüklemek v3 oluşturdu. Örneklerde aynı dosya verisi vardı; farklı içerik kurtarma test edilmedi. Görseller Sürümler denetimlerini ve oluşan geçmişi gösterir. Geri yükleme davranışı, saklama ve izinler mevcut kaynakla kontrol edildi; üretim akışı denenmedi.",
  "related": [
    "hc-restore-deleted",
    "hc-upload-files"
  ],
  "keywords": [
    "sürümler",
    "sürüm geçmişi",
    "geri yükleme",
    "önceki duruma dönme",
    "önceki sürüm",
    "yeni sürüm yükleme"
  ],
  "sourceRevision": 1,
  "sourceHash": "8e48ae679d5ab9cc3a1cab722e8e20e841b19ba6708e575bec5d00c3e97344c5"
}
---
**Dosyalar** bölümünde dosyaya sağ tıklayıp **Sürüm geçmişi** seçin. Görüntüleyicide gerekirse inceleme panelini açıp **Sürümler** seçin. Güncel yapmak istediğiniz eski sürümün yanındaki **Geri yükle** seçin.

## Başlamadan önce

- [dosya.dev uygulamasında](https://app.dosya.dev) oturum açıp dosyanın çalışma alanını seçin.
- Dosya **Dosyalar** bölümünde mevcut olmalıdır. Silinmişse önce [dosyayı veya üst klasörünü geri yükleyin](/files/restore-deleted).
- Geçmişi görmek dosyaya erişiminize bağlıdır. Eski sürümü geri yüklemek ayrıca yükleme veya değiştirme izni gerektirir.
- Kilitli dosyanın sürümleri geri yüklenemez. Değiştirmeden çalışma alanı sahibine kilidi ve erişiminizi sorun.
- Yalnızca saklanan sürümler kullanılabilir. Gereken kopya yoksa aşağıdaki saklama ayrıntılarını kontrol edin.

## Adımlar: sürüm geçmişini açın ve geri yükleyin

1. **Dosyalar** bölümünü açıp eski kopyasını kurtaracağınız dosyayı bulun.
2. Sağ tıklayıp **Sürüm geçmişi** seçin. Tam dosya görüntüleyicisi açılır.
3. Önizlemenin yanında inceleme panelini bulun. Kapalıysa araç çubuğunda erişilebilir etiketi **İnceleme panelini aç/kapat** olan **İnceleme paneli (i)** denetimini kullanın. Küçük ekranda yan panel yerine sayfa açılır.
4. **Ayrıntılar** yanındaki **Sürümler** seçin. Sekmede mevcut sürümlerin sayısı vardır.
5. Numara, tarih, saat ve boyutları karşılaştırın. Güncel sürüm **En yeni** etiketlidir. Varsa yükleyen adı da görünür.
6. Türü önizlemeyi destekliyorsa eski satırı seçip önizleyin. Satırı seçmek önizlemeyi değiştirir; sürümü güncel yapmaz.
7. Hazır olunca eski satırda **Geri yükle** seçin. Düğme doğrudan geri yükler; bu akışta ek onay iletişim kutusu yoktur.
8. **Geri yüklendi** bildirimini bekleyip yenilenen listeyi kontrol edin. Geri yüklenen içerik, yeni numaralı **En yeni** sürümü olarak görünür.
9. Dosyayı kapatıp açın veya güncel kopyasını indirin. Geri yüklenen sürümün kullanmak istediğiniz içerik olduğunu doğrulayın.

<figure class="help-screenshot">
  <a href="/screenshots/file-versions-2026-10-10.webp">
    <img src="/screenshots/file-versions-2026-10-10.webp" alt="Eski v2/v1 üzerinde v3 En yeni gösteren görüntüleyici. 1 numara Sürümler sekmesini, 2 numara v1’in Geri yükle düğmesini belirtir." width="400" height="560" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> İnceleme panelinde **Sürümler** seçin. <strong>2.</strong> Eski sürümün yanındaki **Geri yükle** seçin. <a href="/screenshots/file-versions-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Bilerek yeni sürüm ekleyin

Mevcut geçmişi tutarak dosyayı güncellemek için **Dosyalar** bölümünde sağ tıklayıp **Yeni sürüm yükle** seçin. Cihazın seçicisinden yerine geçecek dosyayı seçip yükleme panelinde ilerlemesini izleyin. Geçmişi yeniden açmadan bitmesini bekleyin.

Bu işlem mevcut dosyayı hedefler. O dosyayı değiştirmek istediğinizde kullanın; yerine dosya seçmeden hedefin adını kontrol edin. Hedef seçimi ve yükleme sorunları için [dosya ve klasör yükleme](/uploading/files-and-folders) kılavuzuna bakın.

## Beklenen sonuç

Geri yüklemek, seçilen eski sürümün kayıtlı verisiyle yeni güncel sürüm oluşturur. Aşağıdaki örnekte v2 güncelken v1’i geri yüklemek v3 kaydı oluşturdu. v2 dâhil mevcut sürümler, saklama ve sürüm sayısı ayarı izin verdiği sürece geçmişte kalır.

Dosya çalışma alanındaki yerini korur. Geri yüklemek, başka klasörde ayrı adlı dosya oluşturmaz.

<figure class="help-screenshot">
  <a href="/screenshots/version-restored-2026-10-10.webp">
    <img src="/screenshots/version-restored-2026-10-10.webp" alt="v1 geri yüklendikten sonra korunan v2/v1 üzerinde v3 En yeni görünen geçmiş. 1 numara yeni en yeni sürümü vurgular." width="400" height="560" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> v1’i geri yüklemek yeni en yeni sürüm v3’ü oluşturur. Eski satırlar geçmişte kalır. <a href="/screenshots/version-restored-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Sınırlamalar

- Ücretsiz planda eski sürümlerin saklama süresi 7 gündür; ücretli planlarda yaş sınırı yoktur. İkisinde de çalışma alanının sürüm sayısı sınırı geçerlidir. Varsayılan en yeni 10 sürümdür; çalışma alanı yöneticisi değiştirebilir. En yeni sürüm korunur. [Adil kullanım ve saklama ilkesine](https://dosya.dev/fair-use/) bakın.
- Kayıtlı sürümler depolama kotasına dâhildir. Yeterli alan yoksa veya yükleme kuralları engelliyorsa yerine dosya yüklenemez.
- Önizleme türe bağlıdır. Geçmişin bulunması, her eski dosyanın tarayıcıda önizlenebileceğini garanti etmez.
- Kayıtlı verisi artık bulunmayan sürüm geri yüklenemez.

## Sorun giderme

**Yalnızca Ayrıntılar görünüyor.** İnceleme panelinde **Sürümler** sekmesini seçin. Bağlam menüsündeki **Sürüm geçmişi** görüntüleyiciyi açar; **Sürümler** sekmesini otomatik seçmez.

**Tek sürüm var veya eski sürüm eksik.** Doğru dosyayı açtığınızı doğrulayın; yerine dosya yüklemesinin bittiğini kontrol edin. Ayrı yüklenen dosya bu kaydın geçmişi olmayabilir. Eski sürümler saklama veya sürüm sayısı sınırıyla da kaldırılmış olabilir.

**Geri yüklenemedi.** Dosyanın mevcut ve kilitsiz olduğunu, rolünüzün değiştirmeye izin verdiğini kontrol edin. Tekrar denemeden görüntüleyiciyi yenileyin. Listeli sürüm sürekli geri yüklenemiyorsa [özel destekten](https://app.dosya.dev/support) sürüm numarası, yaklaşık zaman ve hata mesajıyla bildirin. Özel dosyaları herkese açık paylaşmayın.

## Sık sorulan sorular

### Eski sürümü seçmek dosyayı herkes için değiştirir mi?

Satırı seçmek sizin önizlemenizi değiştirir. **Geri yükle**, yeni en yeni sürüm oluşturarak çalışma alanının güncel dosyasını değiştirir.

### Geri yüklemeden önce güncel olan sürüme dönebilir miyim?

Evet, o sürüm geçmişte kaldığı sürece. Satırını bulup yeniden **Geri yükle** seçin. Her geri yükleme başka sürüm oluşturur. Saklama ve çalışma alanının sınırı geçerlidir.

### Silinen dosyayı geri yükleyebilir miyim?

Önce öğeyi geri yüklemek için [Silindi](/files/restore-deleted) kullanın. Sürüm geçmişi, mevcut dosyanın önceki kayıtlı sürümünü geri yükler.

## İlgili kılavuzlar

- [Silinen dosya ve klasörleri geri yükleyin](/files/restore-deleted)
- [Dosya ve klasör yükleyin](/uploading/files-and-folders)
- [Mevcut sürüm geçmişi eğitimini izleyin](https://dosya.dev/tutorials/use-version-history/)
