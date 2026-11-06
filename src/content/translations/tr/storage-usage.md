---
{
  "articleId": "hc-storage-usage",
  "locale": "tr",
  "revision": 1,
  "title": "Depolama alanı kullanımını ve kota retlerini anlayın",
  "summary": "Etkin çalışma alanının depolama toplamını okuyun. Tutulan sürümleri ve çöp kutusunu hesaba katıp güvenli temizlik veya kapasite işlemi seçin.",
  "category": "uploading",
  "articleSlug": "storage-usage",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/dashboard.tsx, apps/web/src/components/layout/dashboard-sidebar.tsx, apps/web/src/pages/settings.tsx, apps/api/src/lib/quota.ts, apps/api/src/pages/api/workspaces/[id]/upload-limits.ts, apps/api/src/pages/api/internal/files/purge-trash.ts, apps/api/src/pages/api/internal/files/trim-versions.ts, apps/api/src/lib/plans.ts ve kota/saklama testleriyle kaynak incelemesi yapıldı. Görüntüler yalıtılmış, kurgusal 5 GB örneğidir. Üretim faturalama verilerine erişilmedi.",
  "related": [
    "hc-free-plan",
    "hc-large-upload",
    "hc-upload-files",
    "hc-version-history",
    "hc-restore-deleted"
  ],
  "keywords": [
    "depolama alanı dolu",
    "depolama alanı kullanımı",
    "kota aşıldı",
    "çöp kutusu depolama alanı",
    "sürüm depolama alanı",
    "çalışma alanı sınırı",
    "üye depolama alanı sınırı",
    "boş alan"
  ],
  "sourceRevision": 2,
  "sourceHash": "a5b149847355f531a3c404ec83c92ba1f80b5bd1c23514cba5fa01dcf7bb2523"
}
---
Depolama göstergesi etkin çalışma alanını anlatır. Sahibin kapasitesi ise sahip olduğu tüm alanların paylaştığı tek havuzdur. Sunucu yeni baytları ancak hesap havuzunda ve etkin alanda yeterli yer varsa kabul eder. **Üye başına depolama alanı** sınırı bunu daha da daraltabilir.

Tutulan her dosya sürümü tam kayıtlı boyutuyla sayılır. **Silindi** öğeleri de geri yüklenebilmeleri için kota tüketir. Otomatik çöp kutusu saklama süresi, etkin planı Ücretsiz olan sahipte **7 gün**, ücretli sahipte **30 gün** olur. Elle **Kalıcı olarak sil** işlemi kurtarma imkânını daha erken bitirir.

## Başlamadan önce

- Etkin alanın adını doğrulayın. Alan değiştirmek kenar çubuğu ve genel bakışta baktığınız rakamları değiştirir.
- Gerekebilecek her şeyin kopyasını tutun. Kalıcı silme ve dolan saklama süresi geri yüklemeyle geri alınamaz.
- Kuyruk satırını temizlemeden tam yükleme hatasını kaydedin.
- Güncel plan, ek kapasite ve haklar için **Faturalandırma** bölümünü kontrol edin. Kaynakta Ücretsiz planın yedek değeri **5 GB** olsa da size gösterileni güncel katalog ve hesaba özel kapasite hakları belirler.
- Alan ayarlarını göremiyorsanız sahip veya yöneticiye **Üst sınırlar** bölümünü sorun.

## Adımlar: etkin çalışma alanını inceleyin

1. Kenar çubuğu altında **Depolama alanı** göstergesini okuyun. Etkin alanın kullanılan ve geçerli toplam kapasitesini gösterir.
2. **Genel bakış** bölümünde **Kullanılan depolama alanı** ve **Depolama dağılımı** alanlarını bulun.
3. Açıkça **çöp kutusunda** belirtilen miktarı not edin. Silinen öğeler alan kapladığı için geri yüklenebilir kalır.
4. Kategori çubuklarını toplamla karşılaştırın. Çubuklar güncel ve çöp kutusundaki baytları türe göre gruplar. Tutulan eski sürümler toplamı mevcut adlardan tahmininizin üzerine çıkarabilir.
5. Alan ekibe aitse **Ekibin kullanımı** ve üye başına depolama ilkesini inceleyin. Havuzun tek kullanımı sizin gördüğünüz dosyalar olmayabilir.

<figure class="help-screenshot">
  <a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Kurgusal Storage review alanında 5 GB kullanım, çöp kutusunda 1 GB ve kategori çubukları gösteren dosya.dev Genel bakış sayfası." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Bu kontrollü örnek 5 GB ile doludur ve çöp kutusunda 1 GB olduğunu açıkça belirtir. Tutulan eski arşiv sürümü iki güncel dosyanın ötesindeki kullanımı açıklar. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>


## Adımlar: yüklemeyi reddeden sınırı bulun

