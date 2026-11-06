---
{
  "articleId": "hc-workspace-activity",
  "locale": "tr",
  "revision": 1,
  "title": "Çalışma alanı etkinliklerini ve denetim ayrıntılarını inceleyin",
  "summary": "Çalışma alanının etkinlik günlüğünü filtreleyin, olayların ayrıntılarını açın ve rolünüzün hangi kayıtları ve adları görebildiğini öğrenin.",
  "category": "workspaces",
  "articleSlug": "activity",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "Güncel Etkinlik sayfası, filtreler, sayfalama, açılan olay ayrıntıları ve görünürlük koşulları 2026-10-12 tarihinde yerel güncel web uygulaması, API ve etkinlik görünürlüğü testleriyle karşılaştırıldı. Ekran görüntülerindeki olaylar için yalıtılmış örnek veriler kullanıldı.",
  "related": [
    "hc-link-activity",
    "hc-workspace-folder-access",
    "hc-workspace-member-removal"
  ],
  "keywords": [
    "etkinlik günlüğü",
    "denetim günlüğü",
    "çalışma alanı geçmişi",
    "filtreler",
    "kaynak IP",
    "istek kimliği"
  ],
  "sourceRevision": 1,
  "sourceHash": "5cbf58bad2efdb4d9a5d54eb847740113e9aeb77527a6708d5581f794ed80ca5"
}
---
Çalışma alanının etkinlik günlüğü, izinli bir üyenin işlemi kimin yaptığını, hangi kaynağı etkilediğini, ne zaman gerçekleştiğini ve varsa isteğin nereden geldiğini anlamasını sağlar. Beklenmeyen değişiklikleri araştırmak, yönetim işlemlerini doğrulamak veya destek bildirimini daraltmak için kullanın.

Ekip sayfasındaki küçük **Son etkinlikler** paneli birkaç olay gösterir. Filtreler, sayfalama ve açılabilir ayrıntılar için **Etkinlik** sayfasını açın.

## Başlamadan önce

- İncelemek istediğiniz çalışma alanını seçin.
- Rolünüzde **Etkinlik günlüğünü görüntüle** izni ve Etkinlik sayfasına erişim olmalıdır.
- Tek klasörle sınırlandırılmış bir üye, çalışma alanının tümünü kapsayan etkinlik günlüğünü açamaz.
- Aradığınız yaklaşık zamanı, üyeyi, kaynak adını veya işlemi not edin.
- Etkinlik kayıtları, kaydedilmiş isteklere ilişkin kanıtlardır. Dosyanın, üyenin veya bağlantının güncel durumunu kontrol etmenin yerini tutmaz.

## Adımlar: bir olay bulun

1. Çalışma alanı menüsünden **Etkinlik** sayfasını veya genel bakıştaki etkinlik panelinin yanındaki **Tümü** bağlantısını açın.
2. **Etkinlik günlüğü** başlığının altındaki toplam etkinlik sayısını kontrol edin.
3. **Kategori** filtresini açıp dosyalar, paylaşım, ekip veya kimlik doğrulama gibi bir veya birkaç alan seçin.
4. **Üye** filtresini açarak sonuçları bir veya birkaç kişiyle daraltın.
5. Belirli olay türlerini seçmek için **İşlem** filtresini açın. Kategori seçimi, kullanılabilecek işlemleri daraltır.
6. Sonuç satırlarını inceleyin. Bilgi varsa her satır işlemi yapanı, işlemi, kaynağı ve göreli zamanı gösterir.
7. Eski olaylara geçmek için alttaki sayfa kontrollerini kullanın.
8. Tüm kayıtları yeniden görmek için **Filtreleri temizle** seçeneğini seçin.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-activity-log-2026-10-12.webp">
    <img src="/screenshots/workspace-activity-log-2026-10-12.webp" alt="dosya.dev Etkinlik günlüğünde Kategori, Üye ve İşlem filtreleri, çalışma alanı olayları ve sayfalama kontrolleri." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>Kategori, Üye ve İşlem filtrelerini birlikte kullanın. Ardından eski kayıtları sayfalama ile inceleyin. <a href="/screenshots/workspace-activity-log-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Adımlar: olay ayrıntılarını inceleyin

