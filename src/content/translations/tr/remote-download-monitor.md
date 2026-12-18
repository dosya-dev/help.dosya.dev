---
{
  "articleId": "hc-remote-download-monitor",
  "locale": "tr",
  "revision": 2,
  "title": "Uzaktan indirme ilerlemesini izleyin",
  "summary": "Uzaktan indirme durumlarını, bayt ilerlemesini, hataları ve yenilemeleri okuyun. Etkin işi iptal edin veya bitmiş satırı dosyasını silmeden kaldırın.",
  "category": "integrations",
  "articleSlug": "remote-download-monitor",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/integrations/remote-download.tsx, apps/web/src/stores/remote-downloads.ts, apps/web/src/components/layout/remote-download-indicator.tsx, apps/api/src/pages/api/remote-downloads/[id].ts ve apps/api/src/lib/remote-download/durable-object.ts kaynakları yerel olarak incelendi. Üretimde iş başlatılmadı veya iptal edilmedi. 2026-12-18 tarihinde apps/api/src/lib/remote-download/daily-cap.ts içindeki plana bağlı uzaktan indirme sınırları için güncellendi.",
  "related": [
    "hc-remote-download",
    "hc-storage-usage"
  ],
  "keywords": [
    "uzaktan indirme ilerlemesi",
    "sunucu tarafı indirme durumu",
    "uzaktan dosya aktarımı iptali",
    "bulut depolama aktarım hataları"
  ],
  "sourceRevision": 6,
  "sourceHash": "892f603d8948029a9ceee8187e06c9abbd1dd395c2a481eb1a2238e7fc425a36"
}
---
Uzaktan indirme tablosu etkin alanın sunucu tarafı işlerini gösterir. Etkin satırlar `queued`, `downloading` ve `finalizing` aşamalarından geçer. Son satırlar **Tamamlandı**, **Tamamlanamadı** veya **İptal edildi** gösterir. Başarılı dosya ancak sonlandırmadan sonra oluşturulur.

<figure class="help-screenshot"><a href="/screenshots/remote-download-monitor-help-workflow-2026-10-14.webp"><img src="/screenshots/remote-download-monitor-help-workflow-2026-10-14.webp" alt="Uzaktaki dosyanın kuyruktan indirmeye ve sonlandırmaya, ardından Tamamlandı, Tamamlanamadı veya İptal edildi durumuna geçişini izleme sırası." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Durum ve aktarılan baytı birlikte kullanın. Yüzde yüz olsa da dosya kaydından önce sonlandırma sürebilir. <a href="/screenshots/remote-download-monitor-help-workflow-2026-10-14.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Durumları okuyun

- `queued` iş satırının oluştuğunu ve sunucuda çalışmayı beklediğini gösterir.
- `downloading`, `bytes done / bytes total` ve aşağı yuvarlanmış yüzde gösterir. dosya.dev geçici ağ veya kaynak hatasını yeniden denerken ilerleme durabilir.
- `finalizing` sırasında kaynak baytlarının tümü gelmiş olabilir. Kota, hedef kilitleri, kayıt ve son dosya satırı tamamlanır. %100 değerini **Tamamlandı** saymayın.
- **Tamamlandı** son boyutu gösterir, dosya kimliğini saklar. Yalnızca bu durum dosyanın dosya.dev Dosyalar içinde kaydedildiğini kanıtlar.
- **Tamamlanamadı** hata etiketini tutar, eksik nesneyi dosya diye kaydetmez.
- **İptal edildi** kalan aktarımın durduğunu, Dosyalar içinde eksik dosya kaydedilmediğini veya gösterilmediğini belirtir. Geçici nesne temizliği mümkün olduğunca yapılır. Satır tüm depolama temizleme çağrılarının başarılı olduğunu kanıtlamaz.

Uzaktan indirme sayfası açıkken etkin satır varsa **3 saniyede** bir sorgular. Kenar çubuğu göstergesi ayrı **5 saniyelik** yenileme kullanır, boyutu bilinen işleri toplar, en fazla dört ad listeler, ek etkin aktarımlar için `+N more` ekler. İki aralık da kaynak hızı veya tamamlanma süresi tahmini değildir.

## Adımlar