1. **Yüklemeler → Yükleme kuyruğu** bölümünde satırın tam hatasını okuyun.
2. Plan kapasitesinin **tüm çalışma alanlarınız genelinde** kullanıldığını söylüyorsa sahip olduğunuz tüm alanları kontrol edin. Neredeyse boş etkin alan bile başka yerdeki hesap kullanımı yüzünden engellenebilir.
3. **Bu çalışma alanı** ve depolama sınırı belirtiliyorsa sahip veya yöneticiden **Ayarlar → Üst sınırlar → Toplam depolama alanı sınırı** ayarını incelemesini isteyin.
4. Üye sınırı belirtiliyorsa **Üye başına depolama alanı** ayarını ve tutulan veriyi hangi üyenin yüklediğini inceleyin.
5. Azami boyut veya engelli tür belirtiliyorsa depolama temizliği bu ayrı ilkeyi çözmez. Belirtilen kurala uyun.
6. İlgili sınırı düzelttikten sonra asıl dosya hâlâ mevcutken hatalı satırı bir kez yeniden deneyin.

<figure class="help-screenshot">
  <a href="/screenshots/storage-quota-error-2026-10-12.webp"><img src="/screenshots/storage-quota-error-2026-10-12.webp" alt="Dolu 5 GB hesapta kurgusal new-export ZIP için hesap genelindeki tam depolama reddini gösteren dosya.dev Yükleme kuyruğu." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Hata hesap genelindeki sınırı belirtir: <strong>tüm çalışma alanlarınızda 5 GB / 5 GB</strong>. Önerilen plan ve değerler değişebileceğinden güncel iletiyi okuyun. <a href="/screenshots/storage-quota-error-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>


## Adımlar: güvenle yer açın

1. **Önce güncel dosyaları inceleyin.** Saklama ilkenizin gerektirdiği verileri indirin veya başka şekilde koruyun.
2. **Sürüm geçmişini inceleyin.** Dosya menüsünde **Sürüm geçmişi** seçeneğini seçin. Başka pozitif sınır veya sınırsız kip ayarlanmadıkça alan varsayılan olarak **dosya başına en fazla 10 sürüm** tutar. Ücretsiz planda **7 gün** değerinden eski sürümler de temizlenmeye uygundur. En yeni sürüm hep korunur.
3. **Silindi bölümünü inceleyin.** **Dosyalar → Silindi** bölümünü açın. Normal Sil işlemi öğeleri çöp kutusuna taşımış, baytlarını boşaltmamıştır.
4. **Kalıcı silmeden önce yanlışları geri yükleyin.** Çöp kutusu baytları hesaptan düşmediğinden geri yükleme ek kota istemez.
5. **Yalnızca doğrulanmış öğeleri kalıcı silin.** Hemen kaldırmak istediğiniz seçili çöp kutusu öğelerinde **Kalıcı olarak sil** seçeneğini kullanın. Tutulan sürümler silinir, ölçülen baytları boşalır. dosya.dev üzerinden geri alınamaz.
6. Temizlik tamamlanınca rakamları yenileyin. İlke veriyi tutmayı gerektiriyorsa silmek yerine kapasite ekleyin veya sahibin daha dar çalışma alanı tahsisini değiştirmesini isteyin.

<figure class="help-screenshot">
  <a href="/screenshots/file-versions-2026-10-10.webp"><img src="/screenshots/file-versions-2026-10-10.webp" alt="Örnek dosyanın tutulan sürümlerini, sürüm numaraları, boyutları ve işlemleriyle listeleyen dosya.dev Sürüm geçmişi penceresi." width="400" height="560" loading="lazy" decoding="async" /></a>
  <figcaption>Temizlikten önce tutulan sürümleri inceleyin. En yeni dosya ve hâlâ ilke kapsamındaki tüm eski sürümler depolama alanı tüketir. <a href="/screenshots/file-versions-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>


## Beklenen sonuç

Etkin alanın güncel dosyalarını, tutulan sürümlerini ve çöp kutusunu depolama toplamıyla bağdaştırabilirsiniz. Ardından yüklemeyi hesap kapasitesi, alan sınırı, üye sınırı veya başka dosya ilkesinin engellediğini belirlersiniz.

Başarılı kalıcı silme veya kapasite değişikliği ilgili boş kapasiteyi artırır; izinli yükleme başlayabilir. Normal indirme, mevcut dosyayı okurken yeni bayt eklemediğinden yükleme engelliyken kullanılabilir kalabilir.

## Sınırlar ve hesaplama davranışı

