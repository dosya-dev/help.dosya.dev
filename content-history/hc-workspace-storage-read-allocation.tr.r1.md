---
{
  "articleId": "hc-workspace-storage-read-allocation",
  "locale": "tr",
  "revision": 1,
  "title": "Çalışma alanı depolama dağılımını okuyun",
  "summary": "Dolu, toplam ve boş alanı okuyun. Üst sınırı hesapta kalan alandan ayırın ve dağılımı ayrılmış kapasite olarak değerlendirmeyin.",
  "category": "workspaces",
  "articleSlug": "workspace-storage-read-allocation",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/api/src/lib/quota.ts, pages/api/workspaces/index.ts, workspaces/[id]/index.ts, workspaces/[id]/upload-limits.ts, apps/web/src/components/layout/dashboard-sidebar.tsx ve depolama görünümü testleriyle yerel olarak doğrulandı. Üretime istek yapılmadı.",
  "related": [
    "hc-workspace-storage-allocation",
    "hc-storage-usage"
  ],
  "keywords": [
    "çalışma alanı depolama dağılımını okuma",
    "Çalışma alanı depolama kontrolleri",
    "çalışma alanı depolama kotası",
    "ekip bulut depolaması"
  ],
  "sourceRevision": 5,
  "sourceHash": "593d49f7dd8ac1a51439946a1c73bc1ab4625410306303f11a1741630f20cce5"
}
---
Çalışma alanı değiştirici, her alana gerçekte ne kadar depolamanın sığabileceğini özetler. **dolu**, **Toplam** ve **boş** değerlerini birlikte okuyun. Alan sınırı ve sahibin hesap havuzu aynı anda uygulanır.

Sınır, bayt ayırmaz. **Boş**, alanda sınırdan kalan miktarla sahibin hesap genelinde kalan depolama hakkından küçük olanıdır. Bu nedenle alan değişmese bile aynı sahibin diğer alanları bu değeri azaltabilir.

<figure class="help-screenshot"><a href="/screenshots/workspace-storage-read-allocation-help-workflow-2026-10-14.webp"><img src="/screenshots/workspace-storage-read-allocation-help-workflow-2026-10-14.webp" alt="Kullanılan baytları, görünen toplamı, geçerli boş alanı ve sahibin ortak hesap boşluğunu ayıran depolama okuma akışı." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Yüklenebilir alan için değiştiricideki **Boş alan: … / …** satırını okuyun. Toplamın alan sınırından gelip gelmediğini Üst sınırlar bölümünde inceleyin. <a href="/screenshots/workspace-storage-read-allocation-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Değerlerin hesaplanması

| Alan | Hesaplama |
| --- | --- |
| **dolu** | Bu alana yazılan, negatif olmayan baytlar. Çöp kutusu içeriği kalıcı olarak boşaltılana kadar sayılır. |
| **Toplam** | Ayarlanmışsa bayt cinsinden açık alan sınırı. Yoksa sahibin geçerli hesap depolama hakkı. |
| **boş** | `max(0, min(total − workspace used, account limit − usage across all owned workspaces))`. |
| **sınır** | **Toplam depolama alanı sınırı** × 1.073.741.824 bayt. Alan sınırsızsa yoktur. |
| **hesap kullanımı** | Aynı hesabın sahibi olduğu her alanın kullanılan depolama sayaçları toplamı. |

Arayüz ikili birimleri biçimlendirir: 1 MB = 1.048.576 bayt, 1 GB = 1.073.741.824 bayt, 1 TB = 1.099.511.627.776 bayt. En az 1 GB olan değerler gösterimde yuvarlanır. Dar bir sınırı denerken kesin bayt boyutlarını kullanın.

## Adımlar

