---
{
  "articleId": "hc-archive-preview-troubleshoot",
  "locale": "tr",
  "revision": 1,
  "title": "Önizlemesi açılmayan arşivde sorunu giderin",
  "summary": "Geçersiz, büyük, desteklenmeyen veya değişmiş arşivlerdeki sorunu belirleyin. dosya.dev'deki hatayı biçim, listeleme ve kayıt sınırlarıyla eşleştirin.",
  "category": "files",
  "articleSlug": "archive-preview-troubleshoot",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/components/archive-viewer/archive-viewer.tsx, apps/api/src/lib/container/refusals.ts, apps/api/src/pages/api/files/[id]/archive/index.ts ve apps/api/src/pages/api/files/[id]/archive/entry.ts üzerinden yerel doğrulama yapıldı. Canlı ortam hataları yeniden oluşturulmadı.",
  "related": [
    "hc-archive-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "arşiv önizleme sorun giderme",
    "arşiv araçları",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "911f956164cdc5337ea7e98934073061cfd139b623449437c63178878127a00f"
}
---
dosya.dev arşiv dizinini okurken veya dizindeki kaydı alırken ya da tarayıcı o kaydı çözümlerken hata oluşabilir. Ekrandaki ileti hangi katmanı test etmeniz gerektiğini gösterir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-preview-troubleshoot-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-preview-troubleshoot-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-preview-troubleshoot-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-preview-troubleshoot-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-preview-troubleshoot-workflow-map-2026-10-14.webp" alt="Arşiv önizlemesini teşhis etme: hatayı kaydedin, liste ve kayıt hatalarını ayırın. Küçük, sağlam ZIP ile karşılaştırıp uygun kurtarmayı seçin." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Arşiv önizlemesini teşhis etme: hatanın tam metnini kaydedin. Listeleme ve kayıt hatalarını ayırın. Küçük, sağlam olduğu bilinen ZIP ile karşılaştırıp uygun kurtarmayı seçin. Ekran görüntüsü İngilizce arayüzü gösterir. <a class="workflow-map-full" href="/screenshots/archive-preview-troubleshoot-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-preview-troubleshoot-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-preview-troubleshoot-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

### Başlamadan önce

- Özgün arşivi erişilebilir tutun. Yeniden paketlemek veya yerine başka dosya yüklemek veriyi değiştirir ve dosya.dev'de yeni sürüm oluşturabilir.
- Üst klasörlerin kilit ve görünürlük kurallarını karşılaştırabilmek için aynı hesap, çalışma alanı ve klasör yolunda test edin.
- Kontrol dosyası olarak Deflate ile sıkıştırılmış tek görsel içeren, küçük ve sağlam olduğu bilinen ZIP kullanın.

## Adımlar

1. Saklanan arşivi yeniden açıp başlığı aynen kaydedin. **This file isn't a valid zip** veya **This file isn't a valid disk image**, ayrıştırmanın 422 döndürdüğünü gösterir.
2. Başlık **Bu arşiv listelenemeyecek kadar büyük.** ise tüm dosyayı indirin. 413 yanıtı, dizinin 16 MiB veya başka bir listeleme sınırını aştığını belirtir. Aynı veriyi yeniden denemek boyutu azaltmaz.
3. **Bu arşiv açılamadı.** iletisini görürseniz arşive ve üst klasörlerine erişimi doğrulayın, ağ oturumunu yenileyip bir kez yeniden deneyin. Alternatif açıklama **Ağ hatası. Yeniden deneyin.** olabilir.
4. Ağaç yükleniyor ancak bir satır yüklenmiyorsa işaretini inceleyin. Şifrelenmiş kayıtlar **Bu kayıt için parola gerekiyor.** ile reddedilir. ZIP önizlemesinde Store ve Deflate dışındaki yöntemler desteklenmez.
5. Aynı sağlam görsel arşivini açın. Görüntüleniyorsa sorun özgün arşivden veya kayıttan kaynaklanır. O da açılmıyorsa desteklenen başka tarayıcıda yeniden deneyip çalışma alanı erişimini kontrol edin.


### Hataya uygun çözümü seçin

Geçerli ancak dizini fazla büyük arşivde **Dosyayı indir** seçeneğini kullanıp cihazınızda inceleyin. Şifreleme veya desteklenmeyen sıkıştırma varsa güvenilir bir yerel uygulamayla çıkarın. Bulut kopyası gerekiyorsa yalnızca incelediğiniz sonucu yükleyin. Yerleşik görüntüleyici için fazla büyük bir kayıt için arşivi değiştirmek yerine **Dosyayı indir** seçeneğini kullanın.

Arşiv indeksleri özel önbellekte en fazla 3.600 saniye saklanabilir. Ancak istekler seçili sürümü içerir. Dosyayı değiştirdikten sonra görüntüleyiciyi kapatıp doğru sürümü yeniden açın. Bir sürümün ağacının başka sürümü de tanımladığını varsaymayın.

## Beklenen sonuç

Arşiv hatası; erişim/ağ, bozuk biçim, dizin sınırı, kayıt şifrelemesi/sıkıştırması veya görüntüleyici sınırı olarak sınıflandırılır. Teşhis tek başına saklanan nesneyi yeniden yazmaz, silmez veya çıkarmaz.

## İlgili rehberler

- [Dosya çıkarmadan önce arşivi inceleme](/files/archive-preview)
- [dosya.dev'de dosyaları önizleme](/files/preview-files)
