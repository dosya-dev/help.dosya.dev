---
{
  "articleId": "hc-workspace-create-custom-role",
  "locale": "tr",
  "revision": 1,
  "title": "Çalışma alanı için özel rol oluşturun",
  "summary": "İzinleri, erişim koşullarını ve kullanım sınırlarını belirleyerek özel bir çalışma alanı rolü oluşturun. Ardından rolün atanabildiğini doğrulayın.",
  "category": "workspaces",
  "articleSlug": "workspace-create-custom-role",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde özel rol düzenleyicisi, izin kaydı, rol oluşturma/güncelleme API'leri, izin verme sınırları, girdi doğrulayıcıları ve rol entegrasyon testleriyle yerel kaynak doğrulaması yapıldı. Canlı ortamda rol oluşturulmadı.",
  "related": [
    "hc-workspace-roles",
    "hc-workspace-change-role"
  ],
  "keywords": [
    "çalışma alanında özel rol oluşturma",
    "özel rol izinleri",
    "çalışma alanı erişim koşulları",
    "bulut depolama rolleri"
  ],
  "sourceRevision": 6,
  "sourceHash": "f8c6b874040d41c4d8ea7924ca8b436a99f948a5974df466014ecd194f65d3eb"
}
---
Özel rol, çalışma alanı izinlerini isteğe bağlı ağ, zaman ve kullanım kısıtlarıyla birleştirir. Yerleşik Sahip, Yönetici, Üye ve Görüntüleyen rollerinin izinleri işin gerektirdiğinden geniş veya dar kaldığında özel rol oluşturun.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-create-custom-role-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-create-custom-role-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-create-custom-role-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-create-custom-role-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-create-custom-role-workflow-map-2026-10-14.webp" alt="Rol adından izinlere, erişim koşullarına, kullanım sınırlarına ve atanabilirlik denetimine uzanan özel çalışma alanı rolü oluşturma akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>İş için gereken en az izni belirleyin, çalışma sınırlarını ekleyin ve rolü birine atamadan önce kaydedin. <a class="workflow-map-full" href="/screenshots/workspace-create-custom-role-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-create-custom-role-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-create-custom-role-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Gereksinimler ve sınırlar

Rolü oluşturan çalışma alanı üyesi **Rolleri yönet** iznine sahip olmalıdır. Yalnızca kendi izinlerini verebilir. Bu sınırı aşan satırlar **Bu izne sahip olmadığınız için başkasına veremezsiniz.** uyarısıyla devre dışıdır. Eski veya özel bir istek arayüzü aşarsa sunucu izin verilmeyen anahtarları belirtir.

1–50 karakter uzunluğunda bir rol adı seçin. Yeni rolün tüm izinleri başlangıçta kapalıdır ve rol yalnızca bu çalışma alanı için oluşturulur. Kaydetmek, rolü mevcut veya davet edilmiş hiçbir üyeye atamaz.

Düzenleyici 36 denetimi **Dosyalar**, **Klasörler**, **Paylaşım**, **Ekip**, **Çalışma alanı bilgileri**, **Çalışma alanı sınırları**, **Çalışma alanı genel ayarları**, **Dosya yönetimi**, **Sayfa erişimi** ve **Protokol erişimi** altında gruplar. Bir işlem ile onu sunan sayfanın izinleri ayrı olabilir. Örneğin **Paylaşım bağlantısı oluştur** ve **Paylaşılanlara erişim**, iş akışının farklı bölümlerini sağlar.

## Adımlar

