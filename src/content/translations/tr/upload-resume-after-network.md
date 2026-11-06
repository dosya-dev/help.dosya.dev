---
{
  "articleId": "hc-upload-resume-after-network",
  "locale": "tr",
  "revision": 1,
  "title": "Ağ kesintisinden sonra yüklemeyi sürdürün",
  "summary": "Ağda kesilen bulut yüklemesini aynı sekmede yeniden deneyerek veya tarayıcı yenilemesinden sonra ilk kaynağını yeniden seçerek kurtarın.",
  "category": "uploading",
  "articleSlug": "upload-resume-after-network",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/lib/upload-runner.ts, apps/web/src/lib/upload-persistence.ts, apps/web/src/stores/uploads.ts, apps/web/src/components/uploads/upload-dock.tsx, apps/web/src/lib/upload-runner.test.ts, apps/web/src/lib/upload-persistence.test.ts, apps/api/src/lib/upload/body-pipeline.ts ve apps/api/src/pages/api/upload/[sessionId]/status.ts üzerinden yerel kaynaklar incelendi. Ağ hatası, yenilemede Hata durumunu koruma, kuyruktaki/yüklenen satırı Kesintiye uğradı yapma, File nesnesi yokken Tüm yüklenemeyenleri yeniden dene geçişi, tam ad/boyutla Devam et doğrulaması, 50 MiB çok parçalı yükleme eşiği, 10 MiB parçaları yeniden kullanma, tek isteği yeniden başlatma, dosya kısayolsuz tamamlanmış oturum satırları ve iptal edilen öğeler doğrulandı. Mevcut hata görseli incelendi. Görsel değişmedi.",
  "related": [
    "hc-failed-upload",
    "hc-upload-recover-after-refresh",
    "hc-cancel-upload"
  ],
  "keywords": [
    "ağ kesintisinden sonra yüklemeyi sürdürme",
    "başarısız bulut yüklemesini yeniden deneme",
    "ağda kesilen dosya yüklemesi",
    "dosya.dev yükleme kuyruğu"
  ],
  "sourceRevision": 5,
  "sourceHash": "84323685f19f91a038267a3cb695ce4c6f14f4d94767fda2ff61de9da68c803c"
}
---
Başarısız aktarım **Hata** satırının altında **Ağ hatası oluştu.** gösterebilir. Aynı sekme kaynağı tutuyorsa **Yeniden dene** o satırı yeniden kuyruğa alır. Yenileme **Hata** satırını korur ama dosya baytlarını kaldırır. **Tüm yüklenemeyenleri yeniden dene** ile **Kesintiye uğradı** yapıp **Devam et** ile kaynağı yeniden seçin. Yenilenirken **Kuyrukta** veya **Yükleniyor** olan satır hemen **Kesintiye uğradı** olur.

## Başlamadan önce

- İlk dosyayı aynı ad ve boyutta tutun. Devam et farklı seçimi **Dosya eşleşmiyor (adı veya boyutu farklı).** ile reddeder.
- Devam etmeden satırın çalışma alanını ve hedefini doğrulayın. Yeniden dene yüklemeyi o anda açık klasöre taşımaz.
- İşlem seçmeden kararlı bağlantıyı geri getirin. Tekrarlanan denemeler kullanılamayan ağı düzeltemez.

## Adımlar: ağ kesintisinden sonra yüklemeyi sürdürün

1. **Yüklemeler** bölümünü açın veya sağ alttaki yükleme listesini genişletin.
2. Hatalı satırı ad, boyut, çalışma alanı ve hedefle eşleyin. Değişiklikten önce hatayı kaydedin.
3. Bağlantıyı geri getirip sıradan sayfa isteğiyle **Ağ hatası oluştu.** durumunun bittiğini doğrulayın.
4. Sekme açık kaldıysa ve **Hata** satırındaki **Yeniden dene** etkinse seçin. dosya.dev eski hatayı temizleyip aynı öğeyi **Kuyrukta** yapar.
5. Yenilemeden sonra başarısız satırın **Hata** kalmasını ve Yeniden dene kapalı olmasını bekleyin. Her hatalı satırı inceleyip **Tüm yüklenemeyenleri yeniden dene** seçeneğini seçin. Kaynağı korunmamış satırlar **Kesintiye uğradı** olur ve önceki hatalarını başvuru için tutar.
6. Etkilenen **Kesintiye uğradı** satırında **Devam et** seçeneğini seçip değişmemiş ilk dosyayı seçin ve seçiciyi onaylayın. Yenilenirken Kuyrukta veya Yükleniyor olan satır bu adımdan başlayabilir. Geri yükleme onu zaten Kesintiye uğradı yapmıştır.
7. Satırın **Kuyrukta** veya **Yükleniyor** olmasını izleyin. **Bitti** durumunu bekleyip kaydedilen sonucu **Dosyayı görüntüle** veya **Klasörüne git** ile inceleyin.

