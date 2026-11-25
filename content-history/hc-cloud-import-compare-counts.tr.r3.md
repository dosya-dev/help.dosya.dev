---
{
  "articleId": "hc-cloud-import-compare-counts",
  "locale": "tr",
  "revision": 3,
  "title": "Buluttan içe aktarmada öğe sayılarını karşılaştırın",
  "summary": "Buluttan içe aktarmada bulunan toplam öğe sayısını tamamlanan, tamamlanamayan ve atlanan öğe sayılarıyla karşılaştırın. Çalışma alanının köküne aktarılan dosyaları doğrulayın.",
  "category": "integrations",
  "articleSlug": "cloud-import-compare-counts",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/web/src/components/cloud-import/import-progress-card.tsx, apps/web/src/stores/cloud-imports.ts, apps/web/src/lib/cloud-import-toasts.ts, apps/api/src/pages/api/cloud/imports/index.ts ve apps/api/src/lib/cloud-import/discover.ts üzerinden yerel koddan incelendi. Canlı içe aktarma yapılmadı.",
  "related": [
    "hc-cloud-import-progress",
    "hc-cloud-import-verify-folders"
  ],
  "keywords": [
    "buluttan içe aktarma sayı karşılaştırma",
    "bulut depolama taşıma toplamları",
    "aktarılamayan dosyalar",
    "atlanan bulut öğeleri"
  ],
  "sourceRevision": 5,
  "sourceHash": "0cadde83dad13cb24ba73bd2482a08cafbabcd7ed08357ea7bbc2327bc6a3cd8"
}
---
**seçildi** yanındaki sayı, sağlayıcı seçicisindeki işaretli kök sayısıdır; gelecek dosya sayısı değildir. İşaretli klasörde çok sayıda alt öğe bulunabilir. dosya.dev önce alt ağacı keşfeder, sonra aktarımda kullanılan dosya toplamını belirler.

<figure class="help-screenshot"><a href="/screenshots/cloud-import-compare-counts-help-workflow-2026-10-14.webp"><img src="/screenshots/cloud-import-compare-counts-help-workflow-2026-10-14.webp" alt="Seçili kökleri, keşfedilen, tamamlanan, tamamlanamayan dosyaları ve desteklenmediği için atlanan öğeleri ayıran içe aktarma sayılarını karşılaştırma akışı." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Keşiften sonra aktarım toplamlarının tutarlılığını kontrol edin; desteklenmediği için atlanan öğeleri desteklenen dosya toplamından ayrı tutun. <a href="/screenshots/cloud-import-compare-counts-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Her sayının anlamını öğrenin

- **N seçildi**, Google Drive, OneDrive veya Dropbox üzerinden gönderilen işaretli dosya ve klasörleri sayar. Binlerce dosya içeren tek klasör bir köktür. İstek en fazla **500** seçili kök kabul eder.
- **İçe aktarma hazırlanıyor. Şimdiye kadar N dosya bulundu.**, artan keşif sayısıdır. Kesin toplam bilinmediği için çubuk bilerek belirsizdir.
- **İçe aktarılıyor: C/T dosya**, keşfin bittiğini belirtir. `T`, desteklenen doğrudan seçimlerle seçili klasörlerde keşfedilen desteklenen dosyaları içerir.
- **Tamamlanan**, ulaşan dosyaları kaydeder. **Tamamlanamayan:**, ulaşmayan desteklenen dosyaları kaydeder. Olağan aktarım hataları üçüncü başarısız denemede bırakılır; ilke reddi veya kilitli yedek hedefi hemen hata verebilir.
- **Atlanan:**, taramada bulunan desteklenmeyen sağlayıcı öğeleri için ayrı bildirilir. Bu öğeler `T` toplamına dahil değildir.

Bu nedenle desteklenen dosya denklemi **completed + failed = total** olur. Atlananları `total` değerine eklemeyin; seçicideki kök sayısının bu değerlerden herhangi birine eşit olmasını beklemeyin.

