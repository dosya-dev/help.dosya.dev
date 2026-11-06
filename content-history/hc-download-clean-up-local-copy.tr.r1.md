---
{
  "articleId": "hc-download-clean-up-local-copy",
  "locale": "tr",
  "revision": 1,
  "title": "İndirilen dosyayı ortak bilgisayardan kaldırın",
  "summary": "dosya.dev bulut aslını koruyarak ortak bilgisayardaki indirilen dosyaları, çıkarılmış kopyaları ve tarayıcı izlerini silin.",
  "category": "uploading",
  "articleSlug": "download-clean-up-local-copy",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde dosya.dev indirme ve çıkış davranışı için apps/web/src/pages/files.tsx, apps/web/src/lib/archive-download.ts, apps/web/src/pages/files.download.test.tsx, apps/web/src/components/layout/profile-menu.tsx ve apps/web/src/lib/logout.ts yerel kaynakları incelendi. Yerel silme, Çöp Sepeti ve Geri Dönüşüm Kutusu adımları işletim sistemi işlemi olarak belirtildi. İndirmenin ayrı yerel veri oluşturduğu ve yerel silmenin bulut silme yolunu çağırmadığı doğrulandı. Mevcut tek dosya ekran görüntüsü incelendi; görsel değişmedi.",
  "related": [
    "hc-download-files",
    "hc-verify-downloaded-archive",
    "hc-sessions"
  ],
  "keywords": [
    "ortak bilgisayardan indirilen dosyayı kaldırma",
    "buluttan indirme sonrası yerel kopyayı silme",
    "ortak bilgisayarı temizleme",
    "indirilen dosyaları temizleme",
    "dosya.dev indirme gizliliği"
  ],
  "sourceRevision": 3,
  "sourceHash": "e95acfa449f1ee588646d9751e7be1a2ae5eeee6d027c240908df6a5b8d8311b"
}
---
Bulut dosyasını indirmek bilgisayarda ayrı kopya oluşturur. Yerel kopyayı kaldırmak dosya.dev aslını silmez. Ortak veya genel bilgisayardan ayrılmadan indirilen dosyayı, çıkarılan arşiv içeriğini ve açık tarayıcı oturumunu kontrol edin.

## Başlamadan önce

- Gizli dosyalarda güvenilir kişisel cihaz tercih edin. Genel bilgisayar, inceleyemeyeceğiniz biçimde yönetiliyor veya izleniyor olabilir.
- Tarayıcının indirme hedefini not edin. Çoğu tarayıcı **İndirmeler** klasörünü kullanır; başka klasör sorabilir veya farklı konumu hatırlayabilir.
- Yalnız gereken öğeyi indirin. Birkaç dosya.dev dosyası seçmek ZIP oluşturup hem arşivi hem çıkarılmış kopyaları bilgisayarda bırakabilir.
- Başkasının veya kurumun bilgisayarında saklama ve güvenli silme ilkesini izleyin.

## Adımlar: indirin ve yerel kopyayı belirleyin

1. dosya.dev’de doğru çalışma alanında **Dosyalar** bölümünü açın.
2. Dosyanın üç nokta menüsünden veya sağ tıkla **İndir** seçeneğini seçin.
3. Tarayıcının indirme tamamlandı bildirimini bekleyin. Aktarım bitmeden listede adının olması tam dosyanın bulunduğunu kanıtlamaz.
4. Tarayıcının indirme listesinden dosyanın bulunduğu klasörü açın. Silinecek yerel öğeyi kesin belirlemek için ad, uzantı, boyut ve değiştirilme zamanını doğrulayın.
5. ZIP indirdiyseniz hem adını hem çıkaracağınız klasörü not edin.

<figure class="help-screenshot">
  <a href="/screenshots/download-single-action-2026-10-12.webp"><img src="/screenshots/download-single-action-2026-10-12.webp" alt="Dosyalar sayfasında örnek PDF menüsü açık; Görüntüle altında İndir işlemi görünür." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>dosya.dev <strong>İndir</strong> işlemi yerel kopya oluşturur. Bu kopyayı sonradan kaldırmak bulut dosyasını kaldırmaz. <a href="/screenshots/download-single-action-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## İndirilen veriyi kaldırın

