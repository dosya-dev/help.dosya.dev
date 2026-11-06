---
{
  "articleId": "hc-workspace-region-routing",
  "locale": "tr",
  "revision": 1,
  "title": "Çalışma alanı depolama bölgesini ve yönlendirmeyi anlayın",
  "summary": "Oluştururken seçilen depolama konumunu doğrulayın. Bölgesel yerleşimi ve yönlendirmeyi öğrenin, başka konum gerektiğinde verileri güvenle taşıyın.",
  "category": "workspaces",
  "articleSlug": "region-and-routing",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/create-workspace.tsx, settings.tsx, apps/api/src/pages/api/regions.ts, workspaces/index.ts, workspaces/[id]/index.ts, lib/workspace/region.ts, lib/workspace-do/location.ts ve testleriyle yerel olarak doğrulandı. Üretime istek yapılmadı.",
  "related": [
    "hc-create-workspace-region",
    "hc-switch-workspaces"
  ],
  "keywords": [
    "depolama bölgesi",
    "veri konumu",
    "aktarım yönlendirmesi",
    "bulut depolama"
  ],
  "sourceRevision": 7,
  "sourceHash": "e9bc894eb1ca3e5d5244831e358bc674c23c52c706440454ba1341b13f8bc2ba"
}
---
Çalışma alanının **Depolama konumu** değeri alan oluşturulurken seçilir. dosya.dev bu kayıtlı konumla alan hizmetinin yerleşimini ve onaylı bölgesel nesne kovasını seçer. Yüklemelerde dosya başına konum değiştirme seçeneği yoktur.

Konum çalışma alanı için sabittir. Daha hızlı ağ yolu, yakın uç nokta, protokol adresi veya yüklemenin yapıldığı yer bunu değiştirmez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/region-and-routing-workflow-map-2026-10-14.webp" data-light-href="/screenshots/region-and-routing-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/region-and-routing-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/region-and-routing-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/region-and-routing-workflow-map-2026-10-14.webp" alt="Oluşturmada değişmez konum seçimi, Ayarlar değeri ve başka konuma doğrulanmış kopya planıyla çalışma alanı konum incelemesi." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Kayıtlı Depolama konumu değerini Çalışma alanı bilgileri bölümünden okuyun. Gereksinimler değişirse hedef alan oluşturun ve kaynak verilerini kaldırmadan önce kopyaları doğrulayın. <a class="workflow-map-full" href="/screenshots/region-and-routing-workflow-map-2026-10-14.webp" data-light-href="/screenshots/region-and-routing-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/region-and-routing-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Konumun seçilmesi

Oluşturma formu güncel kataloğu yükleyip isteğin ülkesine veya kıtasına göre önerilen konumu önceden seçer. Katalog yüklenemezse form kullanılabilir kalır, öneriyi sunucu seçer. Coğrafi bilgi yoksa varsayılan Sydney (`ap-southeast-2`) olur. Tanınmayan kod **Unknown location** ile reddedilir.

Katalogda şu anda Kuzey Amerika, Güney Amerika, Avrupa, Asya Pasifik, Orta Doğu ve Afrika genelinde 46 şehir seçeneği vardır. Oluşturan kişiye şehir etiketi gösterilir. Birkaç etiket aynı bölgesel kovaya veya hizmet yerleşimi ipucuna eşlenebilir. AB üyesi ülkelerdeki dokuz seçenek AB yargı yetkisini kullanır. Londra ve İstanbul, Avrupa katalog konumlarıdır ama bu AB eşlemesini kullanmaz.

