---
{
  "articleId": "hc-share-preview-branding",
  "locale": "tr",
  "revision": 1,
  "title": "Çalışma alanı paylaşım markalamasını önizleyin",
  "summary": "Alıcılar için markalamayı kaydetmeden masaüstü ve telefon sayfalarını, kilitli görünümü ve gerçek e-posta şablonunu karşılaştırın.",
  "category": "sharing",
  "articleSlug": "preview-branding",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "Yerel önizleme uygulaması ve uç nokta testlerinden incelendi: apps/web/src/pages/settings/branding.tsx; apps/web/src/pages/settings/branding-share-preview.tsx; apps/web/src/pages/settings/branding.test.tsx; apps/api/src/pages/api/workspaces/[id]/branding/preview-email.ts; apps/api/src/pages/api/workspaces/[id]/branding/preview-email.unit.test.ts. Yayımlanmış üretim önizlemesi denenmedi.",
  "related": [
    "hc-share-branding",
    "hc-create-link"
  ],
  "keywords": [
    "markalama önizlemesi",
    "paylaşım sayfası önizlemesi",
    "çalışma alanı logosu",
    "dosya paylaşımı"
  ],
  "sourceRevision": 6,
  "sourceHash": "128a9fd3a27293b6555e39e98add0abcbb716ecde9a1aeca145c9a6a8cc1a626"
}
---
Markalama önizlemesi paylaşım oluşturmadan, e-posta göndermeden veya erişimi değiştirmeden alıcı görünümünü gösterir. **access_settings** izni olan üyeler sayfa salt okunurken bile yerel **Paylaşım sayfası** görünümünü açabilir. Yetkili düzenleyiciler kaydedilmemiş değişiklikleri de önizleyebilir; sunucunun oluşturduğu **E-posta** görünümünü isteyebilir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/preview-branding-workflow-map-2026-10-14.webp" data-light-href="/screenshots/preview-branding-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/preview-branding-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/preview-branding-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/preview-branding-workflow-map-2026-10-14.webp" alt="Paylaşım sayfası ve E-posta sekmeleri, Masaüstü/Telefon genişlikleri ve Parolayla kilitli testiyle markalama önizleme akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Her sekme ve genişlikte güncel taslağı inceleyin. Oturumsuz paylaşımla karşılaştırmadan önce kaydedin. <a class="workflow-map-full" href="/screenshots/preview-branding-workflow-map-2026-10-14.webp" data-light-href="/screenshots/preview-branding-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/preview-branding-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Web’de **Çalışma alanı ayarları → Markalama** bölümünü açın. Sayfayı yüklemek üyelik ve **access_settings** gerektirir. `can_edit` false iken bile **Görüntüle** düğmesi kullanılabilir. Sona ermiş plan, yönetimin erişimi geri alması veya **manage_branding** olmayan rol de buna dâhildir. Bu durumlarda kayıtlı değerler salt okunur denetimlerde görünür.
2. Düzenleyebiliyorsanız önerilen **Marka adı** ve altı haneli **Marka rengi** seçin. Gerekiyorsa logo yükleyip **Paylaşım sayfasını markala**, **Markalı e-posta** ve **“dosya.dev'e kaydet” düğmesini gizle** ayarlayın. Salt okunur kişi kayıtlı formu önizler. Ad boşsa eksik markalama gerçek alıcılara uygulanmayacağından örnekte dosya.dev görünümü kullanılır.
3. **Önizleme** panelinde **Görüntüle** seçin. Pencere başlığı **Alıcıların gördükleri** ve açıklaması **Örnek dosya ve gönderen. Kaydedilmemiş değişiklikler gösterilir. Alıcılar bunları ancak siz kaydettikten sonra görür.** olur.
4. **Paylaşım sayfası** seçip **Masaüstü** ile **Telefon** arasında geçin. Telefon, benzetimi 390 piksele ayarlar. `Q4-report.pdf` örneğini, 2,4 MB boyutunu, PDF türünü, göndereni, **İndir**, **Bağlantıyı kopyala** ve gizlenmediyse **dosya.dev'e kaydet** kontrol edin. Benzetim, iki uygulama temasında da alıcı sayfasının koyu tema belirteçlerini kullanır. Ayrı açık/koyu paylaşım tasarımı beklemek yerine genişlik denetimlerini kullanın.
5. **Parolayla kilitli** ayarını açın. Kilitli örnekte **Bu dosya parolayla kilitli**, parola alanı, **Kilidi aç** ve **Hesap gerekmez.** görünmelidir. Kilit açılmadan ad, boyut ve gönderen gizlenir; izinli marka öğeleri görünür kalır. Açık örneğe dönmek için anahtarı kapatın.
6. **E-posta** seçin. Yerel sayfa benzetiminden farklı olarak bu sekme taslağı sunucuya gönderir. **access_settings**, **manage_branding**, ücretli markalama hakkı ve erişimi geri alınmamış çalışma alanı gerekir. Uygun olmayan istekte **Branding is available on paid plans.**, kapalı alanda **Branding has been disabled for this workspace. Contact support.**, eksik düzenleme izninde **You do not have permission to change branding** döner. İstek son taslak değişiminden sonra 400 ms bekler. O sırada **E-posta oluşturuluyor…**, oluşturma hatasında **E-posta önizlemesi oluşturulamadı.** görünür.
7. E-posta üstbilgisini, logoyu ve çalışma alanı adını inceleyin. Marka rengi e-postaya uygulanmaz; örnek siyah beyazdır. Gönderen adresi `noreply@dosya.dev` kalır. Önizlemek örneği göndermez.
8. Pencereyi kapatıp kesilen adı, düşük kontrastlı rengi veya uygunsuz logoyu düzeltin; **Görüntüle** seçeneğiyle önizlemeyi yeniden açın. Sonuç uygunsa ayarlar sayfasında **Markalamayı kaydet** seçin. Logo yükleme/kaldırma zaten uygulanmıştır. Ad, renk ve anahtarlar bu kaydetmeyi gerektirir.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-security-2026-10-12.webp"><img src="/screenshots/workspace-policy-security-2026-10-12.webp" alt="Alıcı güvenlik denetimlerinin ayarlı kaldığını doğrulamak için markalama önizlemesiyle birlikte kullanılan çalışma alanı ilke ekranı." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Görsel önizleme parola, alıcı, süre veya indirme denetimini uygulamayı değil, görünümü gösterir. Erişim ilkesini ayrıca inceleyin. <a href="/screenshots/workspace-policy-security-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Önizleme neleri kanıtlamaz?

