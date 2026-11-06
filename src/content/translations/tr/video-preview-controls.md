---
{
  "articleId": "hc-video-preview-controls",
  "locale": "tr",
  "revision": 1,
  "title": "Video önizleme kontrollerini kullanın",
  "summary": "dosya.dev videosunu oynatıp konum seçin. Tarayıcı ve mobil çözücü farklarını öğrenin. Takılma veya desteklenmeyen biçim sorununu güvenle giderin.",
  "category": "files",
  "articleSlug": "video-preview-controls",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/components/file-viewer.tsx, apps/web/src/lib/helpers.ts, apps/mobile/src/viewer/stages/VideoStage.tsx ve apps/mobile/src/viewer/videoSupport.ts üzerinden yerel doğrulama yapıldı. Üretimde akış test edilmedi, işlem yapılmadı. 2026-10-23 tarihli dar kaynak kontrolü apps/web/src/components/file-viewer.tsx, apps/web/src/components/video/video-player.tsx, packages/video-player/src/controls.ts ve packages/video-player/src/player.ts: güncel web videosu tarayıcının kendi arayüzü yerine dosya.dev kontrollerini, on saniyelik atlamaları, oynatma hızını ve zaman çizelgesi yorum işaretlerini kullanır. Görüntüleyici başlığının indirmesi hâlâ güncel sürümü hedefler. Geçmiş indirmeler sürüm satırı bağlantılarını kullanır. İlk tam inceleme tarihi korundu. Üretimde medya işlemi yapılmadı.",
  "related": [
    "hc-media-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "video önizleme kontrolleri",
    "medya ve belge önizlemeleri",
    "dosya.dev yardım",
    "bulut depolama",
    "dosya yönetimi"
  ],
  "sourceRevision": 7,
  "sourceHash": "4c38cde2d79244f780b07506b654d5e832a10711ab7f1def0b873b485033fc71"
}
---
Web görüntüleyici kayıtlı videoyu tarayıcının medya çözümleme desteğiyle dosya.dev’in kendi kontrollerinde oynatır. MP4, MOV, AVI, MKV, WebM, WMV ve FLV uzantıdan tanınır. Gerçek oynatma tarayıcıya, işletim sistemine ve kapsayıcıdaki kodeğe bağlıdır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/video-preview-controls-workflow-map-2026-10-14.webp" data-light-href="/screenshots/video-preview-controls-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/video-preview-controls-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/video-preview-controls-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/video-preview-controls-workflow-map-2026-10-14.webp" alt="Adı belirtilen dosyayı açma, konum seçme, süre kontrolü ve çözücü hatası sonrası indirme adımlarını gösteren video önizleme akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Çizelgeye veya zamana bağlı yorumlara güvenmeden gerçek kare ve sürenin yüklendiğini doğrulayın. <a class="workflow-map-full" href="/screenshots/video-preview-controls-workflow-map-2026-10-14.webp" data-light-href="/screenshots/video-preview-controls-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/video-preview-controls-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

- Başlıkta seçili adı ve sürümü doğrulayın. Eski sürümü önizlemek güncele sessizce dönmek yerine o sürümü aktarır.
- Aralık isteklerine yeterli bant genişliği bulundurun. Mobil, büyük dosyanın olağan beş dakikalık süreden sonra yetkilendirmeyi kaybetmemesi için 3.600 saniye geçerli akış URL’si ister.
- Tam kilitli dosyanın kilidi önce açılmalıdır. Salt görüntüleme dosyası kimlik doğrulamalı ham yoldan önizlenebilir. Kilit ilkesi indirmeyi yasaklıyorsa kaydedilemez.

## Adımlar

1. **Dosyalar** üzerinden videoyu açın. Webde dosya.dev oynatıcısı otomatik oynatmayı dener. Oynat/duraklat, konum çizelgesi, ses düzeyi, oynatma hızı ve tam ekran sunar. On saniye geri/ileri düğmeleriyle kısa bölüme dönebilirsiniz.
2. Oynat veya duraklat seçin. Çizelgeyi bilinen sahneye sürükleyip sesi ya da tam ekranı ayarlayın. Çizelgeyi hazır saymadan süre üstverisini bekleyin.
3. Web çizelgesinde yorum işareti varsa seçin. Bu işlem o zamana gider, oynatmayı duraklatır ve eşleşen yorumu açar.
4. Mobilde ilk kareyi bekleyin. Platform oynatıcısı 15 saniye karesiz kalınca **Hâlâ yükleniyor** bildirir, yeniden deneme veya kaydetme sunar.
5. Oynatma çalışmazsa webde **İndir**, mobilde **Telefona kaydet** kullanın. İzinli yerel kopyayı uyumlu oynatıcıda açın. Web başlığındaki İndir, eski sürüm önizlenirken bile güncel sürümü hedefler. Geçmiş baytlar için Dosyalar ayrıntı panelindeki sürüm satırı indirme simgesini kullanın.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Medya önizlemesi çevresinde başlık ve denetleyicisi kullanılabilir kalan dosya.dev görüntüleyici çerçevesi." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Gömülü video çözücü içeriği reddetse bile ortak başlık dosya kimliğini ve indirmeyle kurtarmayı sunar. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Platform davranışı ve hatalar

Web **Bu tarayıcı bu videoyu çözümleyemiyor. İndirip tüm biçimleri çözümleyen VLC gibi bir oynatıcıda açın.** gösterir. Tarayıcının kapsayıcıyı veya kodeği reddettiğini belirtir. Kayıtlı baytların bozuk olduğunu kanıtlamaz.

iOS’ta platform oynatıcı yolu MKV, WebM, AVI, WMV, FLV, OGV, MPG, MPEG, RMVB ve TS biçimlerini AVPlayer’ın desteklemediği türler sayar. dosya.dev’in VLC modüllü derlemesi, uygun önceden imzalanmış dosyaları VLC’ye yönlendirebilir. Salt görüntüleme ham akışı bu yedeği kullanamaz. VLC gereken yetkilendirme başlığını ekleyemez. Android önce platform oynatıcısını dener.

Oynatma ve konum seçme depolama alanını değiştirmez veya sürüm yüklemez. Kaydetmek dosya.dev’in sonradan kaldıramayacağı cihaz kopyası oluşturur.

## Beklenen sonuç

Uyumlu dosya görünür kare, sonlu süre, yanıt veren çizelge ve çalışan ses kontrolleri üretir. Çözücü veya ilk kare hatası bulut nesnesini değiştirmeden belirtilen kurtarma yolunu sunar.

## İlgili kılavuzlar

- [Medya önizleme kontrolleri](/files/media-preview-controls)
- [Dosyaları önizleyin](/files/preview-files)