1. **Ekip** bölümünü açın. **Rol rehberi** içinden **Özel rol oluştur** seçin veya **Çalışma alanı ayarları** içindeki roller bölümünü açın.
2. **Rol bilgileri** bölümünde **Rol adı** alanına `External reviewer` gibi belirgin ad girin.
3. **İzinler** altında yalnızca gereken işlem ve sayfaları açın. **Herhangi bir dosyayı sil**, **Rolleri yönet**, **Dosya ve klasörleri kilitle** ve **Dosya ve klasörleri gizle** gibi yıkıcı işlemlere dikkat edin.
4. Ağ sınırı gerekiyorsa **İzin verilen IP aralıkları** alanına virgülle ayrılmış CIDR değerleri ekleyin. REST ve senkronizasyon isteklerinde istek adresi denetlenir. WebDAV ve S3 bunu ağ geçitlerinde uygular. SFTP ağ geçidi üyenin asıl adresini doğrulayamadığından, izin verilen IP listesi olan rollere erişim vermez.
5. İsterseniz **Etkin saatlerle sınırla** seçeneğini açıp saat dilimini, günleri ve saat aralığını seçin.
6. **Kullanım sınırları** altında sınırsız kullanım için alanı boş bırakın veya **Dakikalık istek sayısı**, **Günlük veri çıkışı (GB)**, **En büyük dosya boyutu (MB)** ve **En fazla eşzamanlı aktarım sayısı** için pozitif değerler girin.
7. **Rol oluştur** seçeneğini seçip **Rol oluşturuldu — Yeni rolünüz atanmaya hazır.** iletisini bekleyin.
8. **Mevcut roller** bölümünde satırın **özel** olarak işaretlendiğini ve açık izin sayısının seçiminizle eşleştiğini doğrulayın.

<figure class="help-screenshot"><a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp"><img src="/screenshots/workspace-custom-role-editor-2026-10-12.webp" alt="Rol bilgilerini, gruplandırılmış izinleri, isteğe bağlı erişim koşullarını ve kullanım sınırı alanlarını gösteren özel rol düzenleyicisi." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Düzenleyici izinleri ve kısıtları birlikte kaydeder. Boş bırakılan kullanım alanlarında rol düzeyinde sınır yoktur. <a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Kısıtlar birlikte nasıl uygulanır?

Rol koşulları, o rolün atandığı tüm üyeler için geçerlidir. API anahtarına özel kısıtlarla rol kısıtlarının kesişimi uygulanır; hiçbiri diğerinin sınırlarını genişletemez. Dört kullanım sınırı tüm protokolleri kapsar. İzin verilen IP listesi REST, senkronizasyon, WebDAV ve S3 erişimini sınırlar. SFTP asıl istemci adresini doğrulayamadığından bu rol için kullanılamaz.

Rol henüz kimseye atanmadığı için oluşturulunca bildirim gönderilmez. Yönetici daha sonra atanmış bir özel rolün izinlerini değiştirirse rolün tüm üyelerine kazanılan ve kaybedilen izinleri açıklayan uygulama içi bildirim gider. Koşul veya kullanım sınırı değişiklikleri şu anda bu izin değişikliği bildirimini oluşturmaz.

## Rol oluşturma hatasını giderin

- **Rol adı gerekli.**: Baştaki ve sondaki boşluklar çıkarıldığında ad boş kalmıştır.
- **Role name too long (max 50)**: Daha kısa bir ad gerekir.
- **You don't have permission to manage roles**: Rolünüzde **Rolleri yönet** izni yoktur.
- **You can't grant permissions you don't hold yourself: ...**: Sahip olmadığınız izinleri listeler. Bunları kapatın veya çalışma alanı sahibinden rolü oluşturmasını isteyin.
- **Sunucuya ulaşılamadı. Bağlantınızı kontrol edip yeniden deneyin.** İşlem doğrulanmadı. Yeniden bağlanıp bir kez daha gönderin.

Özel rolü silebilmek için atanmış tüm üyeleri başka rollere taşımanız, bu rolü kullanan her bekleyen daveti ve etkin davet bağlantısını geçersiz kılmanız gerekir. Silme işlemi rol tanımını kalıcı olarak kaldırır. Bu yüzden silmeden önce üyelerin rollerini değiştirin.

## Beklenen sonuç

Özel rol **Mevcut roller** bölümünde görünür, beklediğiniz izin sayısını gösterir ve erişim koşullarıyla sayısal sınırları korur. Rol, uygun üye ve davetlerdeki rol seçicilerinden atanabilir.

## İlgili rehberler

- [Rolleri öğrenin](/workspaces/roles)
- [Üyenin rolünü değiştirin](/workspaces/workspace-change-role)
