---
{
  "articleId": "hc-quick-send-link",
  "locale": "tr",
  "revision": 1,
  "title": "Quick Send bağlantısını açın veya çalışmayan bağlantıyı düzeltin",
  "summary": "Size Quick Send ile gönderilen bir dosyayı indirin, kalan süreyi okuyun ve bir Quick Send bağlantısının neden artık çalışmadığını öğrenin.",
  "category": "sharing",
  "articleSlug": "quick-send-link",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "2026-12-18 tarihinde src/pages/send/[code].astro, src/lib/send/{limits,faq}.ts, apps/api/src/lib/send/{limits,ids,store}.ts, apps/api/src/pages/api/send/[code]/{meta,download,report}.ts ve apps/api/migrations/0563_quick_send.sql kaynak dosyalarıyla yerelde karşılaştırılarak incelendi. İndirmeler, sürdürülen indirmeler ve bildirim formu canlı ortamda denenmedi.",
  "related": [
    "hc-quick-send",
    "hc-unavailable-link",
    "hc-create-link"
  ],
  "keywords": [
    "quick send bağlantısının süresi doldu",
    "this link no longer works",
    "quick send dosyasını indirme",
    "dosya.dev/send bağlantısı",
    "quick send yanlış kod",
    "quick send dosyasını bildirme",
    "quick send indirme başarısız"
  ],
  "sourceRevision": 1,
  "sourceHash": "ff461ccbf74af57d24f314e84afe1385479513e4bf647d6e5b617798dae06b81"
}
---
Biri size Quick Send ile bir dosya gönderdiğinde dosya.dev/send/ ile başlayan bir bağlantı alırsınız. İndirmek için hesaba veya uygulamaya ihtiyacınız yoktur. Bağlantı, gönderen yüklemeyi bitirdikten sonra yalnızca altı saat çalışır. Bu yüzden dosyayı aldıktan kısa süre sonra indirin.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/quick-send-link-help-workflow-2026-12-18.webp" data-light-href="/screenshots/quick-send-link-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/quick-send-link-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/quick-send-link-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/quick-send-link-help-workflow-2026-12-18.webp" alt="Dört panel: dosya adı ve boyutuyla Quick Send sayfası, geri sayım, Download düğmesi ve indirilenler klasörüne kaydedilen dosya." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Sayfadaki geri sayım tek son tarihtir. Sıfıra ulaştığında dosya herkes için silinmiş olur. <a class="workflow-map-full" href="/screenshots/quick-send-link-help-workflow-2026-12-18.webp" data-light-href="/screenshots/quick-send-link-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/quick-send-link-help-workflow-2026-12-18-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Sayfada neler görünür

Çalışan bir bağlantı dosya adını, boyutunu ve “available for” ifadesinin ardından kalan saat ve dakikayı gösterir. Bunun altında **Download** düğmesi bulunur. Dosya her zaman indirme olarak kaydedilir, tarayıcının içinde hiçbir zaman açılmaz. Yalnızca beklediğiniz dosyaları açın.

Süre dolana kadar dosyayı istediğiniz kadar yeniden indirebilir veya bağlantıyı başkalarına iletebilirsiniz.

## Adımlar

1. Bağlantıyı, karakter eklemeden veya silmeden tam olarak aldığınız gibi açın.
2. Dosya adını ve boyutunu gönderenin size söyledikleriyle karşılaştırın.
3. “available for” yanındaki kalan süreyi not edin.
4. **Download** seçin ve tarayıcınız sorarsa dosyanın kaydedileceği yeri seçin.
5. Tarayıcınızın indirmeyi bitirmesini bekleyin, ardından dosyayı indirilenler klasörünüzden açın.
6. Dosya yanlış veya zararlı görünüyorsa **Report this file** bölümünü açın, bir neden seçin ve **Send report** seçin.

## Sayfada This link no longer works yazıyorsa

Her sorun aynı **This link no longer works** mesajını gösterir. Bu yüzden sayfa hangisinin yaşandığını söyleyemez. Olağan nedenler:

- **Altı saat doldu.** Bağlantının süresi dolduktan kısa süre sonra dosyayı sileriz ve geri getiremeyiz. Gönderenden dosyayı yeniden göndermesini isteyin.
- **Kod yanlış.** Bir kod, küçük harfler ve 2 ile 9 arasındaki rakamlardan oluşan 12 karakterdir. Hiçbir zaman 0, 1, o, l veya i içermez. Ekran görüntüsünden kopyalanan veya sesli okunan bir kod kolayca yanlış alınır. Bağlantıyı metin olarak isteyin.
- **Yükleme hiç bitmedi.** Gönderen sekmeyi erken kapattıysa bağlantı oluşturulmamıştır.
- **Dosya bildirildi veya kaldırıldı.** Bir dosya farklı kişiler tarafından bildirildiğinde, biz incelerken bağlantı çalışmayı durdurur.

## İndirme sorunları

Büyük bir indirme yarıda durursa yeniden başlatın. Kaldığı yerden devam eden indirme yöneticileri desteklenir. Aynı internet bağlantısından bir dakika içinde dosyayı çok kez istemek, sonraki denemeden önce kısa bir beklemeye yol açar. Geri sayım sıfıra ulaştığında sayfa yeniden yüklenir ve bağlantı çalışmayı durdurur. Bu yüzden büyük bir indirmeyi süre dolmadan çok önce başlatın.

## Beklenen sonuç

Dosya, sayfada gösterilen adla indirilenler klasörünüzdedir ve boyutu sayfada listelenen boyutla eşleşir.

## İlgili rehberler

- [Quick Send ile hesap olmadan dosya gönderin](/sharing/quick-send)
- [Kullanılamayan paylaşım bağlantısında sorun giderin](/sharing/unavailable-link)
- [Güvenli dosya paylaşım bağlantısı oluşturun](/sharing/create-link)
