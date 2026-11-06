---
{
  "articleId": "hc-workspace-branding",
  "locale": "tr",
  "revision": 1,
  "title": "Çalışma alanı markalamasını ayarlayın",
  "summary": "Ücretli planlarda çalışma alanı markalamasını ayarlayın, paylaşım sayfası ve e-postaları önizleyin, görsel sınırlarını ve kalıcı paylaşım adı kurallarını öğrenin.",
  "category": "workspaces",
  "articleSlug": "branding",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/pages/settings/branding.tsx, apps/api/src/pages/api/workspaces/[id]/branding.ts, branding/logo.ts, branding/handle.ts, branding/preview-email.ts, apps/api/src/lib/branding/entitlement.ts ve 0196 numaralı geçiş ile karşılaştırıldı. Yalnızca yerel kaynak incelemesi yapıldı. Üretimde işlem yapılmadı.",
  "related": [
    "hc-share-branding",
    "hc-share-preview-branding"
  ],
  "keywords": [
    "çalışma alanı markalaması",
    "çalışma alanı logosu",
    "marka ayarları",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "f0329dea3ed23e40cf999cc4b52b9119b25682db1eed8f674cd3e8e6622b0c27"
}
---
Çalışma alanı markalaması, alan dışındaki kişilerin herkese açık paylaşım sayfalarında ve paylaşım bildirimi e-postalarında gördüklerini değiştirir. Ücretli planlarda kullanılabilir. Ücretsiz planda dosya.dev markalaması kalır.

Yerleşik Sahip ve Yönetici rolleri, hem **Ayarlara erişim** hem de **Markalamayı yönet** iznine sahip oldukları için markalamayı değiştirebilir. Özel rolde iki izin de gerekir. Kalıcı paylaşım adını yalnızca çalışma alanı sahibi alabilir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/branding-workflow-map-2026-10-14.webp" data-light-href="/screenshots/branding-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/branding-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/branding-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/branding-workflow-map-2026-10-14.webp" alt="Çalışma alanı markalamasında Ayarla ile başlayıp paylaşım sayfasını önizleme ve adı, logoyu, rengi kaydetme akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Kaydetmeden önce canlı alıcı önizlemesini kullanın. Logo hemen yüklenir. Ad, renk ve anahtarlar **Markalamayı kaydet** işlemini bekler. <a class="workflow-map-full" href="/screenshots/branding-workflow-map-2026-10-14.webp" data-light-href="/screenshots/branding-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/branding-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Her kontrolün etkisi

| Kontrol | Kural ve alıcının gördükleri |
| --- | --- |
| **Logo** | Yalnızca PNG, JPEG veya WebP, en fazla 2 MiB (2.097.152 bayt). Boş dosyalar, GIF ve SVG kabul edilmez. Başarılı yükleme, herkese açık logoyu hemen değiştirir. |
| **Marka adı** | Özel markalamanın görünmesi için gereklidir. Başındaki ve sonundaki boşluklar kırpılır, en fazla 48 karakter olabilir. Satır sonu veya denetim karakteri içeremez. |
| **Marka rengi** | `#B4472E` gibi isteğe bağlı altı haneli onaltılık değer. Paylaşım sayfasına vurgu rengi verir. E-posta siyah beyaz kalır. |
| **Paylaşım sayfası ve bağlantıları** | Herkese açık sayfada ad, logo ve rengi gösterir. Alınmış paylaşım adını URL içinde kullanır. |
| **E-posta** | Üst başlıkta ve görünen gönderen adında marka adını kullanır. Adres `noreply@dosya.dev` olarak kalır, konu satırlarında dosya.dev adı bulunur. |
| **“dosya.dev'e kaydet” düğmesini gizle** | Bu düğmeyi yalnızca paylaşım sayfası markalaması açıkken kaldırır. |

## Adımlar

1. Doğru çalışma alanında **Ayarlar → Çalışma alanı bilgileri** bölümünü açıp **Markalama** satırını bulun.
2. **Ayarla** seçeneğini seçin. Satırda **Markalama, Starter ve üstü planlarda kullanılabilir.** yazıyorsa sahibin güncel planı özelliği içermez. **Ayarla** devre dışıysa rolü inceleyin. Alan, markalamanın devre dışı bırakıldığını söylüyorsa destekle iletişime geçin.
3. Hassas bilgi içermeyen bir logo yükleyin. Saydam kenar boşlukları, kırpma ve karşıtlığın iki temada da uygun olduğunu önizlemeden doğrulayın.
4. **Marka adı** ve isteğe bağlı olarak **Marka rengi** girin. Logo, renk veya alıcı anahtarlarının etkili olması için ad bulunmalıdır.
5. Kuruluşun onayladığı yüzeyler için **Paylaşım sayfası ve bağlantıları**, **E-posta** ve **“dosya.dev'e kaydet” düğmesini gizle** seçimlerini yapın.
6. **Önizleme → Görüntüle** seçeneğini açın. Paylaşım önizlemesi kaydedilmemiş formu kullanır. E-posta önizlemesi gerçek şablonla oluşturulur, ancak yalnızca tarayıcınıza döndürülür. E-posta gönderilmez.
7. **Markalamayı kaydet** seçeneğini seçin. Ardından alıcı görünümünü incelemek için geçici bir paylaşımı oturum kapalı bir pencerede açın.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-security-2026-10-12.webp"><img src="/screenshots/workspace-policy-security-2026-10-12.webp" alt="Markalama ayarlarının açıldığı etkin çalışma alanını gösteren çalışma alanı ayarları." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Markalama bölümüne girmeden önce etkin çalışma alanının adını doğrulayın. Her çalışma alanı kendi alıcı kimliğini saklar. <a href="/screenshots/workspace-policy-security-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Paylaşım adı alın

Sahip, 3–30 karakterlik bir ad girebilir. Küçük harfler, rakamlar ve tekli kısa çizgilerden oluşmalı, harfle veya rakamla başlayıp bitmeli, ayrılmış veya alınmış adlardan biri olmamalıdır. Kullanılabilirlik sorguları, oturum açmış kişi başına dakikada 30 ile sınırlıdır.

**Kalıcı olarak al** seçeneğinden önce onay penceresini okuyun. Alınan ad, `dosya.dev/s/@yourname/…` biçiminde URL oluşturur. Çalışma alanı arayüzünde değiştirilemez. Markalama iptal edilince serbest kalmaz. Değişiklik için destek gerekir.

## Düzeltme ve sıfırlama

- **PNG, JPEG veya WebP görseli kullanın.** Bildirilen MIME türü veya dosya imzası desteklenmiyordur. Yeni bir raster görsel dışa aktarın.
- **Logolar en fazla 2 MB olmalı.** Kaynak görseli sıkıştırın veya boyutlandırarak 2.097.152 baytın altına indirin.
- **Marka adı en fazla 48 karakter olabilir.** Görünen adı kısaltın. Kaydederken baştaki ve sondaki boşluklar kırpılır.
- **Use a six-digit hex colour, for example #B4472E.** `#` işaretinden sonra altı hanenin tümünü girin.
- **You do not have permission to change branding.** Sahipten **Ayarlara erişim** ve **Markalamayı yönet** izinlerini vermesini veya değişikliği yapmasını isteyin.
- **Branding is available on paid plans.** Sahibin geçerli planında `white_label` özelliği yoktur. Kayıtlı markalama daha sonra plan yükseltildiğinde kullanılabilir.
- **dosya.dev'e dön**, marka adını ve rengini temizler, ardından logoyu kaldırır. Üç anahtar ve kalıcı ad değişmez. Metin sıfırlandıktan sonra logo kaldırılamazsa arayüz **Kısmen sıfırlandı** bildirir. Logoyu kaldırmayı yeniden deneyebilirsiniz.

## Beklenen sonuç

Kaydedilen paylaşım sayfası onaylanmış marka adını, isteğe bağlı logo ve rengi gösterir. Alıcının e-postasında dosya.dev adresi ve konu düzeni korunur. Markalama sayfasını yenilediğinizde kayıtlı değerler gelir. Alınmış paylaşım adı salt okunur kalır.

## İlgili kılavuzlar

- [Paylaşım markalamasını özelleştirme](/sharing/custom-branding)
- [Paylaşım markalamasını önizleme](/sharing/preview-branding)
