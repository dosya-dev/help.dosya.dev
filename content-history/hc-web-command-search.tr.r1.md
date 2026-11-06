---
{
  "articleId": "hc-web-command-search",
  "locale": "tr",
  "revision": 1,
  "title": "Command-K veya Ctrl-K ile dosya.dev üzerinde arayın",
  "summary": "Klavyeden genel aramayı açın; dosya, ayar, entegrasyon ve yardımı bulun. Çalışma alanı kapsamını kaybetmeden doğru sonuç grubunu seçin.",
  "category": "files",
  "articleSlug": "search-with-command-k",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-15 tarihinde apps/web/src/components/layout/global-search.tsx ve güncel bileşen testleriyle doğrulandı: kısayollar, iki karakterli dosya istekleri, sonuç sınırları, klavye davranışı, alan sıfırlama, son kullanılanlar ve yardım merkezi bağlantıları. Üretimde arama sorgusu gönderilmedi.",
  "related": [
    "hc-search-files",
    "hc-search-exact-file-name",
    "hc-navigate-web-app",
    "hc-image-editor"
  ],
  "keywords": [
    "Command K arama",
    "Ctrl K arama",
    "dosya.dev genel arama",
    "bulut dosyalarını arama",
    "ayar bulma",
    "yardım merkezi arama"
  ],
  "sourceRevision": 1,
  "sourceHash": "8cb89d908cbeefd66c66894c07d8836be8d74c1e4b2ea5a1912e7511718ce973"
}
---
Üstteki **Dosyalarda, ayarlarda, entegrasyonlarda ve yardımda arayın** etiketli büyük alan dosya.dev genel aramasıdır. Odaklamak için macOS üzerinde **Command-K**, Windows/Linux üzerinde **Ctrl-K** tuşlarına basın. İmleç başka bir giriş alanının dışındayken aynı alanı açmak için `/` tuşuna basın.

Genel arama hedefleri, entegrasyonları, yardım yazılarını ve etkin çalışma alanındaki dosya/klasör eşleşmelerini birleştirir. Mevcut Dosyalar görünümünü daraltan küçük **Dosyalarda ara…** kontrolünden farklıdır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/web-command-search-workflow-map-2026-10-15.webp" data-light-href="/screenshots/web-command-search-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/web-command-search-workflow-map-2026-10-15-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/web-command-search-workflow-map-2026-10-15-dark.webp" type="image/webp" /><img src="/screenshots/web-command-search-workflow-map-2026-10-15.webp" alt="Kısayol, sorgu, gruplandırılmış sonuçlar ve son hedef doğrulamasıyla genel arama klavye akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Klavyeden üst aramayı açın, sonuç grubunu ayırt edin ve dosyayı açmadan etkin alanı doğrulayın. <a class="workflow-map-full" href="/screenshots/web-command-search-workflow-map-2026-10-15.webp" data-light-href="/screenshots/web-command-search-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/web-command-search-workflow-map-2026-10-15-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar: klavyeden arayın

1. Dosya veya klasör ararken etkin alanı kontrol edin. Dosya sonuçları o alandan gelir.
2. **Command-K** veya **Ctrl-K** tuşlarına basın. `/` tuşunu yalnızca odak bir giriş alanı ya da zengin metin düzenleyicisi dışındayken kullanın.
3. Gecikmeli dosya/klasör isteğini başlatmak için en az **iki karakter** yazın. dosya.dev yazma durduktan sonra 250 milisaniye bekler.
4. Başlıkları okuyun: **Dosyalar ve klasörler**, **Git**, **Entegrasyonlar**, **Yardım**. Güçlü hedef eşleşmesi seçili üst sonuç olarak önce görünebilir.
5. Aşağı/Yukarı okla ilerleyip Enter tuşuna basın veya işaretçiyle satır seçin. Kısa liste yetmezse Dosyalar ya da Yardım yanında **Tümünü gör** seçeneğini seçin.
6. Geçişten sonra hedefi, alanı, klasörü veya yardım merkezi adresini doğrulayın. Sonuç açmadan listeyi kapatmak için **Escape** tuşuna basın.

## Sonuç davranışı

Kısa listede en fazla beş dosya ve üç klasör eşleşmesi bulunur. Dosyalar yanındaki **Tümünü gör**, aynı sorguyla tam arama sayfasını açar. Yardım sonuçları help.dosya.dev adresini ayrı sekmede açar. Yardım yanındaki **Tümünü gör**, merkezin tüm eşleşme listesini açar.

Sorgu boşken alan, açık hesap ve etkin çalışma alanının son yardım dışı hedeflerini gösterir. Dosya, klasör, ayar veya entegrasyon seçmek son kullanılanlara kaydeder. Yardım yazıları bu listeye eklenmez.

Satır seçili değilken Enter, sorguyla `/search` sayfasını açar. Güçlü eşleşme önceden seçiliyse onun yerine o sonucu açar. Ok tuşları son satırdan ilkine ve tersine döner.

Alan değişikliği sorguyu temizler, menüyü kapatır, eski dosya sonuçlarını kaldırır ve devam eden isteği geçersiz kılar. Böylece önceki alandan geciken yanıt yeni alan altında görünmez.

## Beklenen sonuç

Kısayol genel aramayı odaklar. Liste eşleşmeleri amacına göre ayırır. Seçili sonuç doğru alanda veya dış yardım merkezi sekmesinde açılır.

## Sorun giderme

**Tek karakterde dosya sonucu yok.** Sorguyu iki karaktere tamamlayın. Sabit hedefler daha erken sıralanabilir ama dosya API’si bu eşik altında çalışmaz.

**Metin düzenlerken kısayol aramayı açmıyor.** Command-K ve Ctrl-K, zengin metin alanının bağlantı komutuna bırakılır. Düzenleyici dışına tıklayın veya üst arama alanını doğrudan seçin.

**“Dosyalar aranamadı” görünüyor.** Ayarlar, entegrasyonlar ve yerel yüklenmiş yardım sonuçları yine görünebilir. Bağlantıyı kontrol edip yeniden deneyin. Alan isteği hâlâ başarısızsa tam Dosyalar aramasını kullanın.

**Bilinen dosya eksik.** Önce alanı doğrulayın. Genel dosya eşleşmeleri üyelik ve görünürlük kurallarına uyar. Tüm çalışma alanlarındaki özel içerikleri birleştirmez.

**Enter tam arama yerine sayfa açtı.** Güçlü üst eşleşme zaten seçiliydi. Aşağı okla başka satıra geçin, **Tümünü gör** seçeneğine tıklayın veya sorguyu daraltın.

## İlgili rehberler

- [Doğru alanda dosya arayın](/files/search-files)
- [Tam dosya adıyla arayın](/files/search-exact-file-name)
- [Web uygulamasını tanıyın](/account/navigate-web-app)
- [Web uygulamasında görsel düzenleyin](/files/edit-image)
