---
{
  "articleId": "hc-extension-save-folder",
  "locale": "tr",
  "revision": 1,
  "title": "Tarayıcı uzantısının dosyaları kaydedeceği yeri seçin",
  "summary": "Erişilebilir çalışma alanı ve klasör seçin. Yeni klasörün ne zaman iç içe oluşturulduğunu anlayın. Özel içerikten önce hedefi test edin.",
  "category": "extension",
  "articleSlug": "extension-save-folder",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/extension/src/entrypoints/popup/components/FolderPicker.tsx, DestinationRow.tsx, state.ts, lib/store/prefs.ts ve lib/background/handlers.ts üzerinden seçici etiketleri, beş son hedef, bir saatlik önbellek, oluşturma üst klasörü ve yakalama başına hedef bağı doğrulandı. Yalnızca yerel kaynak kodu kanıtı kullanıldı. Üretim isteği yapılmadı.",
  "related": [
    "hc-extension-connect",
    "hc-extension-save",
    "hc-extension-destination-missing"
  ],
  "keywords": [
    "tarayıcı uzantısı kaydetme klasörü",
    "Saving to hedefi",
    "bulut depolama klasörü seçme",
    "uzantı çalışma alanı",
    "uzantı klasörü oluşturma"
  ],
  "sourceRevision": 6,
  "sourceHash": "81d9fa0be69670c1890e5c6c3b3cf38929e21384a6099d00556e3c028f355094"
}
---
**Saving to** satırı her yeni yakalamanın nereye yükleneceğini belirler. Hedefi yakalamadan önce seçin. Sonradan değiştirmek kuyruktaki veya tamamlanmış dosyayı taşımaz.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-save-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/extension-save-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/extension-save-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-save-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-save-folder-workflow-map-2026-10-14.webp" alt="Saving to satırı, çalışma alanı seçici, klasör araması ve seçilen dosya.dev klasöründeki test yakalamasını gösteren hedef akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption><strong>Saving to</strong> açıp çalışma alanını ve klasörü seçin. O konumda bulabileceğiniz küçük yakalamayla seçimi doğrulayın. <a class="workflow-map-full" href="/screenshots/extension-save-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/extension-save-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/extension-save-folder-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Seçicide görünenler

Uzantı bağlı hesabın erişebildiği normal çalışma alanlarını listeler. Vault çalışma alanları dışlanır. Birden fazlaysa çalışma alanı seçicisi eklenir. İlk bağlantı, klasör seçene kadar ilk uygun çalışma alanının kökünü varsayılan alır.

**Recent** altında en fazla beş önceki hedef, en yeni önce olacak şekilde tutulur. **Folders** güncel çalışma alanı ağacını içerir. **Search folders**, büyük/küçük harf ayrımı yapmadan klasör adıyla eşleşir. Sonuçlar bir saat önbellekte kalabilir. Başka yerde oluşturulan klasörün görünmesi zaman alabilir.

## Adımlar: mevcut hedefi seçin

1. Araç çubuğundan **Save to dosya** penceresini açıp hesap e-postasını doğrulayın.
2. **Saving to** yanındaki klasör düğmesini seçin.
3. Çalışma alanı seçicisi varsa amaçlanan alanı seçin.
4. **Search folders** alanına adın bir bölümünü girin veya **Folders** altındaki listeye göz atın.
5. Tam klasörü seçin. Seçici kapanır, hedef satırı `Workspace / Folder` olur.
6. Zararsız örnek yakalayın. **Recent saves** altında yeşil işaretini bekleyin. Kayıtlı dosyayı açmak için bitmiş satırı seçin.

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="Kaydetme kontrolleri üstünde seçili çalışma alanı ve klasörü Saving to ile gösteren Save to dosya penceresi." width="360" height="560" loading="lazy" decoding="async" /></a><figcaption><strong>Saving to</strong> yanındaki gezinti yolu sonraki ekran görüntüsü, metin seçimi veya görselin hedefidir. <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Uzantıdan klasör oluşturun

**New folder here** alanına ad girip artı düğmesini seçin. Hesabın çalışma alanı rolü klasör oluşturmayı içermelidir.

Konum çalışma alanı seçimine bağlıdır:

- Güncel hedefle aynı çalışma alanında kalırsanız yeni klasör o hedef klasörün içinde oluşturulur.
- Başka çalışma alanına geçerseniz yeni klasör onun kökünde oluşturulur.

Yeni klasör hemen **Saving to** hedefi olur. Yenilenen liste onu içerebilsin diye çalışma alanı önbelleği temizlenir. Klasör oluşturmak önceki yakalamaları taşımaz.

## Kuyruktaki işler için hedef kuralları

Uzantı çalışma alanını ve klasörü yakalama anında kaydeder. Yükleme beklerken hedef değiştirirseniz mevcut satır özgün klasörüne devam eder. Yeni hedefi yalnızca sonraki yakalamalar kullanır.

Tamamlanan öğelerde dosya adının altında klasör adı görünür. Pencere en fazla 10 son satır gösterir. Tam dosya listesi için bu kısa etkinlik görünümü yerine **Open dosya** seçeneğini kullanın.

## Beklenen sonuç

Hedef gezinti yolu seçilen çalışma alanını ve klasörü adlandırır. Yeni örnek tam bu konumda biter. Değişiklikten önceki yakalamalar önceden kayıtlı klasörlerine devam eder.

## Eksik veya kullanılamayan klasörü düzeltin

**Yeni klasör görünmüyor.** Seçiciyle oluşturulduysa oluşturma bitince seçiciyi kapatıp açın. Başka istemcide oluşturulduysa uzantının önbellekteki ağacı bir saate kadar güncel sayılabilir.

**Artı düğmesi klasörü oluşturmuyor.** Rolünüzün klasör oluşturmaya izin verdiğini doğrulayın. Yeteneği olmayan rolün sunucu reddi **You don't have permission to create folders** olur. Sahip veya yönetici izin verebilir ya da hedefi sizin için oluşturabilir.

**Test satırında You don't have upload permission in this workspace yazıyor.** Klasörü görmek yükleme izni vermez. Yöneticiden yükleme izni isteyin veya rolünüzün zaten izinli olduğu çalışma alanını seçin.

**Yükleme Destination folder not found bildiriyor.** Seçili klasör silinmiş, rolünüzden gizlenmiş veya erişilemez olmuş olabilir. **Saving to** bölümünde güncel klasör seçip yeni yakalama yapın. Eski satırı yeniden denemek hâlâ kayıtlı hedefini kullanır.

**Bağlantı sonrası liste boş.** Hesap e-postasını ve normal çalışma alanı üyeliğini kontrol edin. Yalnızca Vault kullanan hesabın uygun uzantı hedefi yoktur.

## İlgili kılavuzlar

- [Tarayıcıdan görsel, metin ve ekran görüntüsü kaydetme](/extension/save-from-browser)
- [Eksik uzantı hedefini kurtarma](/extension/extension-destination-missing)
- [Dosya ve klasör yükleme](/uploading/files-and-folders)
