---
{
  "articleId": "hc-upload-states",
  "locale": "tr",
  "revision": 1,
  "title": "Yükleme ilerlemesini ve aktarım durumlarını anlayın",
  "summary": "Kuyrukta, Yükleniyor, Bitti, Hata, Kesintiye uğradı ve İptal edildi durumlarını okuyup geçerli aktarıma uygun işlemi seçin.",
  "category": "uploading",
  "articleSlug": "progress-and-states",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/lib/upload-types.ts, apps/web/src/stores/uploads.ts, apps/web/src/lib/upload-scheduler.ts, apps/web/src/lib/upload-runner.ts, apps/web/src/lib/upload-persistence.ts, apps/web/src/lib/upload-concurrency.ts, apps/web/src/components/uploads/upload-dock.tsx ve apps/web/src/pages/uploads.tsx üzerinden yerel kaynaklar incelendi. Altı web durumu, tam etiketler ve satır işlemleri, bayt ağırlıklı etkin ilerleme, üç dosyalık varsayılan ve kişinin ayarlayabildiği beş dosyalık üst sınır, çalışma alanı sınırına düşürme, üç saniyelik eşzamanlılık beklemesi, Tamamlananları temizle davranışı ve yenilemede kayıtları geri yükleme doğrulandı. Mevcut iki görsel incelendi. Görsel değişmedi.",
  "related": [
    "hc-upload-files",
    "hc-large-upload",
    "hc-failed-upload",
    "hc-cancel-upload"
  ],
  "keywords": [
    "yükleme ilerlemesi",
    "yükleme durumu",
    "kuyruktaki yükleme",
    "yükleniyor",
    "Bitti",
    "Hata",
    "Kesintiye uğradı",
    "İptal edildi",
    "Devam et",
    "Yeniden dene"
  ],
  "sourceRevision": 2,
  "sourceHash": "1c4239a40a93b30e538e4305a4c5319d65bcd7aaacf9310d77f6cd5d0e2dd2c1"
}
---
Ne yapacağınızı yüklemenin geçerli durumuna göre belirleyin. **Kuyrukta** aktarım sırası bekler, **Yükleniyor** veri taşır, **Bitti** tamamlanmıştır, **Hata** nedeni düzeltilmelidir, **Kesintiye uğradı** ilk kaynağın yeniden seçilmesini ister, **İptal edildi** ise bilerek durdurulmuştur.

Güncel dosya.dev web kuyruğunda yenileme veya benzeri kesintide tarayıcı kaynağını kaybeden aktarım için “Duraklatıldı” değil **Kesintiye uğradı** kullanılır. Uygulamanızın gösterdiği etiket ve işlemi izleyin. Masaüstü veya mobil aktarım kontrolleri farklı olabilir.

## Başlamadan önce

- Etkin çalışma alanında **Yüklemeler** sayfasını açın. Sağ alttaki küçük yükleme listesi kapalıysa genişletin.
- Tam dosya adını ve hedefi belirleyin. Benzer adlar ayrı denemeler olabilir.
- Dosyalar’da **Bitti** sonucunu doğrulayana kadar kaynağı hazır ve değişmeden tutun.
- İletisini kaydedip hedefi kontrol etmeden hatalı, kesintiye uğramış veya iptal edilmiş satırı temizlemeyin.

## Adımlar: geçerli durumu okuyun

1. **Yükleme kuyruğu** altında veya sağ alttaki yükleme listesinde dosyayı bulun.
2. **Kuyrukta**, **Yükleniyor**, **Bitti**, **Hata**, **Kesintiye uğradı** veya **İptal edildi** durumunu aşağıdaki tabloyla eşleyin.
3. Adı, aktarılan baytları, yüzdeyi ve iletiyi birlikte okuyun. **Yükleniyor 1/6 · %43** gibi panel başlıklarında yüzde, etkin öğelerin baytları üzerinden hesaplanır. Tüm satırların basit ortalaması değildir.
4. Yalnızca o satırın işlemini kullanın: bekleme, İptal, Yeniden dene, Devam et, Dosyayı görüntüle veya Klasörüne git.
5. Kurtarma işleminden sonra **Bitti** durumunu bekleyip kaydedilen dosyayı inceleyin.

