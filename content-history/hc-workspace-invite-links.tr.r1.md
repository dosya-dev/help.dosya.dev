---
{
  "articleId": "hc-workspace-invite-links",
  "locale": "tr",
  "revision": 1,
  "title": "Çalışma alanı davet bağlantılarını güvenle kullanın",
  "summary": "Çalışma alanına rol, geçerlilik süresi ve kullanım sınırıyla çok kullanımlı davet bağlantısı oluşturun. Ekip’ten izleyin veya geçersiz kılın.",
  "category": "workspaces",
  "articleSlug": "invite-links",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-12 tarihinde Ekip davet bağlantısı oluşturma ve yönetim ekranları güncel yerel web uygulaması ve API ile incelendi. Görüntüler yalıtılmış örnek çalışma alanı verileri kullanır. Bağlantıyı kabul etme, e-posta alan adı kuralı ve canlı ortamda iletim, canlı davetle değil güncel kaynak ve otomatik testlerle doğrulandı.",
  "related": [
    "hc-invite-team",
    "hc-workspace-roles",
    "hc-workspace-member-removal"
  ],
  "keywords": [
    "çalışma alanı davet bağlantısı",
    "ekip daveti",
    "kullanım sınırı",
    "geçerlilik süresi",
    "daveti geçersiz kılma",
    "çalışma alanına katılma"
  ],
  "sourceRevision": 1,
  "sourceHash": "8ec76a7fb2298c40eebaa56696ef41a47c04d2c34fae8a855da581243a711dfa"
}
---
Birkaç kişi aynı rolle katılacaksa ve her daveti tek e-posta adresine bağlamanız gerekmiyorsa çalışma alanı davet bağlantısı kullanın. URL'yi bilen herkes kullanmayı deneyebilir. Paylaşmadan önce kısa geçerlilik süresi ve gerçekçi kullanım sınırı belirleyin.

Belirli tek kişi için e-posta davetini denetlemek genellikle daha kolaydır. E-posta adresine bağlı akış için [Çalışma alanına kişi davet edin](/workspaces/invite-team) rehberine bakın.

## Başlamadan önce

- Hedef çalışma alanını seçip **Ekip** bölümünü açın. Sayfa başlığının altındaki çalışma alanı adını doğrulayın.
- **Üye davet et** izniniz olmalıdır. **Çalışma alanına davet et** görünmüyorsa sahipten veya bu izne sahip bir üyeden yardım isteyin.
- Bağlantıyı kullanan herkesin alacağı rolü belirleyin. Sahiplik ayrı bir işlemle devredildiğinden **Sahip** hiçbir zaman seçilemez.
- Kaç kişinin başarıyla katılacağını ve bağlantının ne kadar süre kullanılacağını belirleyin.
- URL'yi bir erişim bilgisi gibi koruyun. Özel kanaldan gönderin; destek taleplerine, herkese açık belgelere veya ekran görüntülerine koymayın.

## Adımlar: davet bağlantısı oluşturun

1. Web uygulamasının çalışma alanı menüsünde **Ekip** bölümünü seçin.
2. Sağ üstteki **Çalışma alanına davet et** seçeneğini seçin.
3. **Davet bağlantısı** sekmesini açın.
4. **Yeni üyelerin rolü** altında yeni üyelerin alacağı yerleşik veya özel rolü seçin. Yalnızca vermeye izniniz olan roller gösterilir.
5. **Kullanım sınırı** altında planlanan alıcı sayısını karşılayan en küçük değeri seçin. **Sınırsız**, bu korumayı kaldırır.
6. **Sona erme** altında URL'nin ne kadar çalışacağını seçin. Başlangıç seçimi yedi gündür. **Hiçbir zaman**, süre sınırı olmayan bağlantı oluşturur.
7. **Davet bağlantısı oluştur** seçeneğini seçin.
8. Oluşturulan URL'yi **Bu bağlantıyı paylaş** alanından kopyalayıp yalnızca hedef kişilere gönderin.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-invite-link-controls-2026-10-12.webp">
    <img src="/screenshots/workspace-invite-link-controls-2026-10-12.webp" alt="dosya.dev çalışma alanı davet penceresinde bağlantı sekmesi: rol, kullanım sınırı ve geçerlilik süresi denetimleri." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>Önce rolü seçin. **Davet bağlantısı oluştur** seçeneğini seçmeden önce kullanım sınırını ve geçerlilik süresini belirleyin. <a href="/screenshots/workspace-invite-link-controls-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption>
</figure>

## Adımlar: bağlantıyı izleyin veya geçersiz kılın

