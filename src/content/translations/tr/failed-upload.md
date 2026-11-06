---
{
  "articleId": "hc-failed-upload",
  "locale": "tr",
  "revision": 1,
  "title": "Yüklenemeyen dosyalarda sorun giderin",
  "summary": "Yükleme hatasını okuyun. Asıl dosya sekmede mevcutsa yeniden deneyin; sayfa yenilendiyse Devam et ile dosyayı seçin. Tamamlanan kopyayı doğrulayın.",
  "category": "troubleshooting",
  "articleSlug": "failed-upload",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "Güncel Chrome web uygulaması, 2026-10-11 tarihinde yalıtılmış API/D1/R2 ile doğrulandı. Gerçek bir yükleme PUT isteği kesilerek ağ hatası oluşturuldu. Bağlantı düzeltildikten sonra yeniden denendi. Başka bir PUT bekletilirken sayfa yenilendi, eşleşmeyen dosya reddedildi ve asıl dosyayla Devam et kullanıldı. İndirilen iki 49 baytlık örnek de asıllarıyla eşleşti. Gerçek yerel ekran görüntüleri kuyruğu, paneldeki Devam et işlemini ve tamamlanan aktarımları gösterir. Çok parçalı kurtarma, tüm tarayıcılar, çalışma alanı retleri ve üretim davranışı elle denenmeyip kaynak koddan incelendi.",
  "related": [
    "hc-upload-files",
    "hc-file-request"
  ],
  "keywords": [
    "yüklenemeyen dosya",
    "takılan yükleme",
    "yeniden dene",
    "Devam et",
    "kesintiye uğradı",
    "sayfayı yenile",
    "kaynak dosya",
    "bağlantı",
    "kota",
    "izin"
  ],
  "sourceRevision": 1,
  "sourceHash": "4fb779a1532805e0d0b1638a36350938e35e742ca485deeecdd0ad221b7200f7"
}
---
**Yüklemeler → Yükleme kuyruğu** bölümünde yüklenemeyen öğenin mesajını okuyun. Belirtilen nedeni giderin. Açık sekmede asıl dosya hâlâ mevcutsa **Yeniden dene** seçeneğini seçin. Sayfa yenilendiği için yükleme kesildiyse sağ alttaki küçük yükleme listesinde **Devam et** seçeneğini kullanıp asıl dosyayı yeniden seçin. Aslını silmeden önce hedefte tamamlanan kopyayı doğrulayın.

## Başlamadan önce

- Asıl dosyayı cihazınızda tutun. Kuyrukta bir öğe veya ilerleme çubuğu olması, bulut kopyasının tamamlandığını göstermez.
- Hatanın tam metnini, yaklaşık saati, dosya adını ve hedef çalışma alanı/klasörü not edin. Kuyruktaki hata kesilmişse üzerine gelerek tamamını okuyun.
- Seçili çalışma alanını ve **Yükleme seçenekleri → Klasör** ayarını kontrol edin. Kuyruktaki öğe, ilk hedefini korur. Klasörü değiştirmek yeni yüklemeleri etkiler.
- Bu adımlar, oturum açılarak yapılan normal yüklemeler içindir. Anonim [dosya isteklerinin](/sharing/file-request) kendi geçerlilik süresi, dosya türü, boyut ve sayı kuralları vardır.
- Yeniden deneme sırasında sekmeyi açık, bilgisayarı uyanık tutun. Takılan ilerlemeyi yenilemek için sayfayı kapatmayın. Bu, kaynak dosyayı yeniden seçmenizi gerektirebilir.

## Adımlar: yüklenemeyen veya takılan dosyayı inceleyin

