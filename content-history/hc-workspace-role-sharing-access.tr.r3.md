---
{
  "articleId": "hc-workspace-role-sharing-access",
  "locale": "tr",
  "revision": 3,
  "title": "Özel role paylaşım izinleri verin",
  "summary": "Özel rolün bağlantı oluşturma, görüntüleme, yönetme ve analiz erişimini ayarlayın. Ardından üyeye hangi denetimlerin sunulduğunu tek tek sınayın.",
  "category": "workspaces",
  "articleSlug": "workspace-role-sharing-access",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde yerel depo kanıtlarıyla doğrulandı: role-create paylaşım denetimleri, Dosyalar ve Paylaşıldı sayfa girişleri, paylaşım sahipliği izinleri, analiz ve geçersiz kılma testleri, rol değişikliği bildirimleri. Canlı bağlantı değiştirilmedi.",
  "related": [
    "hc-workspace-roles",
    "hc-workspace-change-role"
  ],
  "keywords": [
    "çalışma alanı rolü paylaşım erişimi",
    "özel rol paylaşım izinleri",
    "paylaşım bağlantısı analiz erişimi",
    "ekip dosya paylaşımı"
  ],
  "sourceRevision": 5,
  "sourceHash": "7b2110e18332c44c3dd9357c6fc5d372c53650b1e649fc5aa2d48d6832f4d9c8"
}
---
Paylaşım erişimi dört anahtara ayrılır. Böylece bu role sahip bir üye, ekip arkadaşlarının tüm bağlantılarını görmeden bağlantı oluşturabilir veya ilgisiz dosya yönetimi izinleri olmadan tüm çalışma alanının bağlantılarını denetleyebilir. Bu denetimleri birlikte ayarlayıp üye hesabından sınayın.

<figure class="help-screenshot"><a href="/screenshots/workspace-role-sharing-access-help-workflow-2026-10-14.webp"><img src="/screenshots/workspace-role-sharing-access-help-workflow-2026-10-14.webp" alt="Dört izin anahtarını Dosyalar paylaşım işlemleri, Shared sayfası görünürlüğü, yönetim ve analizle eşleştiren özel rol paylaşım ayarları." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Rolün bağlantı oluşturmasına, kendi bağlantılarını yönetmesine veya herkesin bağlantılarını denetlemesine göre paylaşım izinlerini Paylaşıldı sayfasına erişimle birleştirin. <a href="/screenshots/workspace-role-sharing-access-help-workflow-2026-10-14.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## İzinleri seçme

**Özel rol oluştur** veya **Özel rolü düzenle** içindeki ilgili anahtarlar şunlardır:

- **Paylaşım bağlantısı oluştur** paylaşım işlemlerini gösterir; erişilebilir dosya ve klasörler için herkese açık veya özel bağlantı oluşturmaya izin verir.
- **Kendi paylaşım bağlantılarını görüntüle** üyeye kendi oluşturduğu bağlantıların istatistiklerini görme, bu bağlantıları düzenleme veya geçersiz kılma izni verir.
- **Tüm paylaşım bağlantılarını görüntüle** tüm çalışma alanı üyelerinin oluşturduğu bağlantıları gösterir; başkasının bağlantısını yönetmeye ve analiz etmeye izin verir.
- **Paylaşılanlara erişim** Paylaşıldı sayfasını açar. Bu izin yoksa başka paylaşım izni açık olsa bile sayfaya giriş reddedilir.

Sayfa erişimi ile işlem erişimi bağımsızdır. **Dosyalara erişim** ve **Paylaşım bağlantısı oluştur** izinleri olan üye, **Paylaşılanlara erişim** kapalı olsa da Dosyalar içinden **Paylaş** denetimini kullanabilir. Tersine, yalnızca **Paylaşılanlara erişim** bağlantı satırlarını göstermez. Rolde **Kendi paylaşım bağlantılarını görüntüle** veya **Tüm paylaşım bağlantılarını görüntüle** de gerekir.

Olağan bağlantı oluşturanlar için **Kendi paylaşım bağlantılarını görüntüle** kullanın. **Tüm paylaşım bağlantılarını görüntüle** iznini yalnızca kuruluş genelindeki bağlantıları inceleyenlere ekleyin. Hedefi gizlemek bağlantıyı üyenin görünümünden kaldırabilir; tam kilit alıcı URL’sini kullanılamaz kılabilir. Geniş paylaşım görünürlüğü bu denetimleri aşmaz.

## Adımlar

