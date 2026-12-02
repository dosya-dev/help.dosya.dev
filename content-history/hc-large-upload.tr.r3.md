---
{
  "articleId": "hc-large-upload",
  "locale": "tr",
  "revision": 3,
  "title": "Boş depolama alanıyla büyük dosya yükleyin",
  "summary": "Depolama ve çalışma alanı sınırlarını kontrol edin, aktarım bitene kadar sekmeyi açık tutun ve aslını silmeden önce yüklenen dosyayı doğrulayın.",
  "category": "uploading",
  "articleSlug": "large-files",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/uploads.tsx, apps/web/src/components/uploads/upload-dock.tsx, apps/web/src/lib/upload-runner.ts, apps/web/src/lib/upload-limits.ts, apps/api/src/pages/api/upload/init.ts, apps/api/src/lib/upload/body-pipeline.ts, apps/api/src/lib/upload/init-gates.ts, apps/api/src/lib/upload/extension-policy.ts ve odaklı testleri üzerinden kaynak incelemesi yapıldı. Kontrollü ekran görüntüleri kurmaca yerel veri kullanır. Üretimde dosya aktarılmadı. 2026-10-23 tarihli dar kaynak kontrolünde apps/api/src/lib/upload/body-pipeline.ts incelendi. MULTIPART_THRESHOLD değerinin 50 × 1024 × 1024, PART_SIZE değerinin 10 × 1024 × 1024 bayt olduğu doğrulandı. Açıklayıcı birimler 50 MiB ve 10 MiB olarak düzeltildi. Tarayıcıda dosya başına eşzamanlı parça sayısı dört olarak korundu. Üretimde aktarım yapılmadı. 2026-11-22 tarihli kaynak kontrolü: apps/api/src/lib/upload/part-size.ts parçaları 10.000 parçaya kadar 10 MiB boyutunda tutar, sonra tam MiB adımlarla en çok 32 MiB’a büyütür. Böylece bir dosya en çok 10.000 × 32 MiB = 312,5 GiB olabilir. apps/api/src/pages/api/upload/init.ts daha büyük dosyayı HTTP 413 ile reddeder. 10.000 parçalık tavan, depolama altyapısının belgelenmiş çok parçalı yükleme sınırıdır.",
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
  "sourceRevision": 5,
  "sourceHash": "06716753243d837e30f5982f697f95ee087eb34ffdfa873a9dedbe54800d34d9"
}
---
dosya.dev, plana dosya başına üst sınır eklemez: Ücretsiz ve ücretli hesaplar aynı boyutta dosya yükleyebilir. Web uygulamasında tek bir dosya **312,5 GiB** (yaklaşık 335 GB) olabilir. WebDAV farklıdır: [WebDAV aktarım rehberinde](/integrations/webdav-transfer-files) anlatıldığı gibi tek bir WebDAV yüklemesi yaklaşık 100 MB’ta durur. Bunun altında geçerli sınır, uygulanan kuralların en küçüğüdür: sahip hesabın kalan depolama alanı, çalışma alanının kalan payı, **Yüklenen dosya boyutu sınırı**, **Üye başına depolama alanı** veya erişim bilgisine özel sınır. Boyut uygun olsa da dosya türü ve rol kuralları dosyayı reddedebilir.

Web uygulamasında **50 MiB** üzerindeki dosyalar, devam ettirilebilen çok parçalı bir oturumla **10 MiB** parçalar hâlinde yüklenir. Tarayıcı **o dosyanın en fazla dört parçasını aynı anda** gönderebilir. Küçük dosyalar tek istekle gönderilir. Sayfa yenilenirse yükleme baştan başlar. Doğrulama bitene kadar asıl dosyayı değiştirmeyin ve erişilebilir bir yerde tutun.

## Başlamadan önce

