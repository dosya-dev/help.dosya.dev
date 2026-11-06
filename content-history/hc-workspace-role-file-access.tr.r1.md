---
{
  "articleId": "hc-workspace-role-file-access",
  "locale": "tr",
  "revision": 1,
  "title": "Özel rolde dosya erişimi verin",
  "summary": "Özel rolün dosya, klasör ve sayfa izinlerini ayarlayın. Fazladan erişim vermeden göz atma, yükleme, indirme, yeniden adlandırma ve silme işlemlerini sınayın.",
  "category": "workspaces",
  "articleSlug": "workspace-role-file-access",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/role-create.tsx, apps/api/src/lib/permissions.ts, apps/web/src/hooks/use-files-listing.ts, packages/test-harness/tests/files.int.test.ts ve packages/test-harness/tests/folders-crud.int.test.ts üzerinden yerel inceleme yapıldı. Canlı ortamda rol değiştirilmedi.",
  "related": [
    "hc-workspace-roles",
    "hc-workspace-change-role"
  ],
  "keywords": [
    "çalışma alanı rolü dosya erişimi",
    "çalışma alanı özel rolleri",
    "dosya.dev yardım",
    "ekip için bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "7fd63c9b6e5d00a380a55d8add2f2a1e8c9677271d6acc0f377c8616763a727b"
}
---
Dosya erişimi, sayfayı açma izni ile işlem izinlerinin birleşimidir. **Dosyalara erişim** dosya tarayıcısını açar; kendiliğinden yükleme, indirme, yeniden adlandırma, klasör oluşturma veya silme izni vermez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-role-file-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-role-file-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-role-file-access-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-role-file-access-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-role-file-access-help-workflow-2026-10-14.webp" alt="Sayfa erişimini, ayrı dosya ve klasör işlemlerini, kendi dosyası veya herhangi bir dosyayı silmeyi ve kapalı izin denemesini gösteren dört adımlı rol şeması." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dosya sayfasına ve gereken her işleme ayrı ayrı izin verin. Ardından gözden çıkarılabilir içerikle yıkıcı işlemlerin sınırlarını sınayın. <a class="workflow-map-full" href="/screenshots/workspace-role-file-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-role-file-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-role-file-access-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

- **Rolleri yönet** izni gerekir. Yalnızca sahip olduğu izinleri açabilir.
- Deneme üyesi ve gözden çıkarılabilir bir dosya ağacı kullanın. Klasör kapsamı, gizli öğeler, kilitler ve rol koşulları geçerliliğini korur.
- **Kendi dosyalarını sil** ve **Herhangi bir dosyayı sil** izinlerini bilinçli ayırın.

## Adımlar

1. Özel rolü **Özel rolü düzenle** ekranında açıp **Dosyalar**, **Klasörler** ve **Sayfa erişimi** bölümlerine ilerleyin.
2. Üyenin dosya sayfasına göz atması gerekiyorsa **Dosyalara erişim** iznini açın.
3. İşin gereğine göre **Dosya yükle**, **Dosya indir**, **Dosyaları yeniden adlandır**, **Klasör oluştur** ve **Klasörleri yeniden adlandır** izinlerini seçin.
4. Yalnızca üyenin oluşturduğu içerik için **Kendi dosyalarını sil** iznini açın. **Herhangi bir dosyayı sil** iznini yalnızca temizlik sorumluluğunu verdiğiniz kişiye güvendiğinizde açın.
5. **Değişiklikleri kaydet** seçeneğini seçip **Rol güncellendi** iletisini bekleyin. Önbellekler güncellendikten sonra deneme üyesinin oturumunu yenileyin.
6. Göz atmayı ve izin verdiğiniz her işlemi sınayın. Reddedildiğini doğrulamak için izin vermediğiniz bir işlemi gözden çıkarılabilir içerikte deneyin.

<figure class="help-screenshot"><a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp"><img src="/screenshots/workspace-custom-role-editor-2026-10-12.webp" alt="“Özel rolde dosya erişimi verin” rehberi için örnek: atamadan önce çalışma alanı izinlerini gösteren dosya.dev özel rol düzenleyicisi." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>“Özel rolde dosya erişimi verin” rehberi için örnek: atamadan önce çalışma alanı izinlerini gösteren dosya.dev özel rol düzenleyicisi. <a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Bağımsız izinler

**Yüklemeye erişim**, yükleme sayfasını ayrı olarak denetler. **Dosya ve klasörleri kilitle** ve **Dosya ve klasörleri gizle** yönetim izinleridir; dosyalara göz atma izni bunları kapsamaz. Protokol erişimi için ayrıca **WebDAV kullan**, **S3 ağ geçidini kullan** veya **SFTP erişimi** gerekir.

Ortak rolü düzenlemek, rolün atandığı tüm üyeleri etkiler. Bir izni kaldırmak, önceden yüklenmiş, yeniden adlandırılmış, paylaşılmış veya çöp kutusuna taşınmış dosyaları geri almaz.

## Beklenen sonuç

Üye yalnızca belirlediğiniz sayfalara girebilir ve seçtiğiniz dosya ile klasör işlemlerini yapabilir. Yıkıcı işlemler ve yönetim denetimleri görünmez ya da reddedilir.

## Sorun giderme

**Dosyalar kullanılamıyor.** Gereken işlem izinlerine ek olarak **Dosyalara erişim** iznini açın.

**Dosya yükle izni var ama yükleme reddediliyor.** Web için **Yüklemeye erişim** iznini, çalışma alanı kotasını, dosya politikasını, rol sınırlarını ve klasör kapsamını denetleyin.

**Yalnızca bazı öğeler silinebiliyor.** **Kendi dosyalarını sil**, dosyayı yükleyen kişiye özeldir. **Herhangi bir dosyayı sil** iznini ancak daha geniş silme erişimi gerekiyorsa kullanın.

## İlgili rehberler

- [Rolleri öğrenin](/workspaces/roles)
- [Üyenin rolünü değiştirin](/workspaces/workspace-change-role)
