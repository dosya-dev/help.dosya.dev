---
{
  "articleId": "hc-desktop-collect-system-context",
  "locale": "tr",
  "revision": 1,
  "title": "Masaüstü sürümünü ve sistem bilgilerini toplayın",
  "summary": "Gereksiz özel veri eklemeden dosya.dev sürümünü, kanalı, sistemi, çalışma alanını, senkronizasyon özetini, hata referansını ve olay zamanını kaydedin.",
  "category": "desktop",
  "articleSlug": "desktop-collect-system-context",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/desktop/src/renderer/pages/AboutPage.tsx, apps/desktop/src/renderer/lib/about-info.ts, apps/desktop/src/main/ipc.ts, apps/desktop/src/main/bug-report.ts ve apps/desktop/src/renderer/lib/bug-report.ts kullanılarak yerel olarak incelendi. Üretimdeki destek hizmetine bildirim iletilmedi.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-problem-report"
  ],
  "keywords": [
    "masaüstü sistem bilgilerini toplama",
    "masaüstü tanılama bilgileri ve kurtarma ayrıntıları",
    "dosya.dev yardımı",
    "masaüstü bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "c34f7859a03a546570f173516996a8b320d2abefa9528d447c8a70e042ec7381"
}
---
Yararlı masaüstü olay kaydı dosya içeriğini kopyalamadan derlemeyi ve makineyi tanımlar. **dosya.dev hakkında** tekrar kullanılabilir istemci özeti sunar. Sorunu bildir tanılama bilgileri işletim sistemi adını ve çekirdek sürümünü, çalışma alanı kimliğini, sayfayı ve yakalanan hatayı ekler.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-collect-system-context-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-collect-system-context-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-collect-system-context-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-collect-system-context-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-collect-system-context-help-workflow-2026-10-14.webp" alt="Dört panel: dosya.dev hakkında bilgilerini kaydetme, ayrıntıları kopyalama, olay tanılamasını inceleme ve paylaşmadan gereksiz bilgileri çıkarma." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Sabit Hakkında bilgilerini olay tanılamasıyla birleştirin. Ardından otomatik yol değiştirmenin çıkaracağını garanti etmediği hesap bilgilerini veya sırları kaldırın. <a class="workflow-map-full" href="/screenshots/desktop-collect-system-context-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-collect-system-context-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-collect-system-context-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Başlamadan önce**

- Sorunun yaşandığı hesapta oturum açık, ilgili çalışma alanı seçili kalsın.
- Verilerin üzerine yazmayacaksa sorunu bir kez yeniden oluşturup hemen yerel saati not edin.

## Adımlar

1. **dosya.dev hakkında** bölümünde `Version`, **Dağıtım kanalı**, **Sistem** ve **Uygulama motoru** değerlerini kaydedin. **Sistem**, tanınabilir işletim sistemi adını, çekirdek sürümünü ve mimariyi içerir.
2. **Ayrıntıları kopyala** seçeneğini seçip düğmede **Kopyalandı** yazmasını bekleyin. Onay 1,5 saniye sürer. Kopyalanan bilgiler, varsa hesap ve senkronizasyon bağlamını da içerir.
3. **Yardım → Sorunu bildir** seçeneğini açın veya `Cmd/Ctrl+Shift+B` tuşlarına basın. Henüz göndermeyin. Önce Tanılama bilgileri kartını inceleyin.
4. Görünen **Uygulama**, **Sistem**, **Çalışma alanı**, **Sayfa**, **Hata referansı**, **Hata** ve **Senkronizasyon** satırlarını kaydedin. Buradaki **Sistem**, tanınabilir işletim sistemi adını ve çekirdek sürümünü içerir.
5. Olay zamanını ve hatadan hemen önceki işlemi ekleyin. Tanılama bilgileri `captured_at` değerini Unix saniyesiyle saklar. Ancak kart, sizin olay zaman çizelgenizin yerini tutmaz.
6. Destek görüşmesine yalnızca gereken bağlamı kopyalayın. Yaygın ana dizin yolları `<path>` ile değiştirilir ve her tanılama metni 300 karakterle sınırlıdır. Ancak rastgele gizli bilgilerin çıkarılması garanti edilmez.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="Bildirilen sorunun olay zamanını ve o andaki senkronizasyon bağlamını kaydetmek için masaüstü etkinlik görünümü." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Kopyalanan Hakkında ayrıntılarını ve tanılama bilgilerini görünen senkronizasyon durumu ve yerel olay zamanıyla ilişkilendirin. <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Kayıt derleme bilgileriyle olay bilgilerini ayırır. Hakkında, kurulu istemciyi ve kanalı verir. Tanılama bilgileri işletim sistemi ayrıntılarını, etkin çalışma alanı kimliğini, yolu, senkronizasyon özetini ve yakalanan hatayı verir.

Eksik satırı uydurmayın. **Çalışma alanı** için etkin çalışma alanı gerekir. Hata alanları yalnızca pencere ilgili hata bağlamıyla açıldıysa görünür.

## İlgili rehberler

- [Masaüstü senkronizasyon sorunlarını giderin](/desktop/sync-issues)
- [Masaüstü sorun bildirimi oluşturun](/desktop/desktop-problem-report)