1. Dosyayı tarayıcıda, önizleme uygulamasında, belge düzenleyicisinde veya medya oynatıcısında kapatın. Açık uygulama dosyayı kilitli tutabilir.
2. İndirilen dosyayı gerçek klasöründen silin. Arşiv çıkardıysanız, tutmaya izniniz yoksa hem ZIP’i hem çıkarılmış klasörü silin.
3. Bilerek kullandığınız her **indirme hedefini** kontrol edin: Masaüstü, Belgeler, USB sürücüsü veya geçici çalışma klasörü gibi.
4. Cihaz ilkesi izin veriyorsa macOS’ta **Çöp Sepeti**, Windows’ta **Geri Dönüşüm Kutusu** içini boşaltın. Oraya taşımak geri alınabilir; yerel kopyayı hemen ortadan kaldırmaz.
5. Adı sonraki kişiye görünmesin istiyorsanız tarayıcının indirme listesinden kaydı kaldırın. Bu yalnız tarayıcı kaydını temizler; diskteki kopyaya dokunmaz.
6. Hesap menüsünden **Çıkış yap** seçeneğini seçin. Sonraki kişi geçmişten kimliği doğrulanmış sayfaya dönemesin diye tüm dosya.dev sekmelerini kapatın.
7. Denetlemediğiniz cihazda normal tarayıcı profili kullandıysanız gizlilik ayarlarından dosya.dev çerezlerini ve site verilerini temizleyin. Bu profilin oturumunu kapatır; indirilen dosyaları silmez.

## Beklenen sonuç

İndirme klasörünü yeniden açın ve bilgisayarda tam dosya adını arayın. Dosyanın, ZIP’in ve çıkarılmış klasörün olmadığını doğrulayın. Çöp Sepeti veya Geri Dönüşüm Kutusu’nu da kontrol edin. Sonra güvenilir cihazda dosya.dev’yi açıp bulut aslının doğru çalışma alanında durduğunu doğrulayın.

Tarayıcıya bağlı olarak tüm özel pencereler kapanınca özel oturum silinebilir. İndirmeler’e, başka klasöre veya bağlı sürücüye yazılan dosyalar otomatik silinmez.

## Sınırlar ve önemli ayrıntılar

- Tarayıcının indirme geçmişini temizlemek dosyayı silmekten farklıdır.
- dosya.dev’den çıkış o tarayıcının erişimini bitirir; bilgisayara kayıtlı dosyaları kaldırmaz.
- Çöp Sepeti veya Geri Dönüşüm Kutusu’nu boşaltmak normal geri yüklemeyle geri alınamaz. Yönetilen cihazın yedekleri, anlık görüntüleri veya izleme sistemleri denetiminiz dışında kopyalar tutabilir.
- Senkronize yerel klasöre indirdiyseniz başka depolama hizmeti çoktan kopyalamış olabilir. O hizmetin onaylı kaldırma akışını da izleyin.
- Bu iş için dosya.dev **Sil** işlemini kullanmayın. Bulut öğesini değiştirir; birlikte çalışanları etkileyebilir.

## Sorun giderme

**Dosya silinmiyor.** Kullanan tüm uygulama ve sekmeleri kapatın; çıkarma veya virüs taramasını bekleyip yeniden deneyin. Başka işlemin dosyayı kullandığı bildiriliyorsa temizleme yazılımı kurmak yerine cihaz yöneticisine başvurun.

**İndirilen dosyayı bulamıyorsunuz.** Tarayıcının indirme panelinde **Klasörde göster** veya karşılığını kullanın. Ayarlı indirme konumunu da kontrol edip tam adı arayın.

**Tarayıcı kaydını kaldırdınız ama dosya açılıyor.** Geçmiş kaydı ile disk dosyası ayrıdır. Finder veya Dosya Gezgini’nde bulup silin; gerekiyorsa Çöp Sepeti veya Geri Dönüşüm Kutusu’nu boşaltın.

**Ad hâlâ son öğelerde görünüyor.** Dosyayı açan uygulamayı kapatın; ilke izin veriyorsa son dosya kaydını temizleyin. Son öğe kısayolu indirilen baytlardan ayrıdır.

**Dosya senkronize klasöre kaydedildi.** Kopyayı alan hesapta o hizmetin kaldırma ve saklama akışını izleyin. Yalnız ortak bilgisayardaki yerel yer tutucuyu silmek uzak kopyayı bırakabilir.

**dosya.dev aslını yanlışlıkla sildiniz.** Yerel kopyaları değiştirmeyi bırakın ve mümkün olan en kısa sürede dosya.dev çöp kutusundan kurtarma akışını kullanın.

## İlgili kılavuzlar

- [Bir veya daha fazla dosya indirin](/uploading/download-files)
- [İndirilen arşivi doğrulayın](/uploading/verify-downloaded-archive)
- [Hesap oturumlarını inceleyip geçersiz kılın](/account/sessions)