| Web durumu | Anlamı | Uygun işlem |
| --- | --- | --- |
| **Kuyrukta** | Öğenin zamanlayıcıyı, aktarım sırasını veya geçici eşzamanlılık beklemesini beklemesi. | Sekmeyi açık tutup etkin satırların bitmesini bekleyin. |
| **Yükleniyor** | dosya.dev dosyayı aktarıyor. İş sürerken yüzde, bayt ve hız değişebilir. | Sekmeyi ve cihazı çalışır tutun. Yalnızca bu denemeyi durdurmak istiyorsanız iptal edin. |
| **Bitti** | Hizmet bu yüklemeyi tamamladı. | **Dosyayı görüntüle** veya **Klasörüne git** kullanıp hedef kopyayı doğrulayın. |
| **Hata** | Deneme belirtilen nedenle tamamlanamadı. | Nedeni okuyup düzeltin. Kaynak hazırsa **Yeniden dene** kullanın. |
| **Kesintiye uğradı** | Korunan satırın tarayıcı kaynağına doğrudan erişimi yoktur. Sıklıkla yenilemeden sonra olur. | **Devam et** seçip değişmemiş ilk dosyayı yeniden seçin. |
| **İptal edildi** | Bir kişi denemeyi durdurdu ve tarayıcı kaynak başvurusunu bıraktı. | Tamamlanmış kopyayı Dosyalar’da kontrol edin. Hâlâ gerekiyorsa yeni satır başlatın. |

<figure class="help-screenshot">
  <a href="/screenshots/upload-transfer-states-2026-10-12.webp"><img src="/screenshots/upload-transfer-states-2026-10-12.webp" alt="Yükleniyor, Kuyrukta, Bitti, Hata, Kesintiye uğradı ve İptal edildi durumlarının kurgusal örneklerini gösteren dosya.dev Dosya yükle sayfası." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Güncel web arayüzü altı durumu ayırır. Yeniden dene, Devam et veya İptal kullanmadan önce dosyanın adını ve iletisini okuyun. Görseldeki tüm örnekler kontrollü yerel test verileridir. <a href="/screenshots/upload-transfer-states-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Adımlar: çalışan dosya grubunu izleyin

1. Baytları veya yüzdesi ilerleyen **Yükleniyor** durumundaki satırları çalışır bırakın.
2. **Kuyrukta** satırları etkin işlerin arkasında beklesin. **Yükleme seçenekleri → Eşzamanlı yüklemeler** varsayılanı 3’tür. 1–5 sunar ve çalışma alanı sınırı daha düşükse otomatik düşürülür.
3. dosya.dev içinde başka sayfaya geçebilirsiniz. Sağ alttaki yükleme listesi kalır. Sekmeyi açık tutun ve etkin iş sırasında yenilemeyin.
4. Sunucu çalışma alanında zaten yükleme sürdüğünü söylerse web kuyruğu hata göstermeden önce 3 saniye bekleyip en fazla beş kez dener. Bu kontrollü beklemede satırı kuyrukta bırakın.
5. Bir satır **Hata** olursa kendi iletisini okuyun. Diğer dosyalar devam edebilir, otomatik yeniden başlatılmamalıdır.
6. Yenilemeden sonra satır **Kesintiye uğradı** kalırsa **Devam et** seçip cihazdan aynı ad ve boyuttaki dosyayı seçin. Bu kontrol kaynağı bulmaya yardımcı olur ama içeriğin aynı olduğunu kanıtlamaz.
7. Gereken her satır **Bitti** olana veya açıkça anlaşılan istisnası bulunana kadar bekleyin.

## Adımlar: tamamlanmayı doğrulayın

1. Bitti satırının yanındaki **Dosyayı görüntüle** veya klasörü için **Klasörüne git** seçin.
2. **Dosyalar** içinde etkin çalışma alanını, klasörü, dosya adını ve boyutu kontrol edin.
3. **Bitti** durumundaki dosyayı açın veya indirip iş akışınızın gerektirdiği bütünlük kontrolünü yapın.
4. **Tamamlananları temizle** yalnızca doğrulamadan sonra kullanın. Kuyruk geçmişini düzenler, yüklenen dosyaları kaldırmaz.

<figure class="help-screenshot">
  <a href="/screenshots/upload-completed-2026-10-10.webp"><img src="/screenshots/upload-completed-2026-10-10.webp" alt="Dosyayı görüntüle ve Klasörüne git doğrulama işlemleriyle Bitti işaretli dosya.dev Yükleme kuyruğu satırı." width="1160" height="460" loading="lazy" decoding="async" /></a>
  <figcaption><strong>Bitti</strong>, beklenen aktarım sonucudur. Satırı temizlemeden önce hedef işlemleriyle kaydedilmiş gerçek dosyayı kontrol edin. <a href="/screenshots/upload-completed-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Beklenen sonuç