## Adımlar

1. **İçe aktar** seçmeden alt bilgideki **N seçildi · İçe aktarma hedefi: çalışma alanı kökü** değerini kaydedin; hangi işaretlerin klasör olduğunu not edin.
2. **İçe aktarma başladı** sonrasında etkin kartı izleyin. **İçe aktarma hazırlanıyor.** sırasında değişen sayıyı sağlayıcı klasör sayısıyla karşılaştırmak yerine keşfi bekleyin.
3. Kart **İçe aktarılıyor: C/T dosya** olduğunda `T` değerini kaydedin. Sayfa etkin iş verisini **5 saniyede** bir yeniler.
4. Son bildirimi alana kadar uygulamayı açık tutun. **İçe aktarma tamamlandı**, tamamlanan sayıyı bildirir; atlanan veya tamamlanamayan sıfır değilse bunları ekler.
5. Kaydettiğiniz `T` ile hesabı doğrulayın: `completed + failed`, `T` değerine eşit olmalıdır. `skipped` değerini ayrı satıra yazın.
6. Etkin çalışma alanı kökünde **Dosyalar** açın. Aktarılan her kökte ulaşan örnek dosyaları sayın; adları ve yolları sağlayıcı hesabıyla karşılaştırın.

<figure class="help-screenshot"><a href="/screenshots/import-google-import-result-2026-10-11.webp"><img src="/screenshots/import-google-import-result-2026-10-11.webp" alt="Ulaşan öğelerle kaydedilen içe aktarma toplamlarını karşılaştırmak için Google Drive aktarımı sonrası dosya.dev Dosyalar görünümü." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Özellikle hata veya atlama bildirildiyse, tamamlanma bildiriminin gerçekten ulaşan dosyalarla eşleştiğini hedef ağacından doğrulayın. <a href="/screenshots/import-google-import-result-2026-10-11.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Sayılar tutarsız görünüyorsa

Son duruma gelen işler etkin karttan kaybolur. Mevcut tarayıcı arayüzünde eski sayıları açmak için kalıcı sonuç paneli yoktur; çalışma sırasında toplamı ve tamamlanma bildirimini kaydedin. Bildirimi kaçırdıysanız **N seçildi** değerinden toplam uydurmak yerine hedefi inceleyin.

Sağlayıcıya özgü belgelerde **.pdf olarak içe aktarılacak**, `.xlsx`, `.docx` veya `.pptx` görünebilir; kaynak belgeyle dönüştürülen çıktıyı ayrı ayrı değil, aktarılan dosya.dev dosyasını sayın. Aynı adlı hedef çakışmasında sessizce üzerine yazılmaz; o öğe sonunda **Tamamlanamayan:** sayısına eklenir. **İçe aktarılamaz** işaretli desteklenmeyenler doğrudan seçilemez; seçili klasörde keşfedilen desteklenmeyen alt öğeler **Atlanan:** sayısına eklenir.

İptal kalan işi durdurur; tamamlanmış dosyaları geri almaz. Hatalı iş de önceki başarılı öğeleri hedefte bırakabilir. Yeni içe aktarma, eski sonucun tümüyle yeniden denenmesi değil yeni iştir; tekrar denemeden bulut ağacını kontrol edin.

## Beklenen sonuç

Kaydedilen desteklenen toplam, tamamlanan ve tamamlanamayanların toplamına eşittir. Atlananlar ayrı belgelenir; hedef ağacı tamamlandı sayılan dosyaları içerir. Her fark, ilk kök sayısıyla değil, belirli bir dosyaya ait hata, atlama, dışa aktarma veya daha önce ulaşan bir öğeyle açıklanır.

## İlgili kılavuzlar

- [İçe aktarma ilerlemesini izleyin](/integrations/import-progress)
- [Klasör yapısını doğrulayın](/integrations/cloud-import-verify-folders)
