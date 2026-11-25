---
{
  "articleId": "hc-large-upload",
  "locale": "tr",
  "revision": 2,
  "title": "Boş depolama alanıyla büyük dosya yükleyin",
  "summary": "Depolama ve çalışma alanı sınırlarını kontrol edin. Büyük aktarımı açık tutun. Aslını silmeden önce tamamlanan dosyayı doğrulayın.",
  "category": "uploading",
  "articleSlug": "large-files",
  "status": "published",
  "lastReviewed": "2026-11-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/uploads.tsx, apps/web/src/components/uploads/upload-dock.tsx, apps/web/src/lib/upload-runner.ts, apps/web/src/lib/upload-limits.ts, apps/api/src/pages/api/upload/init.ts, apps/api/src/lib/upload/body-pipeline.ts, apps/api/src/lib/upload/init-gates.ts, apps/api/src/lib/upload/extension-policy.ts ve odaklı testleri üzerinden kaynak incelemesi yapıldı. Kontrollü ekran görüntüleri kurmaca yerel veri kullanır. Üretimde dosya aktarılmadı. 2026-10-23 tarihli dar kaynak kontrolünde apps/api/src/lib/upload/body-pipeline.ts incelendi. MULTIPART_THRESHOLD değerinin 50 × 1024 × 1024, PART_SIZE değerinin 10 × 1024 × 1024 bayt olduğu doğrulandı. Açıklayıcı birimler 50 MiB ve 10 MiB olarak düzeltildi. Tarayıcıda dosya başına eşzamanlı parça sayısı dört olarak korundu. Üretimde aktarım yapılmadı. 2026-11-22 tarihli kaynak kontrolü: apps/api/src/lib/upload/part-size.ts 10.000 parçaya kadar 10 MiB'lık parçalar kullanır, sonrasında parça boyutunu tam MiB adımlarla en fazla 32 MiB'a çıkarır. Bu nedenle bir dosya en fazla 10.000 × 32 MiB = 312,5 GiB olabilir; apps/api/src/pages/api/upload/init.ts daha büyük dosyaları HTTP 413 ile reddeder. 10.000 parça sınırı, depolama altyapısının belgelenmiş çok parçalı yükleme sınırıdır.",
  "related": [
    "hc-upload-files",
    "hc-upload-states",
    "hc-failed-upload",
    "hc-free-plan"
  ],
  "keywords": [
    "büyük dosya yükleme",
    "en büyük dosya boyutu",
    "kalan depolama alanı",
    "çalışma alanı yükleme sınırı",
    "çok parçalı yükleme",
    "devam edilebilir yükleme",
    "depolama kotası"
  ],
  "sourceRevision": 4,
  "sourceHash": "61cbb72813d71747bd7da2bf7aaa260df5bab58f47d6415d83d16d8087fb2129"
}
---
dosya.dev'de tek dosya boyutu plana bağlı değildir: ücretsiz ve ücretli hesaplarda aynı boyutta dosya yükleyebilirsiniz. Tek bir dosya en fazla **312,5 GiB** (yaklaşık 335 GB) olabilir. Bu sınırın altında şu sınırlardan en düşüğü geçerlidir: sahip hesabın kalan depolama alanı, çalışma alanının kalan hakkı, **Yüklenen dosya boyutu sınırı**, **Üye başına depolama alanı** veya erişim bilgisine özel sınır. Boyut uygun olsa da dosya türü ve rol kuralları dosyayı reddedebilir.

Web uygulamasında **50 MiB** üzerindeki dosya, devam edilebilen çok parçalı oturum kullanır. **10 MiB** parçalara ayrılır. Tarayıcı, **o dosyanın en fazla dört parçasını aynı anda** gönderebilir. Küçük dosyalar tek istek kullanır. Sayfa yenilenince sıfırdan başlar. Doğrulama bitene kadar asıl dosyayı değiştirmeyin ve erişilebilir tutun.

## Başlamadan önce

