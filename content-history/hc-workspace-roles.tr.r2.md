---
{
  "articleId": "hc-workspace-roles",
  "locale": "tr",
  "revision": 2,
  "title": "Yerleşik ve özel çalışma alanı rollerini seçin",
  "summary": "Sahip, Yönetici, Üye ve Görüntüleyen erişimini karşılaştırın; özel rol oluşturun ve amaçladığınızdan fazla erişim vermeden rol atayın.",
  "category": "workspaces",
  "articleSlug": "roles",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "Mevcut Ekip rol denetimleri, rol rehberi, özel rol düzenleyicisi ve izin verme sınırı 2026-10-12 tarihinde yerel web uygulaması ve API ile karşılaştırıldı. Ekran görüntüsü verileri yalıtılmış ve temsilidir; canlı ortamda rol değiştirilmedi.",
  "related": [
    "hc-invite-team",
    "hc-workspace-invite-links",
    "hc-workspace-folder-access"
  ],
  "keywords": [
    "çalışma alanı rolü",
    "özel rol",
    "izinler",
    "sahip",
    "yönetici",
    "üye",
    "görüntüleyen"
  ],
  "sourceRevision": 1,
  "sourceHash": "5b036554159ae6229d88797de5ce33bbc73c4514078043a9d594b6e1c9f6caae"
}
---
Çalışma alanı rolü, üyenin kullanabileceği sayfaları ve işlemleri belirler. İhtiyacı karşılayan en az izinli yerleşik rolle başlayın. Yerleşik roller kişiye gereksiz izinler veriyorsa veya gereken bir izni içermiyorsa özel rol oluşturun.

Klasör erişimi ayrı bir sınırdır. Rol, kişinin neler yapabileceğini; klasör kısıtlaması ise çalışma alanının hangi bölümünü görebileceğini belirler.

## Başlamadan önce

- Doğru çalışma alanını seçip **Ekip** bölümünü açın.
- Özel rol oluşturmak, başka bir üyenin rolünü değiştirmek veya klasör erişimi belirlemek için **Rolleri yönet** izni gerekir.
- Yalnızca sahip olduğunuz izinleri verebilirsiniz. Bu kural özel roller ve davet bağlantıları için de geçerlidir.
- Kendi rolünüzü değiştiremez veya üye rol seçicisinden **Sahip** atayamazsınız. Gerektiğinde Çalışma alanı ayarlarından sahipliği devredin.
- Kişinin dosya, klasör, paylaşım, Ekip, ayarlar ve protokol erişimi ihtiyaçlarını inceleyin.

## Yerleşik roller

Ekip bölümündeki **Rol rehberi** yerleşik rolleri özetler:

- **Sahip** tam denetime, faturalandırma sorumluluğuna ve çalışma alanını silme iznine sahiptir. Çalışma alanının tek sahibi vardır.
- **Yönetici** üyeleri ve çalışma alanı dosyalarını yönetebilir. İşlemler için geniş izinler sunar.
- **Üye** çalışma alanı ilkeleri çerçevesinde yükleme ve paylaşım yapabilir, kendi çalışmalarını yönetebilir.
- **Görüntüleyen** yazma erişimi olmadan görüntüleme ve indirme içindir.

Geçerli çalışma alanı izinleri için esas alınacak kaynak, **Ayarlar → Roller ve izinler** içindeki izin tablosudur. Kararınız belirli bir işleme bağlıysa bu tabloyu inceleyin.

## Adımlar: Üyenin rolünü değiştirme

1. **Ekip** bölümünü açıp kişiyi **Üyeler** altında bulun.
2. Üyenin satırındaki rol seçicisini açın.
3. Yeni yerleşik veya özel rolü seçin.
4. **Rol güncellendi** onayını bekleyin.
5. Üye satırının yeni rolü gösterdiğini kontrol edin.
6. Üyeden ilgili sayfayı yenilemesini veya yeniden açmasını isteyin. İzin önbelleklerinin etkin oturumlar arasında güncellenmesi kısa bir süre alabilir.

Sizde bulunmayan izinleri içeren rol kullanılamaz. Sahiplik devir akışıyla değiştirildiği için sahibin satırında rozet gösterilir.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-team-overview-2026-10-12.webp">
    <img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="dosya.dev Ekip sayfasında üye satırlarındaki yerleşik ve özel roller ile Owner, Admin, Member ve Viewer rol rehberi." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>Başka bir üyenin satırındaki rol seçicisini kullanın. Sağdaki Rol rehberi yerleşik rolleri özetler ve özel rol düzenleyicisine bağlantı verir. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption>
</figure>

## Adımlar: Özel rol oluşturma