1. Çalışma alanı değiştiriciyi açıp hedef alanı adından ve simgesinden bulun.
2. **Boş alan: … / …** satırını not edin. İlk değer geçerli boş alan, ikincisi yukarıda açıklanan alan toplamıdır.
3. Rolünüzde **Ayarlara erişim** varsa o alana geçip **Ayarlar → Üst sınırlar** bölümünü açın.
4. **Toplam depolama alanı sınırı** değerini okuyun. Ayarın boş bırakılması, toplamın sahibin depolama hakkına uyduğunu gösterir. Sıfır bayt anlamına gelmez.
5. **Alan sınırında kalan boşluğu**, sahibin hesap genelinde kalan sınırıyla karşılaştırın. Küçük miktar, değiştiricideki geçerli boş alanı açıklar.
6. Bir yükleyici alan düzeyinde boşluk olmasına rağmen engelleniyorsa **Üye başına depolama alanı** değerini kontrol edin. Bu ayrı kural, üyenin mevcut baytlarını ve gelen dosyayı ölçer.
7. Otomasyonda veya özel istemcide alanın yükleme sınırları yanıtını okuyun. Kota önbelleği 60 saniyeye kadar eski olabileceğinden `storage_remaining_bytes` değerini ipucu sayın. Son ölçülen bayt kararını yükleme sunucusu verir.

<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Çalışma alanı kullanımını sahibin hesap genelinde kalan depolama hakkından ayıran dosya.dev depolama dökümü." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Hesapta kalan alan, sahibi olunan tüm çalışma alanları arasında ortaktır. Alan sınırı ise yalnızca seçili çalışma alanına yazmaları sınırlar. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Örnekler

Bir hesabın toplamı 100 GB, sahibi olduğu alanlarda kullanımı 80 GB olsun. A alanının sınırı 50 GB, kullanımı 20 GB. Alanda sınırdan 30 GB, hesapta ise 20 GB kalır. Bu nedenle A alanı 20 GB boş gösterir.

Bir hesabın toplamı 500 GB, kullanımı 100 GB olsun. B alanının sınırı 25 GB, kullanımı 24 GB. Hesapta 400 GB boşluk vardır ama alanda yalnızca 1 GB kalır. Görünen boş değer 1 GB olur.

5 GB dosyayı çöp kutusuna taşımak kullanım sayacını hemen değiştirmez. Bu içeriği kalıcı olarak boşaltmak alan açar. Aynı hesabın sahibi olduğu başka alana taşımak iki alanın sayaçlarını değiştirebilir, ama hesap genelindeki kullanımı azaltmaz.

## Beklenmeyen değerleri açıklayın

**Çalışma alanı boş görünüyor ama boş yeri az.** Aynı hesabın sahibi olduğu başka bir alan ortak depolama hakkını tüketiyordur. Sahip olunan alanların kullanımını görmek için hesapta Çalışma alanı genel bakışını açın.

**Toplam, plandan küçük yuvarlak bir sayıya eşit.** Açık bir **Toplam depolama alanı sınırı** etkindir. Yalnızca **Ayarlara erişim** ve **Toplam depolama alanı sınırını değiştir** izinleri olan biri değiştirebilir.

**Boş yer varken yükleyici sınıra ulaştı.** **Üye başına depolama alanı**, **Yüklenen dosya boyutu sınırı**, uzantı kuralları ve erişim bilgisine özgü sınırları inceleyin. Depolama değeri yalnızca hesap ve alanın toplam kapasitesini kapsar.

**Değer son aktarıma henüz yetişmedi.** İşlem sonuçlandıktan sonra yenileyin. Ön kontroldeki kalan baytlar 60 saniyelik önbellek kadar gecikebilir. Tamamlama kontrolü ise kaydetmeden önce gerçek baytları ölçer.

## Beklenen sonuç

Not edilen boş değer, geçerli kalan miktarlardan küçüğüne eşittir ve negatif olmaz. Ayarları değiştirmeden önce yüklemeyi alan sınırının mı, sahibin ortak havuzunun mu yoksa ayrı üye veya dosya kuralının mı sınırladığını açıklayabilirsiniz.

## İlgili kılavuzlar

- [Depolama dağılımını inceleme](/workspaces/storage-allocation)
- [Depolama kullanımını anlama](/uploading/storage-usage)