<figure class="help-screenshot"><a href="/screenshots/workspace-location-picker-2026-10-12.webp"><img src="/screenshots/workspace-location-picker-2026-10-12.webp" alt="Kalıcı konum gönderilmeden önce şehir seçilmiş Çalışma alanı oluştur sayfasındaki Depolama konumu seçici." width="448" height="780" loading="lazy" decoding="async" /></a><figcaption>Ortaya çıkan alanın konumu sonradan değiştirilemediği için Depolama konumu seçicisi oluşturma sırasında gösterilir. <a href="/screenshots/workspace-location-picker-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Konumunu doğrulayacağınız çalışma alanına geçin.
2. **Ayarlar → Çalışma alanı bilgileri** bölümünü açıp salt okunur **Depolama konumu** satırını okuyun. Şehir etiketini ve farklıysa kayıtlı bölge kodunu parantez içinde gösterir.
3. Değeri kuruluşunuzun veri konumu kararındaki bölgeyle karşılaştırın. Depolama konumunu gecikmeden, IP coğrafi konumundan veya entegrasyon adresinden çıkarmayın.
4. Güncel konum uygunsa olduğu gibi bırakın. Konum için Kaydet kontrolü yoktur.
5. Farklı konum gerekiyorsa **Çalışma alanı oluştur** sayfasını açıp hedef **Depolama konumu** değerini seçin. İsterseniz hesapta ayrılmamış kapasiteye sığan depolama sınırı ayarlayın.
6. Yeni alana bir deneme kopyası veya yüklemesi yapın. Tüm verileri taşımadan önce dosya adını, tam bayt boyutunu, içeriğini ve seçili hedef alanı doğrulayın.
7. **Hedef erişimi** kapsamında üyelikleri, API erişim bilgilerini, paylaşım bağlantılarını, dosya isteklerini ve otomasyon hedeflerini gerektiği gibi yeniden oluşturun. Alana bağlı bu kayıtlar, yalnızca dosya baytları kopyalandı diye hedef kaynağına dönüşmez.
8. Dosya sayıları ve baytlar eşleşene, alıcılar ve entegrasyonlar yeni bağlantıları kullanana kadar kaynağı koruyun. Kaynak alanı silmek kalan dosyaları, sürümleri, çöp kutusunu, paylaşımları ve üyeleri kalıcı olarak kaldırır.

## Depolama konumunu değiştirmeyen yönlendirme ayrıntıları

- Alan ayarı açıksa yükleyicinin yaklaşık konumu yükleme konumu üstverisi olarak kaydedilebilir. Nesne yerleşimiyle ilişkili değildir.
- Tarayıcı yüklemeleri ve indirmeleri, alana atanan kovaya ait kısa ömürlü imzalı nesne URL’leri kullanır. İstek, kayıtlı alan seçimini değiştirmeden Cloudflare ağından geçebilir.
- S3 uyumlu istemciler belgelenen imzalama bölgesini ve ağ geçidi adresini kullanır. Bu protokol ayarı alanın taşındığını kanıtlamaz.
- Aynı alan içinde kopyalanan mevcut dosya üstverisi alanın bölgesini korur. Hedef alan, kendi yerleşiminde yeni hedef kayıtları yazar.

## Hatalar ve düzeltme

**Location is fixed when a workspace is created.** Sunucu `default_region` güncelleme girişiminde HTTP 409 döndürür. Hiçbir rol veya izin bunu aşamaz. Gereken konumda alan oluşturup doğrulanmış taşıma yapın.

**Depolama konumları yüklenemedi.** Katalog isteğini yeniden deneyin. Hâlâ kullanılamıyorsa elle seçim yapmadan oluşturma sürdürülebilir. Sunucu güncel coğrafi önerisini seçer.

**Bu çalışma alanı için depolama konumu seçin.** Seçici yüklendi, ama seçenek seçilmedi. Göndermeden önce onaylanan şehri seçin.

**Planınızda ayrılmamış yalnızca … GB var.** İsteğe bağlı hedef sınırı, kalan tam GB kapasitesini aşıyor. Yeni sınırı azaltın, sahibi olduğunuz başka alanın sınırını düşürün veya depolama ekleyin.

**Free plan allows a maximum of 3 workspaces. Upgrade to create more.** Bölge seçimi plan düzeyine bağlı değildir. Ancak üç alan sınırına ulaşmış Ücretsiz plan sahibi, planını yükseltmeden veya sahip olduğu alan sayısını azaltmadan taşıma hedefini oluşturamaz.

## Beklenen sonuç

Çalışma alanı bilgileri, yenilemeden sonra aynı değişmez konumu gösterir. Taşımak gerekmişse hedef alanda ayrı seçilen konum görünür. Kaynakta geri alınamaz temizlik başlamadan önce doğrulanan kopyalara orada erişilebilir.

## İlgili kılavuzlar

- [Çalışma alanı oluşturup konum seçme](/workspaces/create-and-choose-region)
- [Çalışma alanları arasında geçiş yapma](/account/switch-workspaces)
