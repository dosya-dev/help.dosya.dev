---
{
  "articleId": "hc-desktop-problem-report",
  "locale": "tr",
  "revision": 1,
  "title": "Masaüstü sorun bildirimi gönderin",
  "summary": "Masaüstünde oturum açıp hangi özel verilerin ekleneceğini belirleyin. İsteğe bağlı tanılama bilgileri, ekran görüntüsü ve günlükle hata bildirimi gönderin.",
  "category": "desktop",
  "articleSlug": "desktop-problem-report",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/desktop/src/renderer/components/ReportProblemDialog.tsx, apps/desktop/src/renderer/lib/bug-report.ts, apps/desktop/src/main/bug-report.ts ve apps/api/src/pages/api/support/tickets/index.ts üzerinden yerel olarak doğrulandı. Üretimde gönderim denenmedi, destek talebi oluşturulmadı.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-sync-issues"
  ],
  "keywords": [
    "masaüstü sorun bildirimi",
    "masaüstü uygulama yaşam döngüsü",
    "dosya.dev yardımı",
    "bulut depolama"
  ],
  "sourceRevision": 8,
  "sourceHash": "f643c1bf3f343af9fa49324296802ad925a1b81a500f72c2c25e8706bfd42b4c"
}
---
Masaüstü bildirim formu oturumdaki hesapta özel destek talebi oluşturur. Üç ayrı veri grubunu yönetirsiniz: açıklamanız, mevcut pencerenin isteğe bağlı ekran görüntüsü ve isteğe bağlı tanılama bilgileri veya son uygulama günlüğü.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-problem-report-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-problem-report-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-problem-report-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-problem-report-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-problem-report-workflow-map-2026-10-14.webp" alt="Açıklama, ekran görüntüsü, son günlük, tanılama bilgileri ve Bildirimi gönder kontrolüyle masaüstü hata bildirimi penceresi." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Destek talebi oluşturmadan önce seçili her eki ve tanılama bilgilerinin her satırını inceleyin. <a class="workflow-map-full" href="/screenshots/desktop-problem-report-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-problem-report-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-problem-report-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

- Sorunu bir kez yeniden oluşturun. Beklenen ve gerçekleşen davranışı, tetikleyen en kısa adımları kaydedin.
- Önce oturum açın. Açık değilse pencere **Önce oturum açın, ardından dosya.dev yardımı → Sorunu bildir yolunu izleyerek pencereyi yeniden açın. Bildiriminiz hesabınız üzerinden destek talebi olarak gönderilir.** der.
- Görünen pencereden ve açıklamanızdan parolaları, kurtarma anahtarlarını, API belirteçlerini ve kişisel dosya içeriğini çıkarın.
- Oturum açılan her plan bildirim oluşturabilir. API, hesap başına saatte 5 yeni talebe ve en fazla 10 kapanmamış talebe izin verir.

## Adımlar

1. **Yardım → Sorunu bildir** seçeneğini açın. Pencere başlığı **Hata bildirimi** şeklindedir, webde izleyebileceğiniz destek talebi oluşturduğunu açıklar.
2. **Nasıl bir sorun yaşadınız? Ne olmasını bekliyordunuz?** alanına tam adımları ve hata zamanını yazın. Masaüstü gövdeyi 9.500 karakterle sınırlar, sunucunun 10.000 sınırının altında pay bırakır.
3. **Bu pencerenin ekran görüntüsünü ekle** seçeneğini inceleyin. Varsayılan açıktır, yalnızca **Bildirimi gönder** düğmesine basınca görüntü alır. Görünen içerik özelse işareti kaldırın.
4. Destek istemedikçe **Son günlük kayıtlarını ekle (son 200 satır)** kapalı kalsın. Okuyucu masaüstü günlüğünün sonundan en fazla 64 KiB alıp en yeni 200 satırı tutar. Günlükte senkronize klasör dosyalarının adları olabilir.
5. **Tanılama bilgileri** bölümünü inceleyip gerekirse **Dahil et** işaretini kaldırın. Kartta uygulama sürümü, dağıtım ve CPU mimarisi, sistem sürümü, dil/bölge ayarı, çalışma alanı kimliği, sayfa yolu, hata referansı, hata mesajı ve yalnızca sayılardan oluşan senkronizasyon özeti olabilir.
6. **Bildirimi gönder** seçeneğini seçin. İsteğe bağlı veriler okunup talep yüklenirken pencere açık kalsın.

<figure class="help-screenshot"><a href="/screenshots/desktop-workspace-2026-10-10.webp"><img src="/screenshots/desktop-workspace-2026-10-10.webp" alt="Hata bildirimi açmadan önce etkin hesabı ve çalışma alanını doğrulamak için dosya.dev masaüstü çalışma alanı." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Bildirimin doğru bağlama eklenmesi için önce etkin çalışma alanını doğrulayın. <a href="/screenshots/desktop-workspace-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Gizlilik ve boyut davranışı

Tanılama bilgileri dosya URL’lerini ve yaygın macOS, Linux, Windows hesap yollarını **<path>** ile gizler. Sayfadan sorgu dizgelerini çıkarır, her tanılama metnini 300 karakterle sınırlar. Panelde **Dosyalarınızdan hiçbir şey eklenmez.** yazısı vardır. Bu söz yapılandırılmış tanılama bilgileri içindir. Ekran görüntüsü görünür dosya içeriğini, isteğe bağlı günlük dosya adlarını gösterebilir.

Ekran görüntüsü **window.jpg** adlı tek JPEG olarak gönderilir. Alınamazsa veya 4.500.000 baytı aşarsa bildirim yine gönderilir, dosya.dev, nedeniyle birlikte **Ekran görüntüsü eklenmedi** mesajını gösterir. Destek uç noktası her biri en fazla 5 MiB (5 × 1024 × 1024 bayt) olan üç görsel kabul eder. Bu masaüstü formu yalnızca tek pencere görüntüsünü gönderir.

## Gönderme ve kurtarma

Başarıda pencere kapanıp **Bildirim gönderildi** görünür. Mesaj, varsa talep kimliğinin ilk sekiz karakterini içerir. Desteğin hesap e-postasına yanıt vereceğini belirtir. Bildirim açık destek talebi olarak saklanır. İzlemek veya kapatmak için web destek bölümünü kullanın.

Başarısızlıkta pencere açık kalır, dönen nedenle **Bildirim gönderilemedi.** gösterir. Açıklama korunmalıysa yeniden başlatmadan önce kopyalayın. Gönderdikten sonra bu pencereden geri çağrılamaz. Bunun yerine webde talebi kapatın veya düzeltme ekleyin.

## Beklenen sonuç

Açıklama ve yalnızca açık bırakılan isteğe bağlı verilerle tek hata talebi oluşturulur. Etkin çalışma alanı kimliği, hesap hâlâ üyeyse eklenir. Onay referansı alırsınız. Sonraki destek yanıtları hesap e-postasına gider.

## İlgili rehberler

- [Masaüstü uygulamasını kurun](/desktop/install-and-sign-in)
- [Masaüstü senkronizasyonunu inceleyin](/desktop/sync-issues)