1. **Ekip** bölümündeki Rol rehberinden **Özel rol oluştur** seçin. **Ayarlar → Roller ve izinler** bölümünü açıp **Rol ekle** seçeneğini de kullanabilirsiniz.
2. **Rol adı** alanına “Dış değerlendirici” veya “Yükleme koordinatörü” gibi açık bir ad girin. Kişinin adı yerine sorumluluğunu belirtin.
3. Her izin grubunu inceleyip yalnızca gereken işlemleri açın.
4. Gerekli **Sayfa erişimi** izinlerini ekleyin. Örneğin dosya izni tek başına Dosyalar sayfasına erişim sağlamaz.
5. WebDAV, S3 ve SFTP protokol erişimini inceleyin. Rol için gerekmeyen protokolleri kapalı bırakın.
6. Gerekirse izin verilen IP adresleri veya etkin saatler gibi rol erişim koşulları belirleyin.
7. Gerekirse dakikalık istek, günlük veri çıkışı, en büyük dosya boyutu veya eşzamanlı aktarım sayısı için kullanım sınırları belirleyin.
8. **Rol oluştur** seçin.
9. **Ekip** bölümüne dönüp yeni rolü bir üyeye, e-posta davetine veya davet bağlantısına atayın.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp">
    <img src="/screenshots/workspace-custom-role-editor-2026-10-12.webp" alt="dosya.dev özel rol oluşturma sayfasında External reviewer rol adı ve gruplandırılmış dosya ve klasör izin anahtarları." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>Sorumluluğu adlandırın, ardından izinleri grup grup açın. Rolü oluşturmadan önce formun tamamını inceleyin. <a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption>
</figure>

## Beklenen sonuç

Değiştirilen üye satırı yeni atanan rolü gösterir. Yeni özel rol, çalışma alanının rol tablosunda ve uygun atama ve davet seçicilerinde görünür.

Üyenin erişimi; rol izinleri, çalışma alanı ilkeleri, varsa klasör kısıtlaması ve erişim koşullarının kesişimiyle belirlenir. Rol bu ek sınırları geçersiz kılmaz.

## Sınırlar ve izin kuralları

- **Sahip** rol seçicisinden veya davetten atanmaz; sahiplik devredilir.
- Ekip bölümünden kendi rolünüzü değiştiremezsiniz.
- Özel rol, oluşturulduğu çalışma alanına aittir.
- Sahip olmadığınız bir izni veremezsiniz.
- Yerleşik roller incelenebilir, ancak özel roller gibi düzenlenemez.
- Üyeler veya davetler özel rolü hâlâ kullanıyorsa silme işlemi reddedilebilir. Önce bunlara başka roller atayın.
- Bir izni kaldırmak üyenin çalışmasını anında kesintiye uğratabilir. Geniş kapsamlı değişiklikten önce etkin aktarımları ve entegrasyonları inceleyin.

## Sorun giderme

**Rol yönetimi denetimleri yok.** Geçerli rolünüzde **Rolleri yönet** izni yoktur veya sayfa kısıtlanmıştır. Değişikliği çalışma alanı sahibinden isteyin.

**İzin anahtarı devre dışı.** Bu izne sahip olmadığınız için veremezsiniz. Rolü sahip veya yeterli izne sahip bir yönetici oluşturmalıdır.

**Rol kaydediliyor ama sayfaya hâlâ erişilemiyor.** İşlem izniyle birlikte **Sayfa erişimi** izinlerini inceleyin. Klasör erişimini, çalışma alanı ilkelerini ve rol koşullarını da kontrol edin.

**Üyenin eski erişimi sürüyor gibi görünüyor.** Üye satırında yeni rolü doğrulayın. Kişiden uygulamayı yenilemesini veya istemciyi yeniden bağlamasını isteyin. Sorun sürerse özel destek görüşmesi için sayfayı, işlemi ve ret iletisini aynen kaydedin.

**Rol silinemiyor.** Bu rolü kullanan üyelere, bekleyen davetlere ve etkin davet bağlantılarına başka rol atayıp yeniden deneyin.

## Sık sorulan sorular

### Özel rol, oluşturan kişiden daha fazla izne sahip olabilir mi?

Hayır. Sunucu, rolü oluşturan veya atayan kişinin izinlerini kontrol eder ve bu sınırı aşan izinleri reddeder.

### Görüntüleyen her dosyayı otomatik olarak görür mü?

Görünen klasör ağacını yalnızca rol belirlemez. Gizli öğeler, kilitler, çalışma alanı ilkeleri ve isteğe bağlı klasör kısıtlaması erişimi daha da sınırlayabilir.

### Özel rolü başka çalışma alanında kullanabilir miyim?

Hayır. Rolü her çalışma alanında ayrı oluşturup inceleyin.

## İlgili rehberler

- [Çalışma alanına kişi davet etme](/workspaces/invite-team)
- [Çalışma alanı davet bağlantılarını güvenle kullanma](/workspaces/invite-links)
- [Çalışma alanı üyesini tek klasörle sınırlama](/workspaces/folder-access)