1. Ayrıntıları için bir etkinlik satırını seçin.
2. Kesin zaman damgası ve üzerinden geçen süre için **Zaman** alanını okuyun.
3. Kaynak IP ve yaklaşık konum varsa **Nerede** alanını inceleyin.
4. Ayrıştırılmış tarayıcı ve işletim sistemi için **Cihaz** alanını inceleyin.
5. Web etkinliklerini desteklenen entegrasyon ve protokol etkinliklerinden ayırmak için **Kaynak** alanını kontrol edin.
6. Başarı, başarısızlık veya ret durumunu **Sonuç** alanından kontrol edin.
7. Gösteriliyorsa **Kaynak**, **İstek** ve **Oturum** kimliklerini inceleyin. Bu değerler özel destek görüşmesinde ilgili kayıtları bulmayı sağlar.
8. Ayrıntıları kapatmak için satırı yeniden seçin.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-activity-details-2026-10-12.webp">
    <img src="/screenshots/workspace-activity-details-2026-10-12.webp" alt="dosya.dev çalışma alanı etkinliğinde zaman, kaynak IP ve konum, cihaz, kaynak, sonuç, kaynak öğe ve oturum ayrıntıları." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>Kaydedilen bilgileri görmek için satırın ayrıntılarını açın. Gösteriliyorsa istek veya oturum kimliklerini özel destek bildirimine ekleyin. <a href="/screenshots/workspace-activity-details-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Beklenen sonuç

Günlük, rolünüzün incelemesine izin verilen etkinlikleri en yeniden eskiye gösterir. Filtreler sonuç sayısını günceller. Sayfalama ile eski satırlara ulaşılır. Bir satırın ayrıntıları açıldığında o olay için kaydedilen bilgiler görünür.

Ret veya başarısızlık rozeti, isteğin başarıyla tamamlanmadığını belirtir. Neyin değiştiğine karar vermeden önce olayı kaynağın güncel durumuyla karşılaştırın.

## Sınırlar ve gizlilik

- Her olayda tüm ayrıntılar bulunmaz. Kaynak IP, konum, cihaz, istek kimliği veya oturum kimliği olmayabilir.
- Yaklaşık konum, eldeki bilgilerden türetilir. VPN, vekil sunucu, kurumsal ağ geçidi veya mobil operatörü gösterebilir.
- Görüntüleyen kişi ilgili dosyayı veya klasörü açamıyorsa kaynak adları gösterilmez.
- Tam etkinlik izni olmayan üyeler, diğer sayfalarda yalnızca daha dar kapsamlı etkinlik özetleri görebilir.
- Tek klasörle sınırlandırılmış bir üye, çalışma alanının tam etkinlik sayfasını kullanamaz.
- Günlük, desteklenen ürün işlemlerini kaydeder. Canlı ağ izleme veya dosya içeriği geçmişi sunmaz.
- Sayfa açık kaldıkça göreli zamanlar değişir. İncelemelerde ayrıntılardaki kesin zaman damgasını kullanın.

## Sorun giderme

**Etkinlik sayfası kullanılamıyor.** Rolünüzde **Etkinlik günlüğünü görüntüle** izni yoktur, erişim kuralları sayfayı engelliyordur veya üye tek klasörle sınırlandırılmıştır. Sahipten rolü ve kapsamı incelemesini isteyin.

**Filtrelere uyan olay yok.** Filtreleri temizleyin, eski sayfalara geçerek zaman aralığını genişletin ve işlemin seçili kategoriye ait olduğunu kontrol edin.

**Kaynak adı eksik.** Kaynak silinmiş olabilir veya güncel erişiminiz adının gösterilmesine izin vermiyor olabilir. Bu sınırı aşmaya çalışmadan olay türünü, zaman damgasını ve kimliği kullanın.

**Konum yanlış görünüyor.** Kaynak konumları yaklaşıktır ve çoğunlukla ağın çıkış noktasını gösterir. IP, cihaz ve oturumu bilinen erişim örüntüleriyle karşılaştırın.

**Bir olayın araştırılması gerekiyor.** Zaman damgasını, işlemi yapanı, işlemi, sonucu, kaynağı, istek kimliğini ve oturum kimliğini saklayın. Bunları [özel destek kanalıyla](https://app.dosya.dev/support) gönderin. Hassas IP veya oturum bilgilerini herkese açık paylaşmayın.

## Sık sorulan sorular

### Birden fazla üyeye veya kategoriye göre filtreleyebilir miyim?

Evet. Filtre menülerinde birden fazla seçim yapılabilir. Etkin seçimlerin birleşimi sonuç kümesini belirler.

### Başarısız oturum açma, hesaba erişildiği anlamına gelir mi?

Hayır. Başarısız veya reddedilmiş sonuç, kaydedilen denemenin başarılı olmadığını gösterir. Denemeyi tanımıyorsanız yakın zamandaki olayları ve etkin oturumları inceleyin.

### Etkinlik kaydı silinen dosyayı veya üyeyi geri getirebilir mi?

Hayır. Yalnızca ilgili bilgileri kaydeder. Kaynağın güncel durumu için uygun kurtarma veya yönetim akışını kullanın.

## İlgili kılavuzlar

- [Paylaşım bağlantısını kimin açtığını veya indirdiğini kontrol etme](/sharing/link-activity)
- [Çalışma alanı üyesini tek klasörle sınırlandırma](/workspaces/folder-access)
- [Üye kaldırma, çalışma alanından ayrılma veya alanı silme](/workspaces/member-removal)