- Sahibin plan kapasitesi sahip olduğu alanların tümünde ortaktır. Açık alan sınırı o alanı daha da sınırlar. Ek plan kapasitesi oluşturmaz veya diğer alanlardan bayt ayırmaz.
- Tutulan her sürüm sayılır. Yeni sürüm yüklemek önceki sürümden yalnızca farkı değil, yeni sürümün tam boyutunu ekler.
- Çöp kutusundaki dosya ve klasörler kalıcı silinene kadar sayılır. Böylece arada kapasite kullanılsa bile geri yükleme ek alan istemez.
- Zamanlanmış saklama işi Ücretsiz planda 7 günden eski sürümleri kaldırırken en yeniyi korur. Çöp kutusu Ücretsiz planda 7, ücretli planda 30 gün sonra temizlenmeye uygun olur. Günlük iş tam dakikada silme sözü vermez.
- Alan depolama ipuçları ve kota satırları **60 saniyeye** kadar önbellekte kalabilir. Silme bitince yenileyin; bu aralıkta yinelenen temizlik başlatmayın.
- Önbellekteki önizleme ve aktarım parçaları uygulama ayrıntısıdır. Yalnızca yerel dosya adlarından tahmin etmek yerine ürünün rakamını ve tam reddi kullanın.
- Depolama kapasitesi günlük aktarım veya istek sınırından ayrıdır. Ücretsiz protokol ve paylaşım bağlantısı sınırları alan dolu demeden aktarımı duraklatabilir.

## Sorun giderme

**Genel bakış toplamı güncel dosyalardan büyük.** Tutulan sürümleri, Silindi bölümünü, diğer ekip üyelerini ve dosya kategorilerini kontrol edin. Eski sürümler ve çöp kutusu, ana güncel listede görünmeyen baytları açıklayabilir.

**Dosyaları sildim ama kullanım düşmedi.** Normal **Sil**, hâlâ sayıldıkları Silindi bölümüne taşır. **Kalıcı olarak sil** işlemini yalnızca doğrulamadan sonra kullanın. Sayacın eski olduğunu varsaymadan kota önbelleği süresini bekleyin.

**Etkin alan boş ama hata tüm alanları söylüyor.** Sahibin planı sahip olduğu alanlarda paylaşılır. Bu alanlara geçip depolama kullanımını, sürümleri ve çöp kutusunu inceleyin.

**İndirebiliyorum ama yükleyemiyorum.** İndirme mevcut nesneyi okur. Yükleme yeni kapasiteye ve alan ilkesi kontrollerine ihtiyaç duyar. Sınır koşulunu öğrenmek için yükleme reddini okuyun.

**Dosya görünen boş alandan küçük ama reddediliyor.** Hesap genelindeki boş kapasiteyi, alan toplam sınırını, üye başına depolamayı, azami boyutu ve tür kurallarını kontrol edin. Geçerli en küçük boş kapasite belirleyicidir.

**Kalıcı silme bitti ama değer hâlâ yanlış.** İşlem tamamlanınca bir kez yenileyip etkin alanı doğrulayın. Saati, alanı, silinen öğeleri ve mevcut rakamları kaydedin. Özel dosya içeriği göndermeden [destekle iletişime geçin](/troubleshooting/contact-support).

**Ret, alanın sınırı olduğunu söylüyor.** Tam biçimi: `This workspace has a N GB storage limit and this doesn't fit.` Sahip veya **Toplam depolama alanı sınırını değiştir** izni olan rol bu değeri yalnızca sahibin ayrılmamış kapasitesi içinde artırabilir.

**İleti tüm çalışma alanlarınızı belirtiyor.** Bu ifade sahibin hesap havuzunu tanımlar. Etkin alandan veri silmek yardımcıdır. Ancak diğer alanlardaki baytlar, sürümleri ve Silindi bölümü de aynı kapasiteyi tüketir.

## Sık sorulan sorular

### Eski sürümler depolama alanına sayılır mı?

Evet. Tutulan her sürüm, sürüm temizliğiyle veya dosyanın kalıcı silinmesiyle kaldırılana kadar tam kayıtlı boyutuyla sayılır.

### Silinen dosyalar depolama alanına sayılır mı?

Silindi bölümünde kaldıkları sürece evet. Yetkili işlem veya geçerli saklama süreci öğeleri kalıcı olarak silince baytları boşalır.

### Dosya indirebiliyorken neden yenisini yükleyemiyorum?

İndirme zaten saklanan veriyi okur. Yükleme bayt ekler. Hesap, alan, üye veya dosya ilkesi aşılacaksa reddedilir.

### Silinen dosyayı geri yüklemek boş alan ister mi?

Geri yükleme ek depolama alanı ayırmayı gerektirmez. Dosya çöp kutusunda silinmiş durumdayken sayılmaya devam etmiştir.

### Silinen veri ne zaman sayılmayı bırakır?

Yetkili kalıcı silme ölçülen kullanımı güncelleyince hemen veya zamanlanmış saklama işi uygun öğeyi silince. Yalnızca Silindi bölümüne taşımak sayıyı azaltmaz.

## İlgili rehberler

- [Ücretsiz plan sınırlarını anlayın](/account/free-plan-allowances)
- [Boş alanla büyük dosyaları yükleyin](/uploading/large-files)
- [Dosya ve klasör yükleyin](/uploading/files-and-folders)
- [Sürüm geçmişini kullanın](/files/version-history)
- [Silinen dosya veya klasörü geri yükleyin](/files/restore-deleted)
