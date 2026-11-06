---
{
  "articleId": "hc-desktop-duplicates-cleanup",
  "locale": "tr",
  "revision": 1,
  "title": "Masaüstünde yinelenen dosyaları temizleyin",
  "summary": "İncelenen yinelenen dosyaları seçin, izin ve kilit hatalarını anlayın; 500 dosyalık gruplarla bulut çöp kutusuna taşıyıp tutulanı doğrulayın.",
  "category": "desktop",
  "articleSlug": "desktop-duplicates-cleanup",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde `apps/desktop/src/renderer/pages/DuplicatesPage.tsx`, `renderer/lib/duplicates.ts` ve API `files/batch-delete.ts` ile kontroller doğrulandı. Üretimde silme yapılmadı. 2026-10-23 tarihli dar kaynak kontrolü: apps/api/src/pages/api/files/batch-delete.ts, kişisel okuma belirtecinden bağımsız olarak kendi kayıtlı kilidi olan görünür canlı dosyayı yazmadan önce reddeder. Ayrı üst klasör kontrolü kişisel klasör erişimini kabul eder. Dosya kilidini kaldırmakla geçici önizleme açmak ayrıldı. İlk tam inceleme tarihi korundu; üretimde silme yapılmadı.",
  "related": [
    "hc-file-map",
    "hc-review-duplicates"
  ],
  "keywords": [
    "masaüstü yinelenen dosya temizliği",
    "masaüstü harita, yinelenen dosyalar ve medya",
    "dosya.dev yardım",
    "masaüstü bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "5ba192a58b787d58bfe446b3d3615616516675950dd175fb51221c991ec31ca5"
}
---
Masaüstü **Yinelenen dosyalar** sayfasını yolları inceleyip tutulacak kopyayı seçtikten sonra kullanın. Silme işlemi seçili bulut dosyalarını çöp kutusuna taşır. Kalıcı silinene kadar depolama kullanımı sürer; taşınan dosyaların etkin paylaşım bağlantıları geçersiz kılınır.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-duplicates-cleanup-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-duplicates-cleanup-help-workflow-2026-10-14.webp" alt="İncelenen kopyaları seçme, tüm kopyalar uyarısını okuma ve bulut çöp kutusuna taşıma akışı." width="1200" height="675" loading="lazy" decoding="async" /></a>
  <figcaption>Seçili sayıyı ve boşaltılabilir tahmini kontrol edin. Tutulacak kopyayı koruyup Çöp kutusuna taşı işlemini onaylayın. <a href="/screenshots/desktop-duplicates-cleanup-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Başlamadan önce

- **N dosya hâlâ taranıyor** yokken incelemeyi bitirin veya sonra yeni grupların çıkabileceğini kabul edin.
- Tutulacak her kopyayı yolundan açıp iş arkadaşlarının beklediği konumda erişildiğini doğrulayın.
- **Sil** yalnız üyede `delete_any_file` veya `delete_own_files` varsa görünür. Kendi dosyası izni yalnız o üyenin yüklemelerini kapsar.
- Kilitli dosyalar, kilitli klasör içindekiler ve kilitli WordPress yedekleri tüm grubu reddettirebilir. Dosyanın kendi kilidini izinli kişi bilerek kaldırmalıdır; geçici önizleme açma silmeye izin vermez. Uygun üst klasör parolası hesabınız için açılabilir. Yeniden denemeden ilgili kısıtı çözün veya bu seçimleri kaldırın.

## Adımlar

1. Doğru çalışma alanında **Yinelenen dosyalar** bölümünü açın. Kopyaları tek tek veya **En yenisi hariç tümünü seç** ile seçip kutuları inceleyin.
2. Özette seçili baytları okuyun. Her seçili kopyanın tam boyutu toplanır; canlı kümeden çıkacak içeriğin tahminidir. Dosyalar çöpteyken kota açılmaz.
3. **Sil (N)** düğmesine basın. Başlık **N dosya çöp kutusuna taşınsın mı?**, açıklama **Dosyalar doğrudan silinmez, çöp kutusuna taşınır.** der.
4. Bir grupta tüm kopyalar seçili uyarısında **İptal** seçeneğini seçip kopya bırakın; yalnız tüm içeriği kaldırmak amaçlanıyorsa devam edin. Masaüstü tümünü seçmeye izin verir ama bu sonucu gizlemez.
5. **Çöp kutusuna taşı** düğmesine basın. İstek başına en fazla **500 dosya kimliği** sıralı gruplarla gönderilir.
6. **Çöp kutusuna taşındı** ve **N dosya çöp kutusuna taşındı.** açıklamasını bekleyin. Seçim temizlenir; Yinelenen dosyalar ve Dosyalar yenilenir.
7. Tutulanı beklenen klasörde açın. Taşınanı doğrulamak veya geri yüklemek için Silindi bölümünü kontrol edin. Yalnız çöp kaydı dururken kurtarılabilir.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Temizlikten sonra Dosyalar’a dönüp tutulan kopyayı doğrulamak için kullanılan masaüstü çalışma alanı kabuğu." width="1200" height="630" loading="lazy" decoding="async" /></a>
  <figcaption>Temizlikten sonra kalan dosyayı Dosyalar’dan doğrulayın. Kurtarmak gerekirse Silindi bölümünü kullanın. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Beklenen sonuç

İzin verilen kopyalar canlı gruptan bulut çöp kutusuna geçer; etkin paylaşım bağlantıları geçersiz kılınır. Tutulan kopya incelenen klasörde kalır. Depolama kullanımı sonraki kalıcı silmeye kadar değişmez. Onaydaki boşaltılabilir değer kotanın hemen açıldığı anlamına gelmez.

500’den fazla dosyada temizleme tek ve bölünmez işlem değildir. Her grup ayrı istektir. Sonraki hata verirse öncekiler çöpte olabilir; yenileme taşınanı gösterir. Tek istekte görünür kilitli dosya veya kapsam dışı kimlik, silmeden tüm grubu reddettirir.

## Sorun giderme

**Sil yok.** Rolünüzde iki silme izni de yoktur. Yöneticiden kopyaları kaldırmasını veya uygun rol izni vermesini isteyin.

**Silinemedi, “No delete permission” diyor.** Rolde iki silme izni de yoktur. Çalışma alanı yöneticisinden temizlemesini veya rolü değiştirmesini isteyin.

**“This file is locked and cannot be deleted” hatası.** Yalnız silme amaçlanıyorsa izinli kişiden dosyanın kendi kilidini kaldırmasını isteyin veya seçime almayın. Önizleme açmak kayıtlı modu değiştirmez, silmeye izin vermez. **This file is inside a locked folder. Unlock the folder to delete it.** için önce uygun üst klasör parolasını girin. Kişisel klasör erişimi üst klasör koşulunu sağlayabilir.

**Bildirim sayısı taşınanla uyuşmuyor.** Yalnız `delete_own_files` varsa sunucu kendi yüklemelerinizi filtreler; masaüstü açıklaması seçili dosya sayısını kullanır. Yenilenen Yinelenen dosyalar ve Dosyalar görünümlerini esas alın.

**Hatadan önce bazıları taşındı.** 500 dosyalık gruplar arasında olabilir. Yenileyin; güncel grupları Silindi ile karşılaştırıp yalnız kalan incelenmiş kopyaları yeniden deneyin.

**Her kopyayı yanlışlıkla seçtim.** Bulut çöp kutusunda duruyorsa gerekeni kalıcı silinmeden geri yükleyin. Kalıcı silme geri alınamaz; bu sayfadan kurtarılamaz.

## İlgili kılavuzlar

- [Birebir yinelenen dosyaları inceleyin](/files/review-duplicates)
- [Silinen dosyaları geri yükleyin](/files/restore-deleted)