1. İşin gönderildiği alanda **Entegrasyonlar → Uzaktan indirme** açın.
2. **Dosya** sütununu temizlenmiş kaynak adıyla eşleştirin. İşaretçiyi kısaltılmış adın üzerine getirince gönderilen URL görünür.
3. **Durum**, **İlerleme** ve **Başlatıldı** izleyin. Yalnızca ilerleme halkası yerine aktarılan baytları toplamla karşılaştırın.
4. Durum **Tamamlandı** olunca seçili Dosyalar klasörünü açıp son adı ve bayt boyutunu doğrulayın. Ad çakışması uzantı öncesine ` (2)` gibi ek getirmiş olabilir.
5. Satır **Tamamlanamadı** olursa düzeltilmiş kaynak veya hedefle yeniden denemeden görünen nedeni kaydedin.

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="Her sunucu işi için Dosya, Durum, İlerleme, Başlatıldı ve iptal/kaldırma denetimleriyle Uzaktan indirme tablosu." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Tablo etkin aktarımları yeniler. Son durumdan sonra satırın X denetimini iptalden listeden kaldırmaya geçirir. <a href="/screenshots/remote-downloads-overview-2026-10-13.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Satırı iptal edin veya kaldırın

Etkin işte X başlığı **İndirmeyi iptal et** olur. Yalnızca işi başlatan kullanabilir. Başka üye **Only the person who started this download can remove it** alır. İptal ve tamamlanma yarışabilir. Son kayıt önce olursa yanıt işi tamamlanmış bırakır, bitmiş dosya kalır.

**Tamamlandı**, **Tamamlanamadı** veya **İptal edildi** için aynı X başlığı **Listeden kaldır** olur. Yalnızca iş satırını gizler. Bitmiş dosyayı veya saklanan iş kaydını silmez. 24 saatlik uzaktan indirme sayımından aldığı başlatmayı geri vermez. İstenmeyen bitmiş dosyayı Dosyalar içinde normal denetimlerle ayrıca silin.

Liste o alanın kaldırılmamış en yeni **50** işini döndürür. Görünümden satır kaldırma güncel arayüzde geri alınamaz. Gizlenen aktarım satırını geri yükleme denetimi yoktur.

## Hata etiketleri ve kurtarma

- **Bu adrese izin verilmiyor** veya **Doğrudan dosya bağlantısı değil** farklı genel HTTPS kaynağı gerektirir.
- **Dosya boyutu bilinmiyor** kaynağın kullanılabilir pozitif uzunluk vermediğini belirtir.
- **Dosya çok büyük.** seçili aktarım stratejisinin üst sınırını gösterir.
- **Yeterli depolama alanı yok** başlangıçta veya kapasite tekrar kontrol edildiği için sonlandırmada oluşabilir.
- **Kaynak sunucudaki dosya değişti** sınanan doğrulayıcı veya boyutun artık eşleşmediğini belirtir. Kararlı URL alıp yeni iş oluşturun.
- **Kaynağa bağlanılamadı** tükenen ağ denemelerinden sonra gelir. **Kaynak sunucunun yanıtı: HTTP N** kaynağın son HTTP kodunu korur.
- **Hedef kilitli bir yedek** başka mevcut hedef gerektirir. Yeniden denemek kilidi aşmaz.

Hatalı veya iptal edilmiş satırda sürdürülecek kayıtlı veya görünür kısmi dosya yoktur. dosya.dev çok parçalı işi iptal etmeyi ve referansı olmayan bitmiş nesneyi kaldırmayı dener. Temizleme çağrıları kaldırma hatalarını bilerek dışarı yansıtmaz. Belirtilen nedeni düzelttikten sonra yeni iş başlatın. Tamamlanan satır artık kaynağından bağımsızdır. Listeden kaldırmak bulut depolamayı etkilemez.

## Beklenen sonuç

İş ya **Tamamlandı** durumuna ulaşıp kayıtlı klasörde tek tam dosya üretir ya da belirli hata/iptalle ve eksik dosya olmadan biter. Satır kaldırma yalnızca geçmiş görünümünü etkiler. Dosya silme ayrı işlemdir.

## İlgili rehberler

- [Uzak URL adresinden indirin](/integrations/remote-download)
- [Depolama alanı sınırlarını anlayın](/uploading/storage-usage)
