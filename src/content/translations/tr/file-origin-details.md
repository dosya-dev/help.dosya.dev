---
{
  "articleId": "hc-file-origin-details",
  "locale": "tr",
  "revision": 1,
  "title": "Dosyanın nereden geldiğini kontrol edin",
  "summary": "Kaynak, yükleyen, tarihler, bölge, içe aktarma kaynağı ve hesap üstverisini doğru okuyun. Kopyalamanın kayıtlı oluşturulma olayını nasıl değiştirdiğini anlayın.",
  "category": "files",
  "articleSlug": "file-origin-details",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/components/file-viewer.tsx, apps/web/src/components/file-detail-panel.tsx, apps/web/src/lib/helpers.ts, apps/web/src/lib/file-columns.tsx ve apps/api/src/pages/api/files/[id]/copy.ts ile incelendi. Üretimde üstveri sorgulanmadı.",
  "related": [
    "hc-preview-files",
    "hc-organize-files"
  ],
  "keywords": [
    "dosya kaynak ayrıntıları",
    "dosya ayrıntıları ve kopyalama",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "31776e56b0e98004fb403afc877a2092603a8addd9ad48a00828af17170689f0"
}
---
**Kaynak**, mevcut dosya kaydını oluşturan istemci veya protokolü belirtir. Yararlı operasyonel üstveridir; kalıcı teslim zinciri veya dosyanın önceki klasörü değildir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/file-origin-details-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-origin-details-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-origin-details-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/file-origin-details-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/file-origin-details-workflow-map-2026-10-14.webp" alt="Ayrıntılar’ı açma, kaynak/yükleyen/oluşturulma üstverisini inceleme ve kaynağın beklenen geliş yoluyla eşleştiğini kontrol etmenin açık/koyu dört adımı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Temaya uyumlu harita, dosyanın dosya.dev’e nasıl geldiğini incelemek için üstveri alanlarını gösterir. <a class="workflow-map-full" href="/screenshots/file-origin-details-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-origin-details-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-origin-details-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Mevcut etiketler.** Görüntüleyicinin **Ayrıntılar** sekmesi her zaman **Boyut**, **Tür**, **Bölge**, **Yükleyen**, **Oluşturulma tarihi** ve **Değiştirilme tarihi** gösterir. **Kaynak** yalnızca kayıtlı değer varsa, **Senkronize** yalnızca senkronize dosyada görünür. Dosyalar ayrıntı paneli ayrıca içe aktarmaya özel **Kaynak** ve **Hesap** gösterebilir. **Bilgileri göster**, konum ve sürüm içerir; genel Kaynak alanını sunmaz.

## Adımlar

1. Önizlemeyi açıp **Ayrıntılar** sekmesini seçin. Benzer adlı kopyayı incelememek için adı ve dosya kimliğini doğrulayın.
2. Varsa **Kaynak** değerini **Yükleyen**, **Oluşturulma tarihi** ve **Değiştirilme tarihi** ile okuyun. Kayıtlı değerler **Web**, **Masaüstü**, **Mobil**, **CLI**, **WebDAV**, **S3**, **FTP** veya **İçe aktarma** olarak gösterilir. Kaynak kaydı yoksa önizlemede satır görünmez. Bilinmeyen dolu değer `-` gösterir. Dosyalar tablosunun Kaynak sütununda eksik veya bilinmeyen değer de böyledir.
3. İçe aktarılan öğede Dosyalar ayrıntı panelinden **Kaynak** ve **Hesap** alanlarını karşılaştırın. Bunlar içe aktarma bağlantısını belirtir; genel kaynak etiketinden ayrıdır.
4. **Bölge** ve **Senkronize** alanlarını yalnızca yanıtladıkları sorular için karşılaştırın. Eski klasörü veya baytları dosya.dev dışında ilk oluşturan kişiyi açıklamazlar.
5. Kopyada Kaynak’ın kopyalayan istemciyi, yükleyenin mevcut kişiyi göstermesini bekleyin. Kaynak zamanları ve içerik özeti içeride korunmuş olabilir.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Görsel görüntüleyicide Campaign overview.png; boyut, tür, bölge, yükleyen, oluşturulma, değiştirilme ve Kaynak: Web ayrıntıları." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Görsel, dosyanın içeri alınma kaynağını ve mevcut kayıt ayrıntılarını yorumlamak için kullanılan üstveri panelini gösterir. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Desteklenmeyen köken bilgisi çıkarmayın.** Kaynak; paylaşım gönderenini belirtmez, içerik sahipliğini kanıtlamaz, her aktarım adımını saklamaz veya taşıma geçmişi tutmaz. Dosyayı taşımak yalnızca klasör referansını değiştirir, kaynağı korur. Kopyalamak yeni kayıt ve yeni içeri alınma olayı oluşturur.

**Alan yoksa veya çizgiyse.** Önizlemede satırın yokluğu kayıtlı kaynak olmadığını söyler. Dosyalar tablosundaki çizgi, eksik veya mevcut etiket eşlemesinin tanımadığı değer olabilir. Ayrıntılı inceleme için içe aktarma **Kaynak**/**Hesap**, yükleyen, zamanlar, denetim kanıtı veya kaynak istemcinin günlüklerini kullanın.

## Beklenen sonuç

Dosya kaydını oluşturan desteklenen istemci kategorisini belirler; yükleyenden, içe aktarma bağlantısından, depolama bölgesinden, senkronizasyon durumundan ve klasör geçmişinden ayırırsınız.

## İlgili kılavuzlar

- [Tam dosya ayrıntıları için önizlemeyi açın](/files/preview-files)
- [Kaynak kaydını değiştirmeden dosyayı düzenleyin](/files/organize-files)
