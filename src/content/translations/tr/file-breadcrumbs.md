---
{
  "articleId": "hc-file-breadcrumbs",
  "locale": "tr",
  "revision": 1,
  "title": "Gezinti yoluyla dosya konumunu doğrulayın",
  "summary": "Derin yoldan üst klasörlere geçin; köke güvenle dönün, mevcut filtreyi koruyun. Eksik veya kilitli yolları çözümleyin.",
  "category": "files",
  "articleSlug": "file-breadcrumbs",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/files.tsx, apps/web/src/lib/files-params.ts ve apps/web/src/pages/files.test.tsx ile incelendi. Üretimde gezinme denenmedi.",
  "related": [
    "hc-preview-files",
    "hc-organize-files"
  ],
  "keywords": [
    "dosya gezinti yolu",
    "dosya ayrıntıları ve kopyalama",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "52b7e066aa3bfe0d8fbdb48dc589d12d5188aac3c8940db50c3939966b7ef6ef"
}
---
Gezinti yolu, Dosyalar bölümündeki mevcut konumun üst klasörlerini gösterir. Her bölüm gezinme denetimidir. Ana sayfa simgesi çalışma alanı köküne döner.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/file-breadcrumbs-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-breadcrumbs-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-breadcrumbs-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/file-breadcrumbs-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/file-breadcrumbs-workflow-map-2026-10-14.webp" alt="Dosyalar’ı açma, gezinti yolunda her düzeyi izleme, tam üst yolu doğrulama ve yenilemenin açık/koyu dört adımı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Temaya uyumlu harita, gezinti yolunun mevcut klasör hiyerarşisini nasıl belirttiğini gösterir. <a class="workflow-map-full" href="/screenshots/file-breadcrumbs-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-breadcrumbs-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-breadcrumbs-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Gezinti yolu nerede görünür?** Normal klasör tarayıcısı ana sayfa denetimini ve `listing.breadcrumbs` içindeki üst klasörleri gösterir. Fotoğraflar, Videolar ve Belgeler gibi kitaplık görünümleri aynı yol yerine kitaplık başlığını ve tüm klasörler kapsamını kullanır.

## Adımlar

1. İstenen çalışma alanında **Dosyalar** bölümünü açıp gereken en derin klasöre girin.
2. Yolu soldan sağa okuyun. Uzun etiketler kısaltılabilir; düğmelerin ipucu yoktur. İki düzey benziyorsa bölümü açıp tarayıcı başlığını ve klasör içeriğini doğrulayın.
3. Üst bölümü seçip doğrudan o klasöre geçin. Seçili satırlar temizlenir; URL’de klasör ve sayfa güncellenir.
4. Köke dönmek için ana sayfa simgesini seçin. Klasör gezinmesinde mevcut filtre kalır. Boş görünen üst klasör hâlâ filtreleniyor olabilir.
5. Tarayıcı başlığı ve görünen içerikle seçili yol bölümünün mevcut konum olduğunu doğrulayın.

**Erişim ve kilitler.** Sunucu yalnızca oturum açmış üyenin görebildiği yolun gezinti bilgisini döndürür. Klasör kısıtı üst düzeyi erişilemez yapabilir. Tam kilitli klasör listelenmeden normal kilit açma akışını gerektirebilir. Gizli veya silinmiş klasör de kayıtlı URL’nin çözülmesini engelleyebilir.

**Yol yanlış görünüyorsa.** Etkin dosya filtresini temizleyin, ana sayfaya dönüp bilinen klasör adlarını yeniden izleyin. Taşımak klasör referansını değiştirir. Dosya başka yerde var olsa da yazılı eski yol güncel olmayabilir. Gezinti yolu konumu belirtir; taşıma geçmişi tutmaz.

**Gezinmek neyi değiştirir?** Yol bölümünü açmak listeyi değiştirip satır seçimini sıfırlar. Öğeyi taşımaz, kopyalamaz, yeniden adlandırmaz veya silmez. Çalışma alanı depolamasını değiştirmez.

## Beklenen sonuç

Dosyalar sayfası seçili üst klasörü veya kökü gösterir. URL o klasörü, gezinti yolu görünen hiyerarşiyi yansıtır. Gezinirken dosya verisi değişmez.

## İlgili kılavuzlar

- [Klasör yolunu izledikten sonra dosya açın](/files/preview-files)
- [Bulunan konumdan klasörleri yönetin](/files/organize-files)
