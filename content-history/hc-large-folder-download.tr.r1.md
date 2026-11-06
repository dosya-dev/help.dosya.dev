---
{
  "articleId": "hc-large-folder-download",
  "locale": "tr",
  "revision": 1,
  "title": "Büyük bulut klasörü indirmesini bölün",
  "summary": "Klasörü 10.000 dosya ve 5 GiB arşiv sınırlarına göre değerlendirin, güvenle bölün ve yalnız bazı ZIP’ler başladığında eksikleri tamamlayın.",
  "category": "uploading",
  "articleSlug": "large-folder-download",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "Akış, arşiv sınırları, çok parçalı zamanlama ve kurtarma iletileri apps/web/src/lib/archive-download.ts, apps/api/src/pages/api/files/download-archive.ts ve apps/api/src/lib/archive-stream.ts kaynaklarında doğrulandı. Yalnız yerel kaynak kodu kanıtı kullanıldı; üretime istek yapılmadı.",
  "related": [
    "hc-download-folder-archive",
    "hc-slow-transfer"
  ],
  "keywords": [
    "büyük klasör indirme",
    "ZIP indirmeyi bölme",
    "5 GiB arşiv sınırı",
    "bulut depolamadan dışa aktarma"
  ],
  "sourceRevision": 6,
  "sourceHash": "fcf238ac655988e0f588c7d77912518dc3d0d1cfcefa99b74ccaa53a657fa5b3"
}
---
dosya.dev klasör ZIP’lerini doğrudan tarayıcıya akışla iletir. Kaydetme başlamadan arşiv baytları Dosyalar sayfasında birikmez. Büyük ağaçta yine arşiv başına iki üst sınır vardır: **10.000 dosya** ve **5 GiB** kaynak veri.

Beş gibibayt sınırı akıştan önce kontrol edilir. Hem ZIP hem çıkarılmış kopya için alan gerektiğinden tarayıcının disk ihtiyacı daha yüksek olabilir. Büyük dışa aktarma öncesi yerel boş depolama alanını kontrol edin.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/large-folder-download-workflow-map-2026-10-14.webp" data-light-href="/screenshots/large-folder-download-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/large-folder-download-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/large-folder-download-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/large-folder-download-workflow-map-2026-10-14.webp" alt="Her biri 10.000 dosya ve 5 GiB altında kalan küçük alt ağaç seçimlerine bölünmüş büyük dosya.dev klasörü." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Üst klasör tek arşive sığmıyorsa alt klasörleri kapsamı sabit gruplar olarak kullanın. <a class="workflow-map-full" href="/screenshots/large-folder-download-workflow-map-2026-10-14.webp" data-light-href="/screenshots/large-folder-download-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/large-folder-download-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. **Dosyalar** bölümünde üst klasörü bulun. Görünen boyut veya öğe sayısı için gerekirse **Bilgileri göster** bölümünü inceleyin.
2. Klasör menüsünden **İndir** seçeneğini seçin.
3. Tarayıcının indirme panelini izleyin. Yanıt `dosya-download.zip` adıyla akar; tamamlanmanın güvenilir göstergesi oradaki ilerlemedir.
4. ZIP tamamlanırsa yeni kopya oluşturmadan açıp ağacını doğrulayın.

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="Büyük alt klasörleri ayrı ZIP olarak indirmeye hazır Dosyalar seçimi." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Alt klasörleri ayrı seçmek, her ZIP’e ayrı boyut ve kayıt sınırı sağlar. <a href="/screenshots/download-multi-select-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Sınırı aşan klasörü bölün

Geçici yanıt sekmesinde **“Archive too large (max 5 GiB)”** görünürse üst klasöre dönüp alt klasörlerini ayrı indirin. **“Too many files to archive at once (max 10000)”** için istenen her ağaç en fazla 10.000 indirilebilir dosya içerene kadar alt klasöre göre bölün.

Tek dizinde çok sayıda ayrı dosya varsa yönetilebilir gruplar seçip **ZIP olarak indir** kullanın. Tarayıcı her isteğe en fazla **300 seçili kimlik** koyar. Tek toplu işlem en fazla **20 ZIP** başlatır; daha çok parça isteyen istek hiçbir indirme başlamadan reddedilir.

Alt klasör adlarını veya seçim aralıklarını yazılı listede tutun. Tüm arşivler sunucudan `dosya-download.zip` adıyla gelir. Yerel kopyayı ancak tarayıcı tamamlandı dedikten sonra kaynak grubuna göre adlandırın.

## Çok parçalı ilerlemeyi anlayın

Birkaç ZIP gereken seçimde dosya.dev başlangıçları aralıklarla yapıp planlanan sayıyı hemen bildirir: **“Tek dosya için çok fazla öğe var. N ZIP dosyası olarak indiriliyor.”** Başarı bildirimi isteklerin başladığı anlamına gelir; ZIP içeriğinin kaydı bittiği anlamına gelmez.

Parça ek yerine hata sayfası döndürürse **İndirme sorunu**, planlanan indirmelerin kaçının başladığını ve kaçının hazırlanamadığını sonradan bildirir. Başarısız kimlikleri vermez. Kaynak listenizi daha küçük gruplarla izleyip tamamlanan ZIP yollarını karşılaştırın. Böylece yinelenen yerel kopyalar ayırt edilebilir kalır.

## Diğer engelleri giderin

- **No items found**: klasörü yenileyin. Kaldırılan, erişilemeyen, gizli ve kilitli içerik aynı genel yanıtı verebilir.
- **Boş klasör iletisi**: istenen ağaçta dosya baytı yoktur. Aynı klasörü yeniden denemek yerine başka alt klasör indirin.

## Beklenen sonuç

Listedeki her grubun iki sınırın altında, tamamlanan ZIP’i vardır. Yerelde tek üst klasör oluşturup grupları altına çıkarın. Alt klasör yollarını dosya.dev ile karşılaştırın; numaralı çakışma adlarını veya `MISSING - <original filename>.txt` notlarını inceleyin. Her grup açılana ve her çıkarılan daldan örnek okunana kadar bulut kaynağını tutun.

## İlgili kılavuzlar

- [Klasörü ZIP olarak indirin](/uploading/download-folder-archive)
- [Yavaş aktarım sorunlarını giderin](/troubleshooting/slow-transfer)
