---
{
  "articleId": "hc-share-branding",
  "locale": "tr",
  "revision": 1,
  "title": "Paylaşım sayfası markalamasını özelleştirin",
  "summary": "Çalışma alanına logo, ad, renk ve kalıcı paylaşım adı ekleyin. Paylaşılan dosya ve e-postada alıcının göreceği marka ayrıntılarını belirleyin.",
  "category": "sharing",
  "articleSlug": "custom-branding",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "Yerel markalama arayüzü, özellik hakkı, paylaşım adı, logo, e-posta şablonu ve API testi kaynaklarıyla incelendi: apps/web/src/pages/settings/branding.tsx; apps/api/src/pages/api/workspaces/[id]/branding.ts; apps/api/src/pages/api/workspaces/[id]/branding/logo.ts; apps/api/src/pages/api/workspaces/[id]/branding/handle.ts; apps/api/src/lib/branding/entitlement.ts; apps/api/src/lib/branding/handle.ts. Bu markalama işleminin üretim davranışı kontrol edilmedi.",
  "related": [
    "hc-share-preview-branding",
    "hc-create-link"
  ],
  "keywords": [
    "paylaşım markalaması",
    "özel logo",
    "paylaşım sayfası renkleri",
    "dosya paylaşımı"
  ],
  "sourceRevision": 6,
  "sourceHash": "cfa46a0f94c190fa069b11993944087875e490c6c8179f1871b89131ae38b2f7"
}
---
Çalışma alanı markalaması, alıcıya görünen paylaşımlara ad, logo, renk ve kalıcı paylaşım adı ekleyebilir. Erişimi yine parola, geçerlilik süresi, belirli alıcı ve indirme denetimleri belirler.

Markalama Starter ve üstü ücretli planlarda sunulur. Değiştirmek için hem **access_settings** hem **manage_branding** gerekir. Yalnızca biri olan özel rol kaydedemez veya yükleyemez. Çalışma alanı paylaşım adını yalnızca sahip alabilir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/custom-branding-workflow-map-2026-10-14.webp" data-light-href="/screenshots/custom-branding-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/custom-branding-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/custom-branding-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/custom-branding-workflow-map-2026-10-14.webp" alt="Logo yükleme, ad ve renk alanları, alıcı anahtarları, kalıcı paylaşım adı alma, önizleme ve kaydetmeyle çalışma alanı Markalama akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Önce görsel kimliği ayarlayın, hangi alıcı alanlarının kullanacağını seçin. Sonucu önizleyip metin ve anahtar değişikliklerini kaydedin. <a class="workflow-map-full" href="/screenshots/custom-branding-workflow-map-2026-10-14.webp" data-light-href="/screenshots/custom-branding-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/custom-branding-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Web’de **Çalışma alanı ayarları → Markalama** bölümünü açın. Salt okunur üye kayıtlı değerleri görebilir ama **Bu ayarları görebilirsiniz ancak rolünüzün değiştirme izni yok.** alır. Erişimi geri alınmış çalışma alanı ise **Bu çalışma alanında markalama kapalı. Değerleriniz aşağıda gösterilir ancak değiştirilemez. Nedenini öğrenmek için destek ekibine ulaşın.** gösterir.
2. **Logo** altında **Yükle** seçin. En fazla 2 MiB PNG, JPEG veya WebP kullanın. SVG’de **SVG logolar kabul edilmez. Logonuzu PNG, JPEG veya WebP görseli olarak dışa aktarın.**, desteklenmeyen türde **PNG, JPEG veya WebP görseli kullanın.**, boş dosyada **That file is empty.**, büyük görselde **Logolar en fazla 2 MB olmalı.** döner. Yükleme hemen uygulanıp önceki herkese açık logo kimliğini değiştirir; son kaydetmeyi beklemez.
3. **Marka adı** girin. Alıcıya markalama uygulanmadan önce gereklidir. En fazla 48 karakter kabul eder; satır sonu veya denetim karakteri içeremez. İlgili mesajlar **Marka adı en fazla 48 karakter olabilir.** ve **Marka adı satır sonu veya denetim karakteri içeremez.** olur. Kayıtlı ad yoksa renk/logo olsa da paylaşım ve e-posta dosya.dev varsayılanlarını kullanır.
4. **Marka rengi** için `#` ile başlayan altı haneli onaltılık değer, örneğin `#B4472E` ayarlayın. Alan **# ile başlayan altı haneli bir onaltılık renk kodu kullanın.** bildirir. Vurgu paylaşım sayfasına uygulanır; markalı e-posta siyah beyaz kalır.
5. **Paylaşım sayfası ve bağlantıları** ayarlayın. **Paylaşım sayfasını markala**, çalışma alanı adını, logosunu, vurguyu ve alınmış paylaşım adını açar. **“dosya.dev'e kaydet” düğmesini gizle**, alıcının o işlemini yalnızca sayfa markalaması açıkken kaldırır. **Download** veya **Copy link** gizlenmez.
6. **E-posta** altında, gönderim e-postası ad ve logoyu kullanmalıysa **Markalı e-posta** ayarını açın. Görünen gönderen adı değişir; adres `noreply@dosya.dev` kalır. Konu, gönderen ve öğelerden oluşur: örneğin **Firat shared a file with you: Q4-report.pdf**. Markalama konu kalıbını değiştirmez.
7. Paylaşım adı yoksa **Paylaşım adı** altına 3–30 küçük ASCII harfi, rakam veya tek tire girin. Harf/rakamla başlayıp bitmelidir. Ardışık tire veya ayrılmış sözcük içeremez. Kullanılabilirlik 400 ms sonra kontrol edilir. Önce **Kontrol ediliyor…**, alınabiliyorsa **Bu paylaşım adı kullanılabilir.** görünür.
8. **Paylaşım adını al** seçip **Bu paylaşım adı alınsın mı?** onayını inceleyin; **Kalıcı olarak al** kullanın. Yalnızca sahibin yapabildiği bu işlem arayüzden değiştirilemez. Markalama veya alan sonra kapansa da ad ayrılmış kalır; değiştirmek için destek gerekir. Beklenen retler: **Only the workspace owner can claim a share handle.**, **That handle is taken. Pick another.**, **This workspace already has a share handle. Contact support to change it.**
9. Taslağı **Önizleme → Görüntüle** ile inceleyip **Markalamayı kaydet** seçin. Başarılı kaydetme **Kaydedildi — Markalamanız güncellendi.** bildirir. İstek tamamlanamazsa **Kaydedilemedi.** ile API nedeni veya **Sunucuya ulaşılamadı. Yeniden deneyin.** görünür.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-security-2026-10-12.webp"><img src="/screenshots/workspace-policy-security-2026-10-12.webp" alt="Markalı paylaşımın etkin çalışma alanı erişim ilkesine uyduğunu doğrulamak için çalışma alanı güvenlik örneği." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Marka görünümü, alıcı erişimini belirleyen çalışma alanı izinleri ve bağlantı korumalarının yerine geçmez. <a href="/screenshots/workspace-policy-security-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Kayıtlı markayı doğrulayın