1. **Kenar çubuğunda Yüklemeler’i açın.** **Yükleme kuyruğu** bölümünde ilgili satırı bulun. Hata satırı nedeni ve **Yeniden dene** işlemini gösterir. Sağ alttaki küçük yükleme listesinde de ilerleme ve işlemler bulunur. Gerekirse okla genişletin.
2. **Kuyrukta, Hata ve Kesintiye uğradı durumlarını ayırt edin.** Kuyrukta, aktarım yuvalarının başka bir yükleme tarafından kullanıldığı anlamına gelebilir. Etkin aktarım bayt veya yüzde gösterir. Hata durumunda belirtilen nedeni gidermek gerekir. Sağ alttaki Kesintiye uğradı, sekmenin kaynak dosyaya yeniden ihtiyaç duyduğunu belirtir.
3. **Bağlantıyı ve hesabı kontrol edin.** Bağlantıyı düzeltip isteniyorsa oturum açın. Küçük test yüklemelerinin tümü başarısızsa [hizmet durumunu](https://status.dosya.dev) da kontrol edin. Tek öğenin yüklenememesi, hizmetin kesildiğini kanıtlamaz.
4. **Yeniden denemeden önce ret nedenini kontrol edin.** İzin veya klasör hatasında çalışma alanı sahibinden yükleme izninizi ve hedefi doğrulamasını isteyin. Depolama alanı, boyut veya dosya türü kısıtlamasında önce belirtilen sınırı düzeltin. Yeniden denemek rolü veya depolama hakkını değiştirmez.
5. **Yinelenen denemelerden kaçının.** Hedefini ve sonucunu anlayana kadar ilk hata satırını tutun. Başka bir deneme hâlâ aktarım yapıyor olabilecekken aynı büyük dosyayı tekrar tekrar eklemeyin.

<figure class="help-screenshot">
  <a href="/screenshots/upload-error-retry-2026-10-11.webp">
    <img src="/screenshots/upload-error-retry-2026-10-11.webp" alt="recovery-example.txt için Ağ hatası oluştu. mesajını, Yükleme kuyruğunda Yeniden dene ve Tüm yüklenemeyenleri yeniden dene işlemlerini gösteren sayfa." width="1160" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>Örnekte <strong>Ağ hatası oluştu.</strong> mesajı var. <strong>Yükleme kuyruğu</strong> bölümünde nedeni okuyun. Bağlantıyı düzelttikten sonra satırdaki <strong>Yeniden dene</strong> işlemini kullanın. <a href="/screenshots/upload-error-retry-2026-10-11.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Adımlar: açık sekmede yeniden deneyin

1. **Nedeni giderin.** Ağ kesintisinde önce yeniden bağlanın. Çalışma alanı reddediyorsa yeniden denemeden önce izin veya ilke sorununu çözün.
2. **Satırdaki Yeniden dene işlemini seçin.** Yükleme kuyruğunda dosya adının yanındaki **Yeniden dene** veya sağ alttaki dairesel ok işlemini kullanın.
3. **Tüm yüklenemeyenleri yeniden dene işlemini uygun olduğunda kullanın.** Bu, kaynakları sekmede mevcut olan yüklenemeyen dosyaları yeniden dener. Yenileme sonrası kalan hata satırlarını **Kesintiye uğradı** durumuna geçirir. Devam et ile asıllarını yeniden seçebilirsiniz.
4. **Bitti yazmasını bekleyin.** Tamamlanan satırdaki **Dosyayı görüntüle** veya **Klasörüne git** ile hedefi kontrol edin. Tamamlanan kopyanızı açıp beklediğiniz sürüm olduğunu doğrulayın.

Tekil Yeniden dene düğmesi kapalıysa kaynak dosya artık sekmede değildir. İpucu, dosyayı yeniden eklemeniz gerektiğini açıklar. **Tüm yüklenemeyenleri yeniden dene** ile kalan hata satırlarını panelde Kesintiye uğradı durumuna geçirip aşağıdaki Devam et adımlarını da izleyebilirsiniz. Sağ tık menüsünde Yeniden dene yazması, kaynağın hâlâ mevcut olduğunu kanıtlamaz.

## Adımlar: sayfa yenilendikten sonra devam edin

1. **Sağ alttaki yükleme listesinde Kesintiye uğradı durumunu bulun.** Sayfa yenilenince son kuyruk kayıtları korunur, tarayıcının belleğindeki dosya nesneleri korunmaz. Yükleme kuyruğunda nötr bir satır görünebilir. Sağ alttaki liste açıkça **Devam et** işlemini sunar.

<figure class="help-screenshot">
  <a href="/screenshots/upload-interrupted-resume-2026-10-11.webp">
    <img src="/screenshots/upload-interrupted-resume-2026-10-11.webp" alt="Yenileme sonrası resume-example.txt için Kesintiye uğradı durumunu ve sağ alttaki Devam et düğmesini gösteren yükleme sayfası." width="1160" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>Sağ alttaki yükleme listesinde</strong> <strong>Kesintiye uğradı → Devam et</strong> işlemini bulun. Ana kuyrukta aynı kaynak dosya seçicisi yoktur. <a href="/screenshots/upload-interrupted-resume-2026-10-11.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

2. **Devam et seçeneğini seçin.** İşletim sisteminin dosya seçicisinde cihazınızdaki asıl dosyayı seçin.
3. **Devam etmeden önce eşleşmezliği kontrol edin.** Seçilen dosyanın adı ve boyutu kuyruk kaydıyla aynı olmalıdır. Farklıysa **Dosya eşleşmiyor (adı veya boyutu farklı).** mesajı görünür. Doğru asıl dosyayı yeniden seçin. Kontrolden geçmesi için ilgisiz bir dosyanın adını değiştirmeyin.
4. **Yüklemenin bitmesini bekleyin.** Küçük, tek istekli yükleme baştan başlar. Geçerli kayıtlı oturumu olan çok parçalı yükleme, sunucuda kayıtlı parçaları yeniden kullanabilir. Devam et, her kesilen oturumun hâlâ geçerli olduğunu garanti etmez.
5. **Tamamlanan kopyayı kontrol edin.** **Bitti** durumunu bulun. Dosyayı görüntüle veya Klasörüne git işlemini kullanın. Önemli işlerde kaynağı silmeden önce hedefteki kopyanızı aslıyla karşılaştırın.

<figure class="help-screenshot">
  <a href="/screenshots/upload-recovered-2026-10-11.webp">
    <img src="/screenshots/upload-recovered-2026-10-11.webp" alt="Bitti durumundaki iki örnek dosya ile Dosyayı görüntüle ve Klasörüne git işlemlerini gösteren gerçek dosya.dev yükleme kuyruğu." width="1160" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>İki örnek aktarım da <strong>Bitti</strong> durumunda. <strong>Dosyayı görüntüle</strong> ve <strong>Klasörüne git</strong>, sonucu hedefte doğrulamanızı sağlar. <a href="/screenshots/upload-recovered-2026-10-11.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Beklenen sonuç

Yeniden denenebilen yükleme, neden giderildikten sonra tamamlanır veya inceleyebileceğiniz daha belirgin bir hata verir. Kesilen yükleme, oturum ve hedef hâlâ geçerliyse asıl dosya yeniden seçilince devam edebilir. Tamamlanan dosya doğru çalışma alanında ve klasörde görünür.

Tamamlandığını doğrulamak için gerçek hedefi de kontrol edin. %100 ilerleme, kuyruk kaydı veya hatanın kapatılması, doğru dosya ve sürümün orada bulunduğunu kanıtlamaz.

## Sınırlar ve dikkat gerektiren işlemler

- **Devam et, kimliği değil adı ve boyutu kontrol eder.** Aynı adlı ve boyutlu farklı bir dosya kontrolden geçebilir. Gerçek aslı seçin. Kurtarma sırasında düzenlenmiş dosya kullanmayın.
- Son kuyruk kayıtları bu tarayıcıda saklanır. Tarayıcı depolaması kullanılamayabilir veya temizlenebilir. Yalnızca en yeni kayıtlar tutulur. Çıkış yapınca yükleme durumu temizlenir. Başka bir tarayıcı bu listeden devam edemez.
- Kuyruktaki **Tamamlananları temizle** ve paneldeki **Temizle**, başarısız veya iptal edilmiş kayıtları da kapatır. Nedeni gidermez, başarıyı kanıtlamaz. Gereken bilgileri kaydedene kadar mesajı tutun.
- **İptal**, o aktarımı sonlandırır. Kurtarılabilen Kesintiye uğradı kaydından farklıdır. Bilerek iptal ettiyseniz ve dosya hâlâ gerekiyorsa yeni yükleme başlatın.
- Kayıtlı çok parçalı oturumun süresi dolabilir veya daha sonra reddedilebilir. Kaynak değişince, izinler kaldırılınca veya hedef kaybolunca kurtarmayı garanti etmeyin.
- Normal yükleme, Vault’un istemcide şifreleme akışından ayrıdır. Bu kuyruk kurtarma işlemleri dosyayı Vault içeriğine dönüştürmez.

## Sorun giderme

**Yeniden dene aynı hatayı veriyor.** Neden hâlâ geçerli olabilir. Mesajı, çalışma alanını, klasörü, rolü ve ilgili depolama/dosya ilkesini yeniden kontrol edin. Tekrar tıklamak ret nedenini ortadan kaldırmaz.

**İlerleme takılmış görünüyor.** Baytları, bağlantıyı ve etkin aktarım yuvalarını kontrol edin. Kuyruktaki öğe başka yüklemeyi bekliyor olabilir. Sekmeyi açık tutun. Kısıtlamaları giderdikten sonra aynı hedefte küçük, zararsız bir dosyayla test edin.

**Devam et yok.** Sağ alttaki listeyi genişletin. Eski satır yenileme sonrası Hata durumundaysa Tüm yüklenemeyenleri yeniden dene ile kaynak dosya seçimini açın. Öğe temizlenmişse, iptal edilmişse veya önceki hesaba aitse hedefte tamamlanmış kopyayı kontrol edip aslı Yüklemeler üzerinden ekleyin.

**Ad ve boyut eşleşiyor ama içerik değişmiş.** Ad/boyut kontrolünü kanıt saymayın. Varsa değişmemiş aslı kullanın. Hangisi olduğunu belirleyemiyorsanız mevcut sürümleri koruyun. Kısmi kurtarmaya güvenmeden önce özel destek alın.

**Dosya isteği aynı dosyayı reddediyor.** İsteğin kurallarını kontrol edip sahibine başvurun. Oturum açıkken yapılan çalışma alanı yüklemeleriyle alıcı isteklerinin kısıtlamaları farklıdır.

**Küçük örnek yükleniyor ama aslı yüklenmiyor.** Bu farkı, tam hatayı, yaklaşık boyutu ve türü, tarayıcı/işletim sistemi sürümlerini, saati ve hedefi bildirin. [Özel destekle](https://app.dosya.dev/support) başlayın. Oturum açamıyorsanız [desteğe başvurun](https://dosya.dev/contact/). Herkese açık sorulara parola, anahtar, özel paylaşım bağlantısı veya asıl dosyayı eklemeyin.

## Sık sorulan sorular

### Sayfayı yenilemek yüklemeyi otomatik sürdürür mü?

Hayır. Yenileme, tarayıcının belleğindeki kaynak dosyayı kaybettirir. Etkin öğe Kesintiye uğradı durumuna geçer. Devam et ile aslı seçmek gerekir.

### Yüklenemeyen her dosyayı yeniden seçmem gerekir mi?

Hayır. Dosya nesnesi açık sekmede duruyorsa Yeniden dene çalışır. Yenileme sonrası bu kaynağı aktarımda kullanmak için yeniden seçmek gerekir.

### Tamamlananları temizle bulut dosyalarını siler mi?

Hayır. Kuyruk kayıtlarını kapatır. Bulut dosyalarını silmek, Dosyalar sayfasında ayrı bir işlemdir.

### Çubuk %100 olunca asıl dosyamı silebilir miyim?

Kuyruk tamamlandı diyene, hedefteki kopyayı ve beklenen sürümü kontrol edene kadar aslı saklayın.

## İlgili rehberler

- [Dosya ve klasör yükleme](/uploading/files-and-folders)
- [Dosya isteğiyle müşterilerden dosya alma](/sharing/file-request)
- [Büyük yüklemeler neden başarısız olur](https://dosya.dev/blog/why-large-uploads-fail)