- [dosya.dev uygulamasında](https://app.dosya.dev) oturum açıp hedef çalışma alanını seçin. Rolünüzün oraya yükleme yapabildiğini doğrulayın.
- Kenar çubuğunun altındaki depolama göstergesini kontrol edin. Gösterge etkin çalışma alanına aittir; çalışma alanını değiştirirseniz gördüğünüz kapasite de değişir.
- Çalışma alanı sahibine veya yöneticisine **Ayarlar → Üst sınırlar** altında dosya boyutu, üye başına depolama, toplam depolama veya dosya türü sınırı olup olmadığını sorun.
- Kaynak dosyanın gösterilen boyutundan fazla boş yer bırakın. Yükleme sınırı ipucu en fazla **60 saniye** önbellekte kalır. Sunucu yüklemeyi ölçmeden önce başka bir sekme veya üye yer kullanabilir.
- Satırda **Bitti** yazana kadar sekmeyi açık, cihazı uyanık ve kaynak dosyayı yerinde tutun.

## Adımlar: kapasite ve çalışma alanı sınırlarını kontrol edin

1. **Doğru çalışma alanını seçin.** Kenar çubuğunun üstündeki çalışma alanı adını okuyun.
2. **Boş depolama alanını kontrol edin.** Kenar çubuğunun altındaki göstergeyi okuyun. Boş miktarı, işletim sisteminin kaynak dosya için gösterdiği boyutla karşılaştırın.
3. **Çalışma alanı kurallarını kontrol edin.** Rolünüz ilgili değişikliğe izin veriyorsa **Ayarlar → Üst sınırlar** bölümünü açın. **Yüklenen dosya boyutu sınırı**, **Üye başına depolama alanı**, **Toplam depolama alanı sınırı**, **Eşzamanlı yükleme üst sınırı**, **İzin verilen dosya türleri** ve **Engellenen dosya türleri** alanlarını inceleyin. Aksi halde çalışma alanı yöneticisinden değerleri sizin için okumasını isteyin.
4. **Uygulanan en dar sınırı kullanın.** Planda boş yer olması, çalışma alanının daha düşük dosya boyutu veya üye sınırını geçersiz kılmaz. Dosya plana sığsa da çalışma alanı ilkesi reddedebilir.
5. **Testte güvenli örnek seçin.** Akışı deneyebilecek kadar büyük, rahat boş yer bırakacak kadar küçük, gizli bilgi içermeyen bir dosya kullanın.

<figure class="help-screenshot">
  <a href="/screenshots/large-upload-hard-limits-2026-10-12.webp"><img src="/screenshots/large-upload-hard-limits-2026-10-12.webp" alt="Dosya boyutu, üye ve toplam depolama alanı, eşzamanlı yükleme ve dosya türü kurallarını gösteren dosya.dev Üst sınırlar bölümü." width="704" height="529" loading="lazy" decoding="async" /></a>
  <figcaption>Çalışma alanı, planın boş kapasitesinden daha düşük sınırlar koyabilir. Depolama göstergesini tek kısıtlama saymadan önce ilgili tüm alanları inceleyin. Değerler kurmaca yerel örneklerdir. <a href="/screenshots/large-upload-hard-limits-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Adımlar: büyük dosyayı yükleyip izleyin

1. **Yüklemeler** sayfasını açıp **Yükleme seçenekleri → Klasör** seçeneğini seçin. Dosyayı eklemeden önce hedefi doğrulayın.
2. **Dosya seç** düğmesine tıklayın, asıl dosyayı seçip onaylayın. Sayfa hem **Yüklemeye erişim** hem **Dosya yükle** rol iznini ister. Bırakma alanı yerine izin uyarısı görüyorsanız eksik izni rol yöneticisinin vermesi gerekir.
3. Dosyayı **Yükleme kuyruğu** veya sağ alttaki yükleme listesinde bulun. Etkin aktarım yüzdeyi ve aktarılan baytları gösterir. **Kuyrukta** durumundaki dosya boş bir aktarım yuvası bekliyordur; önce başka bir dosyanın yüklenmesi hata olduğu anlamına gelmez.
4. Sekmeyi açık, cihazı uyanık tutun. Yükleme listesi çalışırken dosya.dev web uygulamasında başka sayfalara geçebilirsiniz. Sekmeyi kapatmak veya yenilemek, tarayıcının kaynak dosyaya erişimini kesebilir.
5. Bağlantı kararsızsa **Yükleme seçenekleri → Eşzamanlı yüklemeler** ayarını düşürün. Tarayıcı **1–5** arası seçenek sunar ve seçiminizle çalışma alanının **Eşzamanlı yükleme üst sınırı** değerinden düşük olanı kullanır. İkinci sekme tüm sunucu yuvalarını doldurursa dosya.dev üç saniye bekleyip ilgili satırı en fazla beş kez dener. Bu denemeler de başarısız olursa satır hata durumuna geçer.
6. **Bitti** yazmasını bekleyin. İlerlemenin %100’e yaklaşması yüklemenin bittiği anlamına gelmez; hizmetin dosyayı tamamlayıp kaydetmesi gerekir.

<figure class="help-screenshot">
  <a href="/screenshots/upload-transfer-states-2026-10-12.webp"><img src="/screenshots/upload-transfer-states-2026-10-12.webp" alt="Büyük arşivin yüklendiği; diğer örneklerin Kuyrukta, Bitti, Hata, Kesintiye uğradı ve İptal edildi durumunda olduğu dosya.dev Yüklemeler sayfası." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Etkin arşiv yüzdeyi ve bayt ilerlemesini gösterir. Kuyrukta durumundaki dosya yuva bekler. Kesintiye uğradı durumu, asıl dosyayı yeniden seçerek kurtarma imkânı sunar. Dosya adları ve durumlar kontrollü yerel örneklerdir. <a href="/screenshots/upload-transfer-states-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Adımlar: tamamlanan dosyayı doğrulayın

1. İlgili satırda gerçekten **Bitti** yazdığını kontrol edin.
2. Tamamlanan satırdan **Dosyayı görüntüle** veya **Klasörüne git** seçeneğini seçin.
3. **Dosyalar** sayfasında çalışma alanını, klasörü, dosya adını ve boyutu kontrol edin. Önemli verilerde tamamlanan dosyayı indirin veya açın. Varsa kendi sağlama toplamınızı veya uygulama düzeyinde kontrolünüzü kullanın.
4. Doğrulama başarılı olana kadar aslını saklayın. Biten kuyruk satırını temizlemek, yalnızca aktarım geçmişini görünümden kaldırır. Saklanan dosyayı doğrulamaz veya silmez.

<figure class="help-screenshot">
  <a href="/screenshots/upload-completed-2026-10-10.webp"><img src="/screenshots/upload-completed-2026-10-10.webp" alt="Bitti, Dosyayı görüntüle ve Klasörüne git işlemleriyle tamamlanmış örneği gösteren dosya.dev yükleme kuyruğu." width="1160" height="460" loading="lazy" decoding="async" /></a>
  <figcaption><strong>Bitti</strong>, dosya.dev’in aktarımı tamamladığını doğrular. Aslını silmeden önce <strong>Dosyayı görüntüle</strong> veya <strong>Klasörüne git</strong> ile saklanan sonucu inceleyin. <a href="/screenshots/upload-completed-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Beklenen sonuç

Yükleme **Bitti** durumuna ulaşır. Hedefte doğru ad ve boyutla beklenen dosya bulunur. Dosyayı açabilir veya indirebilirsiniz. Kullandığınız bağımsız bütünlük kontrolü aslıyla eşleşir.

Yükleme Bitti durumuna geçmezse aslını saklayın ve gösterilen durumu inceleyin. Geçen süre, dolu görünen ilerleme çubuğu veya kaybolan kuyruk satırı yüklemenin tamamlandığını kanıtlamaz.

## Sınırlar ve kurtarmadan beklentiler

- Her planda tek bir dosya en çok **312,5 GiB** olabilir. Daha büyük dosya, aktarım başlamadan `File is too large. The maximum size for a single file is 312.5 GiB.` ile reddedilir.
- Bunun altında geçerli üst sınır, ilgili kısıtlamaların en küçüğüdür: boş depolama alanı, çalışma alanının en büyük dosya boyutu, üye başına depolama, toplam çalışma alanı depolaması, dosya türü kuralları ve yükleme izniniz.
- Çok parçalı oturum, sunucunun onayladığı parçaları korur. Devam ettirme, sunucuya hangi parça numaralarının ulaştığını sorup eksikleri gönderir. Tek istekli yükleme kısmi baytları yeniden kullanamaz.
- Sayfa yenilenince tarayıcı özgün dosya nesnesini artık tutmaz. **Kesintiye uğradı** satırı özgün dosyayı yeniden seçmenizi isteyebilir. dosya.dev adı ve boyutu kontrol eder. Bu, içerik bütünlüğü garantisi değildir.
- Bu tarayıcıda yalnızca en yeni **50** aktarım satırı tutulur. Tamamlanmış yüklemenin kalıcı kaydı olarak kuyruk geçmişini değil, **Dosyalar** sayfasındaki hedefi kullanın.
- Tarayıcı depolaması temizlenebilir, oturumların süresi dolabilir ve çalışma alanı ilkeleri değişebilir. Aktarıma devam edilebilmesi süresiz kurtarma garantisi değildir.
- Ücretsiz planın depolama ve aktarım hakları ayrıdır. [Ücretsiz plan haklarına](/account/free-plan-allowances) bakın. Sürekli otomasyon planlamadan önce güncel herkese açık ilkeyi kontrol edin.

## Sorun giderme

**Dosya boş alandan küçük ama reddediliyor.** Satırı şu tam ilke mesajlarıyla karşılaştırın: `File exceeds the N GB size limit for this workspace`, `You've reached your N GB per-member storage limit` veya `File type .ext is not allowed in this workspace`. Kenar çubuğundaki boş alan bu kuralları geçersiz kılmaz.

**Dosya uzun süre Kuyrukta kalıyor.** Diğer etkin satırları ve **Eşzamanlı yüklemeler** ayarını kontrol edin. Satır `You have N uploads in progress. Wait for them to finish before starting more.` ile biterse kaynağı tekrar tekrar eklemek yerine diğer oturumun bitmesini bekleyin.

**Aktarım Hata gösteriyor.** Yeniden denemeden önce tam mesajı okuyun. Bağlantıyı düzeltin veya belirtilen depolama, izin, hedef ya da dosya türü sorununu çözün. Yeniden dene’ye tekrar tekrar tıklamak bu kısıtlamayı kaldırmaz.

**Yenileme sonrası aktarım Kesintiye uğradı gösteriyor.** Sağ alttaki yükleme listesini genişletin. **Devam et** düğmesine tıklayıp değiştirilmemiş asıl dosyayı seçin. Tam akış için [Yüklenemeyen dosyalarda sorun giderme](/troubleshooting/failed-upload) rehberine bakın.

**Aktarım %100’e ulaştı ama Bitti yazmadı.** dosya.dev isteği tamamlarken sekmeyi açık tutun. Durum Hata veya Kesintiye uğradı olursa o durumun adımlarını izleyin. Yeni bir kopya başlatmadan önce Dosyalar’ı kontrol edin.

**Çalışma alanı dolmak üzere.** Gereksiz veriyi ancak sürüm, çöp kutusu ve saklama gereksinimlerini kontrol ettikten sonra silin veya kapasite ekleyin. Silmeden önce etkin çalışma alanını doğrulayın.

## Sık sorulan sorular

### En büyük dosya boyutu nedir?

Tek bir dosya en çok **312,5 GiB** (yaklaşık 335 GB) olabilir ve bu sınır Ücretsiz ve ücretli planlarda aynıdır. Bu sınırın altında, çalışma alanı daha düşük bir sınır koymadıkça veya başka bir kural uygulanmadıkça, pratikteki sınır kullanabildiğiniz boş depolama alanıdır.

### Çalışma alanı sahibi daha düşük üst sınır koyabilir mi?

Evet. Sahip veya yönetici, Üst sınırlar altında üye, toplam depolama, eşzamanlılık ve dosya türü kurallarıyla birlikte **Yüklenen dosya boyutu sınırı** ayarını belirleyebilir.

### Büyük yükleme sürerken uygulamaya göz atabilir miyim?

Evet. Genel yükleme listesi çalışırken web uygulamasında gezinebilirsiniz. Sekmeyi açık tutun. Kapatmak veya yenilemek, tarayıcının kaynak dosyaya erişimini kesebilir.

Yüklemeden önce ve sonra sağlama toplamını karşılaştırmak için ücretsiz sağlama toplamı hesaplayıcısını kullanın: [dosya.dev’in ücretsiz tarayıcı araçları](/files/free-browser-tools).

## İlgili rehberler

- [Dosya ve klasör yükleme](/uploading/files-and-folders)
- [Yükleme ilerlemesi ve aktarım durumları](/uploading/progress-and-states)
- [Yüklenemeyen dosyalarda sorun giderme](/troubleshooting/failed-upload)
- [Ücretsiz plan hakları](/account/free-plan-allowances)
- [Büyük yüklemeler neden başarısız olur](https://dosya.dev/blog/why-large-uploads-fail)