- [dosya.dev uygulamasında](https://app.dosya.dev) oturum açıp hedef çalışma alanını seçin. Rolünüzün oraya yükleme yapabildiğini doğrulayın.
- Kenar çubuğunun altındaki depolama göstergesini kontrol edin. Etkin çalışma alanına aittir. Alanı değiştirmek, gördüğünüz kapasiteyi değiştirir.
- Çalışma alanı sahibine veya yöneticisine **Ayarlar → Üst sınırlar** altında dosya boyutu, üye başına depolama, toplam depolama veya dosya türü sınırı olup olmadığını sorun.
- Kaynak dosyanın gösterilen boyutundan fazla boş yer bırakın. Yükleme sınırı ipucu en fazla **60 saniye** önbellekte kalır. Sunucu yüklemeyi ölçmeden önce başka sekme veya üye yer tüketebilir.
- Sonuçta **Bitti** yazana kadar sekmeyi çalışır, cihazı uyanık ve kaynak dosyayı yerinde tutun.

## Adımlar: kapasite ve çalışma alanı sınırlarını kontrol edin

1. **Doğru çalışma alanını seçin.** Kenar çubuğunun üstündeki çalışma alanı adını okuyun.
2. **Boş depolama alanını kontrol edin.** Kenar çubuğunun altındaki göstergeyi okuyun. Boş miktarı, işletim sisteminin kaynak dosya için gösterdiği boyutla karşılaştırın.
3. **Çalışma alanı kurallarını kontrol edin.** Rolünüz ilgili değişikliğe izin veriyorsa **Ayarlar → Üst sınırlar** bölümünü açın. **Yüklenen dosya boyutu sınırı**, **Üye başına depolama alanı**, **Toplam depolama alanı sınırı**, **Eşzamanlı yükleme üst sınırı**, **İzin verilen dosya türleri** ve **Engellenen dosya türleri** alanlarını inceleyin. Aksi halde çalışma alanı yöneticisinden değerleri sizin için okumasını isteyin.
4. **Uygulanan en dar sınırı kullanın.** Planda kalan yer, daha düşük çalışma alanı dosya boyutu veya üye sınırını aşmaz. Dosya plana sığsa da çalışma alanı ilkesi reddedebilir.
5. **Testte güvenli örnek seçin.** Akışı deneyebilecek kadar büyük, rahat boş yer bırakacak kadar küçük, gizli bilgi içermeyen dosya kullanın.

<figure class="help-screenshot">
  <a href="/screenshots/large-upload-hard-limits-2026-10-12.webp"><img src="/screenshots/large-upload-hard-limits-2026-10-12.webp" alt="Dosya boyutu, üye ve toplam depolama alanı, eşzamanlı yükleme ve dosya türü kurallarını gösteren dosya.dev Üst sınırlar bölümü." width="704" height="529" loading="lazy" decoding="async" /></a>
  <figcaption>Çalışma alanı, planın boş kapasitesinden daha düşük sınırlar koyabilir. Depolama göstergesini tek kısıtlama saymadan önce ilgili tüm alanları inceleyin. Değerler kurmaca yerel örneklerdir. <a href="/screenshots/large-upload-hard-limits-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Adımlar: büyük dosyayı yükleyip izleyin

1. **Yüklemeler** sayfasını açıp **Yükleme seçenekleri → Klasör** seçeneğini seçin. Dosyayı eklemeden önce hedefi doğrulayın.
2. **Dosya seç** seçeneğini seçin. Asıl dosyayı seçip onaylayın. Sayfa hem **Yüklemeye erişim** hem **Dosya yükle** rol iznini ister. Bırakma alanının yerine izin bildirimi varsa rol yöneticisi eksik izni vermelidir.
3. Dosyayı **Yükleme kuyruğu** veya sağ alttaki yükleme listesinde bulun. Etkin aktarım yüzdeyi ve aktarılan baytları gösterir. **Kuyrukta**, aktarım yuvası bekler. Başka dosya önce çalışıyor diye başarısız değildir.
4. Sekmeyi açık, cihazı uyanık tutun. Genel yükleme listesi sürerken dosya.dev web uygulamasında başka sayfaya gidebilirsiniz. Sekmeyi kapatmak veya yenilemek, tarayıcının kaynak dosyaya erişimini kesebilir.
5. Bağlantı kararsızsa **Yükleme seçenekleri → Eşzamanlı yüklemeler** ayarını düşürün. Tarayıcı **1–5** sunar. Seçiminizle çalışma alanının **Eşzamanlı yükleme üst sınırı** ayarından düşük olanı kullanır. İkinci sekme tüm sunucu yuvalarını doldurursa dosya.dev üç saniye bekleyip ilgili satırı en fazla beş kez dener. Ardından hata bırakır.
6. **Bitti** yazmasını bekleyin. %100’e yakın ilerleme tamamlanma değildir. Hizmetin dosyayı bitirip kaydetmesi gerekir.

<figure class="help-screenshot">
  <a href="/screenshots/upload-transfer-states-2026-10-12.webp"><img src="/screenshots/upload-transfer-states-2026-10-12.webp" alt="Büyük arşivin yüklendiği; diğer örneklerin Kuyrukta, Bitti, Hata, Kesintiye uğradı ve İptal edildi durumunda olduğu dosya.dev Yüklemeler sayfası." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Etkin arşiv yüzdeyi ve bayt ilerlemesini gösterir. Kuyrukta, yuva bekler. Kesintiye uğradı, asıl kaynakla kurtarma sunar. Dosya adları ve durumlar kontrollü yerel örneklerdir. <a href="/screenshots/upload-transfer-states-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Adımlar: tamamlanan dosyayı doğrulayın

1. Tam olarak ilgili satırda **Bitti** yazdığını doğrulayın.
2. Tamamlanan satırdan **Dosyayı görüntüle** veya **Klasörüne git** seçeneğini seçin.
3. **Dosyalar** sayfasında çalışma alanını, klasörü, dosya adını ve boyutu kontrol edin. Önemli veride tamamlanan dosyayı indirin veya açın. Varsa kendi sağlama toplamınızı veya uygulama düzeyinde kontrolünüzü kullanın.
4. Doğrulama başarılı olana kadar aslı tutun. Biten kuyruk satırını temizlemek, yalnızca aktarım geçmişini görünümden kaldırır. Saklanan dosyayı doğrulamaz veya silmez.

<figure class="help-screenshot">
  <a href="/screenshots/upload-completed-2026-10-10.webp"><img src="/screenshots/upload-completed-2026-10-10.webp" alt="Bitti, Dosyayı görüntüle ve Klasörüne git işlemleriyle tamamlanmış örneği gösteren dosya.dev yükleme kuyruğu." width="1160" height="460" loading="lazy" decoding="async" /></a>
  <figcaption><strong>Bitti</strong>, dosya.dev’in aktarımı tamamladığını doğrular. Aslını silmeden önce <strong>Dosyayı görüntüle</strong> veya <strong>Klasörüne git</strong> ile saklanan sonucu inceleyin. <a href="/screenshots/upload-completed-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Beklenen sonuç

Yükleme **Bitti** durumuna ulaşır. Hedefte doğru ad ve boyutla beklenen dosya bulunur. Açabilir veya indirebilirsiniz. Kullandığınız bağımsız bütünlük kontrolü aslıyla eşleşir.

Bitti durumuna geçmezse aslı tutup gösterilen durumu inceleyin. Geçen süre, dolu görünen ilerleme çubuğu veya kaybolan kuyruk satırı tamamlandığını kanıtlamaz.

## Sınırlar ve kurtarmadan beklentiler

- Tek bir dosya her planda en fazla **312,5 GiB** olabilir. Daha büyük dosyalar aktarım başlamadan `File is too large. The maximum size for a single file is 312.5 GiB.` hatasıyla reddedilir.
- Bu sınırın altında şu sınırlardan en düşüğü geçerlidir: boş depolama alanı, çalışma alanı dosya boyutu, üye başına ve toplam depolama, dosya türü kuralları ve yükleme izniniz.
- Çok parçalı oturum, sunucunun onayladığı parçaları korur. Devam et, sunucuya gelen parça numaralarını sorup eksikleri gönderir. Tek istekli yükleme, kısmi baytları kullanamaz.
- Sayfa yenilenince tarayıcı asıl dosya nesnesini artık tutmaz. **Kesintiye uğradı** satırı aslı yeniden seçmenizi isteyebilir. dosya.dev adı ve boyutu kontrol eder. Bu, içerik bütünlüğü garantisi değildir.
- Bu tarayıcıda yalnızca en yeni **50** aktarım satırı tutulur. Tamamlanmış yüklemenin kalıcı kaydı olarak kuyruk geçmişini değil, **Dosyalar** sayfasındaki hedefi kullanın.
- Tarayıcı depolaması temizlenebilir, oturumların süresi dolabilir ve çalışma alanı ilkeleri değişebilir. Aktarıma devam edilebilmesi, süresiz kurtarma garantisi değildir.
- Ücretsiz planın depolama ve aktarım hakları ayrıdır. [Ücretsiz plan haklarına](/account/free-plan-allowances) bakın. Sürekli otomasyon planlamadan önce güncel herkese açık ilkeyi kontrol edin.

## Sorun giderme

**Dosya boş alandan küçük ama reddediliyor.** Satırı şu tam ilke mesajlarıyla karşılaştırın: `File exceeds the N GB size limit for this workspace`, `You've reached your N GB per-member storage limit` veya `File type .ext is not allowed in this workspace`. Kenar çubuğundaki miktar bunları aşamaz.

**Dosya uzun süre Kuyrukta kalıyor.** Diğer etkin satırları ve **Eşzamanlı yüklemeler** ayarını kontrol edin. Satır `You have N uploads in progress. Wait for them to finish before starting more.` ile biterse kaynağı tekrar tekrar eklemek yerine diğer oturumun bitmesini bekleyin.

**Aktarım Hata gösteriyor.** Yeniden denemeden önce tam mesajı okuyun. Bağlantıyı düzeltin veya belirtilen depolama, izin, hedef ya da dosya türü sorununu çözün. Yeniden dene’ye tekrar tıklamak alan kısıtlamasını kaldırmaz.

**Yenileme sonrası aktarım Kesintiye uğradı gösteriyor.** Sağ alttaki yükleme listesini genişletin. **Devam et** seçeneğini seçip değişmemiş aslı seçin. Tam akış için [Yüklenemeyen dosyalarda sorun giderme](/troubleshooting/failed-upload) rehberine bakın.

**Aktarım %100’e ulaştı ama Bitti yazmadı.** dosya.dev isteği bitirirken sekmeyi çalışır tutun. Hata veya Kesintiye uğradı olursa o durumun adımlarını izleyin. Başka kopya başlatmadan önce Dosyalar’ı kontrol edin.

**Çalışma alanı dolmak üzere.** Gereksiz veriyi ancak sürüm, çöp kutusu ve saklama gereksinimlerini kontrol ettikten sonra silin veya kapasite ekleyin. Silmeden önce etkin alanı doğrulayın.

## Sık sorulan sorular

### En büyük dosya boyutu nedir?

Tek bir dosya en fazla **312,5 GiB** (yaklaşık 335 GB) olabilir; bu sınır ücretsiz ve ücretli planlarda aynıdır. Çalışma alanında daha düşük bir sınır veya başka bir kural yoksa, pratikte bu sınırın altındaki tek ölçüt, dosya için kullanılabilecek boş depolama alanıdır.
### Çalışma alanı sahibi daha düşük üst sınır koyabilir mi?

Evet. Sahip veya yönetici, Üst sınırlar altında üye, toplam depolama, eşzamanlılık ve dosya türü kurallarıyla birlikte **Yüklenen dosya boyutu sınırı** ayarını belirleyebilir.

### Büyük yükleme sürerken uygulamaya göz atabilir miyim?

Evet. Genel yükleme listesi çalışırken web uygulamasında gezinebilirsiniz. Sekmeyi açık tutun. Kapatmak veya yenilemek, tarayıcının kaynak dosyaya erişimini kesebilir.

## İlgili rehberler

- [Dosya ve klasör yükleme](/uploading/files-and-folders)
- [Yükleme ilerlemesi ve aktarım durumları](/uploading/progress-and-states)
- [Yüklenemeyen dosyalarda sorun giderme](/troubleshooting/failed-upload)
- [Ücretsiz plan hakları](/account/free-plan-allowances)
- [Büyük yüklemeler neden başarısız olur](https://dosya.dev/blog/why-large-uploads-fail)