Dosyanın beklediğini, aktarıldığını, tamamlandığını, hata verdiğini, kurtarılabildiğini veya bilerek durdurulduğunu ayırt edebilirsiniz. Tüm grubu yeniden başlatmak yerine etkilenen satırın işlemini kullanıp Bitti öğesini hedefinde doğrularsınız.

## İlerleme göstergesinin sınırları

- İlerleme geçerli aktarım denemesini bildirir. Hedef dosyayı kontrol etmenin yerini tutmaz.
- Yüzde, aktarılan bayt ve hız farklı aralıklarla güncellenebilir. Sayının kısa süre durması tek başına hata kanıtı değildir.
- Grup başlığı birden fazla dosyayı özetler. Bir etkin yükleme gösterirken başka satır kuyrukta, tamamlanmış veya hatalı olabilir.
- Tarayıcı kuyruk geçmişi en yeni en fazla 50 satırı tutar. **Tamamlananları temizle**, tamamlanmış, hatalı ve iptal edilmiş satırları kaldırır. Kuyruktakiler, yüklenmekte olanlar ve kesintiye uğramışlar kalır.
- Web, masaüstü ve mobil uygulamaların düzeni veya etiketleri farklı olabilir. Bu adımlar güncel web uygulamasını anlatır.

## Sorunları giderin

**Diğerleri bitse de dosya Kuyrukta kalıyor.** Tüm etkin satırları ve çalışma alanının eşzamanlılık sınırını kontrol edin. Geçici eşzamanlılık reddi öğeyi çalışabilir kuyruğun dışında 3 saniye tutabilir. Beş kontrollü deneme de çalışmazsa satır Hata olur.

**Yüzde ilerlemiyor.** Bayt veya hızın değiştiğini ve bağlantının bulunduğunu kontrol edin. Etkin isteğe geçerli parçasını bitirmesi için zaman tanıyın. Satır Hata olursa yinelenen yükleme eklemek yerine iletiyi inceleyin.

**Sayfada Hata yazıyor.** Belirtilen ağ, depolama alanı, izin, hedef veya dosya türü nedenini çözüp Yeniden dene seçin. [Başarısız yükleme sorunlarını giderin](/troubleshooting/failed-upload).

**Sayfada Kesintiye uğradı yazıyor.** Sağ alttaki yükleme listesini genişletip Devam et seçin. Değişmemiş ilk dosyayı yeniden seçin. [Ağ kurtarma ayrıntıları](/uploading/upload-resume-after-network), dosya.dev’in önceki parçaları ne zaman kullanabildiğini ve ne zaman yeniden başladığını açıklar.

**Sayfada İptal edildi yazıyor ama dosya hâlâ gerekli.** Önce Dosyalar’ı kontrol edin. Tamamlanmış kopya yoksa kaynağı yeni yükleme olarak tekrar ekleyin. İptal edilmiş denemede Devam et işlemi yoktur.

**Satır Bitti diyor ama dosyayı bulamıyorum.** O satırın **Dosyayı görüntüle** veya **Klasörüne git** işlemini kullanıp çalışma alanını doğrulayın. Yükleme, deneme eklendiğinde seçili olan hedefi korur. Sonraki klasör değişikliği yeni öğeleri etkiler.

## Sık sorulan sorular

### Yükleme sürerken başka dosya.dev sayfasını kullanabilir miyim?

Evet. Web uygulamasında gezinirken genel yükleme listesi devam edebilir. Tarayıcı sekmesini açık, cihazı uyanık tutun.

### Başka dosya tamamlanmış görünürken neden bir yükleme bekliyor?

Önceki istek hâlâ sırasını serbest bırakıyor olabilir. Başka öğe etkin olabilir veya çalışma alanı daha düşük eşzamanlılık sınırı uygulayabilir. Kuyruktaki öğeyi takılmış saymadan tüm satırları inceleyip kısa geçişi bekleyin.

### Kesintiye uğradı ile İptal edildi aynı mı?

Hayır. Kesintiye uğradı, ilk kaynağı yeniden seçtikten sonra **Devam et** sunabilir. İptal edildi bilerek durdurmayı kaydeder. Tamamlanmış kopya yoksa yeni yükleme başlatın.

## İlgili kılavuzlar

- [Dosya ve klasör yükleyin](/uploading/files-and-folders)
- [Mevcut depolama alanıyla büyük dosya yükleyin](/uploading/large-files)
- [Başarısız yükleme sorunlarını giderin](/troubleshooting/failed-upload)
- [Yüklemeyi güvenle iptal edin](/uploading/cancel-upload)