Hassas olmayan içerik için oluşturulmuş paylaşım URL’sini oturum açılmamış tarayıcıda açın. Kayıtlı adın ve varsa logonun göründüğünü, vurgu renginde denetimlerin okunabildiğini, markalama açıkken alınmış `@handle` değerinin URL’de olduğunu doğrulayın. Korunan bağlantılar parola veya tek kullanımlık kod istemeye devam etmelidir.

Ücretli plan sona erdiğinde markalama uygulanmaz; kayıtlı değerler korunur. Uygun plana dönmek yeni yükleme olmadan geri getirir. Yönetimden erişimi geri almak da markayı gizleyip düzenlemeyi önler.

## Markalamayı kaldırın veya sıfırlayın

Logo altındaki **Kaldır** hemen uygulanır. **dosya.dev'e dön → Sıfırla**, ad, renk ve logoyu temizler; üç markalama anahtarıyla kalıcı paylaşım adı değişmez. Geri alma yoktur. Yanlışlıkla sıfırladıysanız adı yeniden girip yeni logo yükleyin. Tam sıfırlama **Sıfırlandı — Adınız, renginiz ve logonuz temizlendi.** bildirir. Metin alanları temizlendikten sonra nesne silinemiyorsa **Kısmen sıfırlandı — Adınız ve renginiz temizlendi ancak logo kaldırılamadı.** görünür.

## Beklenen sonuç

Çalışma alanının özellik hakkı sürüyorsa ve markalama açıksa yeni ve mevcut etkin URL’ler kayıtlı alıcı görünümüyle açılır. Erişim kısıtları, dosya baytları ve önceden indirilmiş kopyalar etkilenmez.

## İlgili kılavuzlar

- [Çalışma alanı markalamasını önizleyin](/sharing/preview-branding)
- [Paylaşım bağlantısı oluşturun](/sharing/create-link)
- [Hassas gönderimi denetleyin](/sharing/audit-delivery)
