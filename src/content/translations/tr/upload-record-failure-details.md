---
{
  "articleId": "hc-upload-record-failure-details",
  "locale": "tr",
  "revision": 1,
  "title": "Yükleme hatası için yararlı ayrıntıları kaydedin",
  "summary": "Kuyruğu temizlemeden başarısız satırın tam hatasını, dosya adını, boyutunu, hedefini, çalışma alanını, zamanı, tarayıcı durumunu ve yeniden deneme sonucunu kaydedin.",
  "category": "uploading",
  "articleSlug": "upload-record-failure-details",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-15 tarihinde yerel kaynaklar incelendi. Bu revizyonun üretim davranışı denenmedi. Doğrulama kaynakları: apps/web/src/pages/uploads.tsx, apps/web/src/components/uploads/upload-dock.tsx, apps/web/src/lib/upload-runner.ts, apps/web/src/lib/upload-persistence.ts, apps/web/src/stores/uploads.ts. 2026-10-23 tarihli dar kaynak düzeltmesi apps/api/src/pages/api/upload/init.ts, apps/api/src/lib/upload/body-pipeline.ts, apps/web/src/lib/upload-types.ts, apps/web/src/lib/upload-runner.ts ve apps/web/src/pages/uploads.tsx üzerinden kontrol edildi. İkili tabana göre çok parçalı yükleme birimleri düzeltildi. Uygun yerlerde korunan satırın ilk hedefi yeni satırların güncel seçeneklerinden ayrıldı. Mevcut tam inceleme tarihi ve ekran görüntüleri ilk kapsamını korur. Üretimde yükleme yapılmadı.",
  "related": [
    "hc-failed-upload",
    "hc-cancel-upload"
  ],
  "keywords": [
    "yükleme hata ayrıntılarını kaydetme",
    "Yükleme kurtarma ayrıntıları",
    "dosya.dev yardım",
    "dosya yükleme"
  ],
  "sourceRevision": 6,
  "sourceHash": "8a2ddd65da2e84f5940109f4254e7792473e04ed87b136c514ef7b3e9d058cbe"
}
---
Başarısız yükleme satırı kaynak dosya adını, biçimlendirilmiş boyutu, **Hata** durumunu ve hataya yol açan sunucu veya ağ iletisini gösterir. Web arayüzü bu satırlarda istek kimliği sunmaz. Kimlik uydurmayın. Destek notuna oturum çerezi, API anahtarı, yükleme URL’si veya dosya içeriği kopyalamayın.

**Tamamlananları temizle**, **Temizle**, **Kaldır**, oturum kapatma veya yenilemeden önce kanıtı kaydedin. Kuyruk en yeni en fazla 50 satırı koruyabilir. Tarayıcı `File` nesneleri korunmaz. Kayıtlı hata yenilemeden sonra **Hata** kalır. Toplu kurtarma baytsız hataları **Kesintiye uğradı** durumuna geçirene kadar yeniden deneme kapalıdır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/upload-record-failure-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-record-failure-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-record-failure-details-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/upload-record-failure-details-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/upload-record-failure-details-help-workflow-2026-10-14.webp" alt="Başarısız satır, tam kırmızı ileti, gizli bilgileri çıkarılmış görsel ve yenileme sonrası Tüm yüklenemeyenleri yeniden dene, ardından Devam et kanıt akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Başarısız satırı ve tam hatayı koruyun. Yenilemeden sonra devam ettirilecek satır için önce <strong>Tüm yüklenemeyenleri yeniden dene</strong> ile <strong>Kesintiye uğradı</strong> durumuna geçin. <a class="workflow-map-full" href="/screenshots/upload-record-failure-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-record-failure-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-record-failure-details-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. **Yükleme kuyruğu** veya yükleme panelini genişletip hatalı satırı görünür tutun. Henüz **Tamamlananları temizle**, **Temizle** veya **Kaldır** seçmeyin.
2. **Ağ hatası oluştu.**, çalışma alanı uzantı reddi veya depolama alanı sınırı iletisi gibi tam kırmızı metni sayıları ve noktalamasıyla kopyalayın.
3. Dosya adını, görünen boyutu, satırın ilk çalışma alanı ve hedefini, saat dilimiyle yerel tarihi/zamanı ve ilerlemeden önce mi sonra mı hata verdiğini kaydedin. Güncel **Klasör** kontrolü yeni satırları etkiler. Bu satırın hedefiyle artık eşleşmeyebilir.
4. Kullanılan arayüzü dosya.dev web **Yüklemeler** sayfası olarak not edin. Tarayıcı ve işletim sistemi sürümlerini, seçimden sonra yenileme veya hesap değişimi olup olmadığını ekleyin.
5. Yalnızca başarısız satır ve hedef bağlamını gösteren görsel alın. Desteğin gerek duymadığı e-posta adreslerini veya komşu dosya adlarını gizleyin.
6. Satır baytlarını hâlâ tutuyorsa kendi **Yeniden dene** kontrolüne bir kez basıp sonucu kaydedin. Yenilemeden sonra Yeniden dene kapalıysa **Tüm yüklenemeyenleri yeniden dene** kullanmadan o durumu kaydedin. Bu işlem baytsız her **Hata** satırını **Kesintiye uğradı** yapar. Baytları duran diğer hatalı satırları yeniden kuyruğa alabilir.

<figure class="help-screenshot"><a href="/screenshots/upload-error-retry-2026-10-11.webp"><img src="/screenshots/upload-error-retry-2026-10-11.webp" alt="recovery-example.txt, 49 B boyut, Ağ hatası oluştu., Hata durumu ve kuyruk/panelde Yeniden dene içeren dosya.dev Dosya yükle sayfası." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>Bu hata görünümü yararlı kanıtları sunar: dosya, boyut, tam <strong>Ağ hatası oluştu.</strong> metni, hedef ve kullanılabilir <strong>Yeniden dene</strong> işlemi. <a href="/screenshots/upload-error-retry-2026-10-11.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Kanıt gizli bilgi açıklamadan tek başarısız işlemi belirler. Tam satır metni, kaynak üstverisi, hedef, çalışma alanı, saat dilimi, istemci ortamı ve kontrollü yeniden deneme sonucu bulunur.

Yeniden dene, **Dosya içeriği bu sekmede artık kullanılamıyor. Yüklemek için dosyayı yeniden ekleyin.** ile kapalıysa o durumu kaydedin. Baytsız her Hata satırını **Kesintiye uğradı** yapmak için **Tüm yüklenemeyenleri yeniden dene** seçeneğini seçin. Ardından o satırın **Devam et** işlemiyle aynı ad ve boyuttaki dosyayı yeniden seçin. Tek satırı Hata’dan Kesintiye uğradı durumuna geçirme yoktur. **Dosya eşleşmiyor (adı veya boyutu farklı).** için ilk satırı koruyup daha önce kullanılan tam kaynağı bulun. Satırı kaldırmak yalnızca yerel kuyruk kaydını siler. Başarıyla kaydedilmiş dosya.dev dosyasını silmez.

## İlgili kılavuzlar

- [Başarısız yükleme sorunlarını giderin](/troubleshooting/failed-upload)
- [Yüklemeyi güvenle iptal edin](/uploading/cancel-upload)