<figure class="help-screenshot"><a href="/screenshots/upload-error-retry-2026-10-11.webp"><img src="/screenshots/upload-error-retry-2026-10-11.webp" alt="Ağ hatası oluştu. sonrası recovery-example.txt dosyası Hata durumunda, satırda Yeniden dene kullanılabilir dosya.dev Dosya yükle sayfası." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption><strong>Ağ hatası oluştu.</strong> etkilenen dosyanın altında görünür. Bağlantıyı geri getirip o satırda <strong>Yeniden dene</strong> seçin. <a href="/screenshots/upload-error-retry-2026-10-11.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Önce tek etkilenen öğeyi deneyin. **Tüm yüklenemeyenleri yeniden dene** yalnızca dosyası bu sekmede hâlâ bulunan satırları yeniden kuyruğa alır. Yenilenmiş satırlar yeniden seçebilmeniz için **Kesintiye uğradı** yapılır.

## Beklenen sonuç

İlk kuyruk satırı **Bitti** olur ve ilk hedefte bir dosya görünür. 50 MiB üstü dosya 10 MiB parçalarla çok parçalı aktarılır. Sunucunun hâlâ yüklenmiş bildirdiği parçaları yeniden kullanabilir. 50 MiB veya altı dosya, yeniden seçimden sonra tek isteğini sıfırdan başlatır.

Sunucu sürdürülen oturumun zaten tamamlandığını bildirirse satır tekrar yüklemeden **Bitti** olur. Kurtarılan satırın doğrudan **Dosyayı görüntüle** veya **Klasörüne git** kısayolu olmayabilir. **Dosyalar** bölümünü açıp kayıtlı hedefi kendiniz doğrulayın.

## Sınırlar ve önemli ayrıntılar

- Yeniden dene aynı kuyruk öğesini sürdürür. Ana alana dosya bırakmak başka öğe oluşturur ve yinelenen yükleme veya ad çakışması doğurabilir.
- 50 MiB üstü dosyalar 10 MiB parçalar kullanır. Sunucunun hâlâ bildirdiği parçalardan sürebilir. Devam et, tarayıcıdaki yüzde yerine sunucu durumunu okur.
- 50 MiB veya altı dosya tek istek kullanır. Kullanılabilir parça sınırı yoktur. Sürdürme o isteği sıfırdan başlatır.
- Devam et seçimde yalnızca ad ve boyutu doğrular. Başka dosya da bunları taşıyabileceğinden kaynağı değiştirmeyin.
- Yenileme tarayıcıda en yeni en fazla 50 kuyruk kaydını korur. Yerel dosya içeriğini değil üstveriyi korur.
- dosya.dev, **Kuyrukta** veya **Yükleniyor** satırları varken kapatma/yenileme öncesi uyarır. Tarayıcı veya cihaz kapanması yine kesebilir.
- Bilerek **İptal edildi** olmuş satır sürdürülemez. Dosyalar’ı kontrol edip tamamlanmış kopya yoksa yeni yükleme başlatın.

## Sorunları giderin

**Yenilemeden sonra Yeniden dene kapalı.** Hatalı satır doğru şekilde **Hata** kalır ama tarayıcıda kaynak baytlar yoktur. **Tüm yüklenemeyenleri yeniden dene** ile **Kesintiye uğradı** yapıp **Devam et** seçin. Aynı ad ve boyuttaki ilk dosyayı yeniden seçin.

**Satır yenilemeden sonra zaten Kesintiye uğradı.** Yenilenirken Kuyrukta veya Yükleniyor durumundaydı. Doğrudan **Devam et** seçin. **Tüm yüklenemeyenleri yeniden dene** yalnızca korunan Hata satırlarının geçişi için gerekir.

**Devam et dosyanın eşleşmediğini söylüyor.** İlk adı ve tam ilk bayt boyutunu seçin. Kaynak düzenlendiyse veya değiştirildiyse kesilen satırı başvuru için tutup bilinçli yeni yükleme başlatın.

**Satır hemen tekrar hata veriyor.** Yeni iletiyi kopyalayın. Depolama alanı, uzantı, izin, hedef kilidi ve çalışma alanı sınırı hatalarında başka ağ denemesinden önce belirtilen neden düzeltilmelidir.

**Aynı dosya için iki satır var.** İkisini de tekrar denemeyin. Kopyalardan herhangi birinin Dosyalar’a ulaşıp ulaşmadığını kontrol edin. Gereksiz etkin denemeyi iptal edip hedefi doğru satırı koruyun.

## İlgili kılavuzlar

- [Başarısız yükleme sorununu giderin](/troubleshooting/failed-upload)
- [Tarayıcı yenilemesinden sonra yüklemeyi kurtarın](/uploading/upload-recover-after-refresh)
- [Yüklemeyi iptal edin](/uploading/cancel-upload)