1. **Çalışma alanı ayarları** bölümünü açın. **Mevcut roller** altında özel rolü bulup **Düzenle** seçin.
2. **Paylaşım** grubuna kaydırın. Yukarıdaki sorumluluklara göre **Paylaşım bağlantısı oluştur**, **Kendi paylaşım bağlantılarını görüntüle** veya **Tüm paylaşım bağlantılarını görüntüle** açın.
3. Üyenin çalışma alanı bağlantı panelini kullanması gerekiyorsa **Sayfa erişimi** içinde **Paylaşılanlara erişim** açın.
4. **Dosyalara erişim** ve **Dosya indir** izinlerini ayrı inceleyin. Paylaşım anahtarları dosyalara göz atma veya indirme iznini otomatik vermez.
5. **Değişiklikleri kaydet** seçip **Rol güncellendi — Rol ve izinleri kaydedildi.** onayını doğrulayın.
6. Bu role sahip üyenin oturumunda dosya.dev’i yeniden yükleyip **Dosyalar** ve **Paylaşıldı** açın.
7. Yalnızca **Paylaşım bağlantısı oluştur** izni verilmesi gerekiyorsa gözden çıkarılabilir bir bağlantı oluşturun. Oturumun analizleri görüp göremediğini, bağlantıyı düzenleyip düzenleyemediğini ve geçersiz kılıp kılamadığını kontrol edin.
8. **Tüm paylaşım bağlantılarını görüntüle** amaçlanıyorsa başka üyenin oluşturduğu kontrollü bir bağlantıyı doğrulayın. Aksi hâlde bağlantının gösterilmediğini veya reddedildiğini doğrulayın.

<figure class="help-screenshot"><a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp"><img src="/screenshots/workspace-custom-role-editor-2026-10-12.webp" alt="Bağlantı oluşturma, görünürlük ve Shared sayfasına giriş için Sharing ve Page access gruplarını gösteren özel rol izin düzenleyicisi." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Paylaşım izinleri bağlantı işlemlerini yönetir. Paylaşılanlara erişim ise bu bağlantıların listelendiği sayfaya girişi denetler. <a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Yönetim kuralları ve etkileri

Özel rolü düzenlemek için **Rolleri yönet** gerekir. Yeni açılan izinler düzenleyenin sahip olduğu izinleri aşamaz. Kaydetme reddedilirse **You can't grant permissions you don't hold yourself: ...** döner; reddedilen satırlar belirtilir ve bu izinler uygulanmaz.

Rol tanımı değişince tek üye yerine o role sahip herkes etkilenir. En az bir izin değiştiğinde bu role sahip üyelere uygulama içinde **Your permissions in _workspace_ changed** bildirimi gider. Bildirim düzenleyeni, rolü, kazanılan ve kaldırılan işlemleri belirtir. Paylaşım iznini kaybetmek etkin işi kesintiye uğratabilir; denetimleri doğrulamadan önce üyelerden yeniden yüklemelerini isteyin.

İzni olan başka bir rol yöneticisi değişikliği geri alabilir; ancak aradaki sürede erişim kuralları uygulanır. Testte paylaşım bağlantısını geçersiz kılmak geri alınamaz. Aynı herkese açık URL geri getirilemez. Bu nedenle alıcıların kullandığı etkin bağlantı yerine gözden çıkarılabilir bağlantı oluşturun.

## Testte sorun giderme

- **Paylaş** işlemi yoksa genellikle **Paylaşım bağlantısı oluştur** kapalıdır veya Dosyalar sayfası kullanılamıyordur.
- **Paylaşıldı** sayfası boşsa veya giriş reddediliyorsa **Paylaşılanlara erişim** kapalı olabilir ya da iki görüntüleme izni de yoktur.
- Üyenin kendi bağlantısının analizi için **Kendi paylaşım bağlantılarını görüntüle** veya daha geniş **Tüm paylaşım bağlantılarını görüntüle** gerekir.
- Başka üyenin bağlantısını düzenlemek, analiz etmek veya geçersiz kılmak için **Tüm paylaşım bağlantılarını görüntüle** gerekir. Sahiplik ve **Kendi paylaşım bağlantılarını görüntüle** yalnızca oluşturanın kayıtlarını kapsar.
- Kaydetme başarılı olduğu hâlde eski denetimler kalırsa üye oturumunu yeniden yükleyin; izin önbelleği yenilendikten sonra tekrar deneyin.

## Beklenen sonuç

Test üyesi yalnızca seçilen dört denetimin izin verdiği ölçüde bağlantı oluşturabilir, Paylaşıldı sayfasını açabilir, analizleri inceleyebilir ve kayıtları yönetebilir. Çalışma alanı genelinde görünürlük verilmedikçe diğer üyelerin bağlantıları gösterilmez.

## İlgili rehberler

- [Rolleri anlama](/workspaces/roles)
- [Üye rolünü değiştirme](/workspaces/workspace-change-role)