1. **Ekip** bölümüne dönüp **Davet bağlantıları** alanına ilerleyin.
2. URL'nin altında gösterilen rolü, kullanım sayısını ve geçerlilik süresini denetleyin.
3. Mevcut URL'yi yeniden göndermek için kopyalama denetimini kullanın. Başka bağlantı oluşturmak, ayrı sınırları olan ayrı bir URL verir.
4. Bağlantı yanlış yere gönderildiyse, yeterli kişi katıldıysa veya rol artık uygun değilse **Geçersiz kıl** seçeneğini seçin.
5. Beklenen her alıcı katılınca **Üyeler** bölümünü inceleyin. Üye satırında aldığı rol görünür.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-team-overview-2026-10-12.webp">
    <img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="dosya.dev Ekip sayfasında üyeler, bekleyen e-posta daveti ve rol, kullanım sayısı, geçerlilik süresi, kopyalama ve geçersiz kılma denetimleriyle etkin davet bağlantısı." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>**Davet bağlantıları** satırı kimin katılabileceğini, bağlantının kaç kez kullanıldığını ve süresinin ne zaman dolacağını gösterir. Yeni katılım istenmiyorsa bağlantıyı geçersiz kılın. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption>
</figure>

## Beklenen sonuç

Yeni URL, rolü, kullanım sayısı ve geçerlilik süresiyle **Davet bağlantıları** altında görünür. Uygun kişi bağlantıyı açıp oturum açarak daveti kabul edince seçilen rolle çalışma alanına üye olur. Başarılı katılımdan sonra kullanım sayısı artar.

Bağlantıyı geçersiz kılmak, o URL'den yeni katılımları durdurur. Daha önce katılanları kaldırmaz.

## Sınırlar ve güvenlik işleyişi

- Bağlantı alıcının e-posta adresine bağlı değildir; başkasına iletilebilir.
- Güncel web formu hazır kullanım sayıları ve geçerlilik süreleri sunar. API, pozitif olmayan, kesirli veya aşırı büyük sınırları reddeder.
- Katılım sırasında çalışma alanı üye sınırları ve izin verilen e-posta alan adı politikaları uygulanmaya devam eder.
- Oluşturan kişi kendi bağlantısıyla ikinci üyelik oluşturamaz.
- Zaten üye olan kişi aynı bağlantıdan ikinci üyelik kazanmaz.
- Sahip olmadığınız izinleri veren bir rol için davet oluşturamazsınız.
- Geçersiz kılma mevcut üyeleri değil bağlantıyı etkiler. Üyenin rolünü ayrıca değiştirin veya üyeyi ayrıca kaldırın.

## Sorun giderme

**Çalışma alanına davet et görünmüyor.** Rolünüzde **Üye davet et** izni yoktur veya Ekip erişimi kapalıdır. Çalışma alanı sahibinden rolünüzü incelemesini isteyin.

**Gereken rol listede yok.** **Sahip** rolünü veya kendi izinlerinizi aşan bir rolü veremezsiniz. Sahip, uygun bir özel rol oluşturabilir veya mevcut rolü inceleyebilir.

**Alıcı bağlantının süresinin dolduğunu, geçersiz kılındığını veya kullanım sınırına ulaştığını görüyor.** **Davet bağlantıları** altındaki satırı inceleyin. Kişi hâlâ katılmalıysa sınırları bilinçli belirlenmiş yeni bağlantı oluşturun. Çözüm olarak daha güçlü rol seçip erişimi genişletmeyin.

**Alıcı uygun ama katılamıyor.** Çalışma alanı üye sınırını, izin verilen e-posta alan adı politikasını ve kişinin zaten üye olup olmadığını denetleyin. Etkin davet URL'sini paylaşmadan hata iletisini birebir kopyalamasını isteyin.

**Bağlantı herkese açık yayımlandı.** Hemen geçersiz kılın. Beklenmeyen katılımlar için **Üyeler** bölümünü ve çalışma alanı etkinlik günlüğünü inceleyin. Erişmemesi gereken hesapları kaldırın veya erişimlerini düzeltin.

## Sık sorulan sorular

### Oluşturduktan sonra davet bağlantısını düzenleyebilir miyim?

Düzenleme denetimi gösterilmiyor. Eski bağlantıyı geçersiz kılıp gereken rol ve sınırlarla yeni bağlantı oluşturun.

### Rolü sonradan değiştirmek önceden katılanları etkiler mi?

Hayır. Bağlantının rolü katılım anında uygulanır. Mevcut üyenin rolünü **Ekip** bölümündeki satırından değiştirin.

### Kalıcı ekip bağlantısında Hiçbir zaman ve Sınırsız seçilmeli mi?

Yalnızca URL'yi korumak ve incelemek için bilinçli bir süreciniz varsa seçin. Kısa geçerlilik süresi ve sınırlı kullanım sayısı, yanlışlıkla başkasına iletmenin etkisini azaltır.

## İlgili rehberler

- [Çalışma alanına kişi davet edin](/workspaces/invite-team)
- [Yerleşik ve özel çalışma alanı rollerini seçin](/workspaces/roles)
- [Üye kaldırın, ayrılın veya çalışma alanını silin](/workspaces/member-removal)