Paylaşım sayfası örneği, alıcı ekranının tarayıcıdaki yerel yansımasıdır. E-posta paneli sunucudaki şablon oluşturucudan gelir; yetkili düzenleyicilerle sınırlıdır. İkisi de erişim günlüğü oluşturmaz, e-posta göndermez, markalama ayarı yazmaz, gerçek bağlantı belirtecini doğrulamaz veya posta kutusuna iletimi kanıtlamaz. Örnek değerleri sabit olduğundan olağandışı uzun gerçek dosya adının nasıl sığacağını da gösteremez.

## Kaydettikten sonra doğrulayın

Hassas olmayan içerik için etkin bir bağlantı oluşturun veya mevcut olanı kullanın. Oturumsuz açıp çalışma alanı adını, logosunu, vurguyu, düğmeleri ve kilitli durumu taslakla karşılaştırın. E-posta markalaması önemliyse kontrolünüzdeki adrese test paylaşımı gönderip gelen üstbilgiyi, gönderen adını ve `noreply@dosya.dev` adresini kontrol edin. Bu canlı karşılaştırma kayıtlı ayarların, özellik hakkının ve alıcıya iletimin uyduğunun kanıtıdır.

## Beklenen sonuç

İki önizleme sekmesi, içerik göndermeden veya çalışma alanını değiştirmeden güncel taslağı gösterir. **Markalamayı kaydet** sonrasında izinli alıcı alanları bu taslağı kullanır; erişim korumaları bağımsız çalışır.

## İlgili kılavuzlar

- [Paylaşım sayfası markalamasını özelleştirin](/sharing/custom-branding)
- [Paylaşım bağlantısı oluşturun](/sharing/create-link)
- [Paylaşım bağlantısı analizini okuyun](/sharing/analytics)
