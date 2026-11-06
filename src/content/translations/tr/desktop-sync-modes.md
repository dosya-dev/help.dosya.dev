---
{
  "articleId": "hc-desktop-sync-modes",
  "locale": "tr",
  "revision": 1,
  "title": "Masaüstü senkronizasyon modu seçin",
  "summary": "Beş senkronizasyon modunu karşılaştırın. Hangi silmelerin aktarıldığını öğrenin. Klasör eşleştirmesini başlatmadan önce çakışma kuralını seçin.",
  "category": "desktop",
  "articleSlug": "sync-modes",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "Beş modun tanımları, yönleri ve silme kuralları 2026-10-10 tarihinde güncel masaüstü kaynak koduyla karşılaştırıldı. Tam senkronizasyon çakışma seçimleri dahil gerçek yerel sihirbaz durumları görüntülendi. Koru ve yükle, ayrı D1/R2 ortamında baytları doğrulanmış örnek aktarımı tamamladı. Diğer dört mod, çakışmalar ve silmeler elle uçtan uca veya üretimde denenmedi. Görseller ve yinelenen metinler bu kılavuzun mevcut görev adımları ve ekran görüntüsüyle karşılaştırıldı. Geçiş: apps/help/scripts/rewrite-task-copy.mjs. Ürün davranışı veya görsel dosyaları değiştirilmedi.",
  "related": [
    "hc-desktop-sync-folder",
    "hc-version-history",
    "hc-restore-deleted"
  ],
  "keywords": [
    "Tam senkronizasyon",
    "Buluta gönder",
    "Koru ve yükle",
    "Buluttan al",
    "Cihaza kaydet",
    "senkronizasyon modu",
    "çakışma",
    "silme",
    "yedek"
  ],
  "sourceRevision": 3,
  "sourceHash": "d040b6fccf59a6f494651cc993c455630e3707e005a10db26c91fdf30957645a"
}
---
Modu **Senkronizasyon → Senkronizasyon klasörü ekle → Senkronizasyon modu** adımında seçin. İki yönlü değişiklikler için **Tam senkronizasyon** kullanın. Yerelden buluta aktarıp yerel silme sonrasında bulut dosyalarını tutmak için **Koru ve yükle** seçeneğini seçin. Buluttan yerele aktarıp bulut silme sonrasında yerel dosyaları tutmak için **Cihaza kaydet** seçeneğini seçin. Diğer iki tek yönlü mod, kaynak tarafındaki silmeleri de aktarır.

## Başlamadan önce

- Değişikliklerin kaynağının bu bilgisayar mı, bulut klasörü mü yoksa ikisi mi olacağını belirleyin.
- Yeni eşleştirmeyi test ederken önemli dosyaların ayrı kopyasını saklayın. Silme veya çakışma davranışını küçük, gözden çıkarılabilir klasörde test edin.
- Çalışma alanını ve bulut hedefini kontrol edin. Yanlış hedef orada zaten bulunan dosyaları etkileyebilir.
- Aşağıdaki silme sütununu okuyun. Silme sonrasında hedef dosyalarını tutan mod, kaynak değişince onları yine güncelleyebilir.

## Beş modu karşılaştırın

<div class="help-table" role="region" aria-label="Desktop sync mode comparison; scroll horizontally on narrow screens" tabindex="0">
<table>
<thead><tr><th scope="col">Uygulamadaki mod</th><th scope="col">Değişiklik yönü</th><th scope="col">Silmeler</th><th scope="col">Kullanım amacı</th></tr></thead>
<tbody>
<tr><th scope="row">Tam senkronizasyon</th><td>Yerel ↔ bulut</td><td>İki yönde uygulanır</td><td>İki tarafta da değişiklik yapıyor ve birbirini yansıtmasını istiyorsunuz.</td></tr>
<tr><th scope="row">Buluta gönder</th><td>Yerel → bulut</td><td>Yerel silme buluttaki karşılığı kaldırabilir</td><td>Kaynak bu bilgisayardır. Bulut onu izlemelidir.</td></tr>
<tr><th scope="row">Koru ve yükle</th><td>Yerel → bulut</td><td>Yerel silme buluttaki karşılığı silmez</td><td>Yerel değişiklikleri yüklemek, kaldırılan yerel dosyaların bulut kopyalarını tutmak istiyorsunuz.</td></tr>
<tr><th scope="row">Buluttan al</th><td>Bulut → yerel</td><td>Bulut silmesi yerel karşılığı kaldırabilir</td><td>Kaynak buluttur. Bu bilgisayar onu izlemelidir.</td></tr>
<tr><th scope="row">Cihaza kaydet</th><td>Bulut → yerel</td><td>Bulut silmesi yerel karşılığı silmez</td><td>Bulut değişikliklerini indirmek, kaldırılan bulut dosyalarının yerel kopyalarını tutmak istiyorsunuz.</td></tr>
</tbody>
</table>
</div>

Tek yönlü modlarda yalnızca hedefte yapılan değişiklikler kaynağa geri gönderilmez. Ancak sonraki kaynak güncellemelerinden etkilenebilir. Örneğin Cihaza kaydet modunda indirilen dosyayı düzenlemek, o değişikliği yüklemez.

## Adımlar: modu seçin

1. **Eşleştirme sihirbazını açın.** **Senkronizasyon → Senkronizasyon klasörü ekle** seçeneğini seçin. **Klasörler** adımında iki klasörü seçip **Devam et** seçeneğini seçin.
2. **Yönü seçin.** Amaçlanan kaynağa uygun modu seçin. Sihirbaz başlangıçta **Koru ve yükle** seçer. Tam senkronizasyon seçili başlamaz.
3. **Silme davranışını kontrol edin.** Seçili açıklamayı okuyun. Kaynağı kaldırdıktan sonra hedef kopyanın kalmasını bekliyorsanız ilgili koruyucu modu kullanın. Gözden çıkarılabilir dosyalarla test edin.
4. **Tam senkronizasyon için çakışma kuralı seçin.** Bu mod seçilince **Çakışma çözümü** görünür. Çakışmada iki sürüm de kalsın istiyorsanız **İki kopyayı da sakla** seçeneğini seçin. Sonraki değişiklik diğer sürümün yerini alacaksa **Son değişiklik geçerli** seçeneğini seçin. Varsayılan İki kopyayı da sakla seçeneğidir.
5. **Gelişmiş adımını inceleyin.** **Devam et** seçeneğini seçin. Dışlamaları ve varsa klasör boyutu uyarısını kontrol edip **Senkronizasyonu başlat** seçeneğini seçin.
6. **Yönü örnekle doğrulayın.** Kaynak tarafa zararsız örnek ekleyin. Hedefe ulaştığını doğrulayın. Tam senkronizasyon için diğer tarafta farklı örnekle tekrarlayın. Satır durumuyla birlikte Sorunlar bölümünü de kontrol edin.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-modes-2026-10-10.webp">
    <img src="/screenshots/desktop-sync-modes-2026-10-10.webp" alt="Eşleştirme sihirbazında beş masaüstü senkronizasyon modu, Koru ve yükle seçili ve her modun açıklaması görünür." width="512" height="676" loading="lazy" decoding="async" />
  </a>
  <figcaption>Her modun <strong>yön ve silme açıklaması</strong> vardır. Devam et seçmeden önce ihtiyacınıza uygun davranışı belirleyin. <a href="/screenshots/desktop-sync-modes-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-conflicts-2026-10-10.webp">
    <img src="/screenshots/desktop-sync-conflicts-2026-10-10.webp" alt="Masaüstü sihirbazında Tam senkronizasyon seçili. Çakışma çözümü altında Son değişiklik geçerli ve İki kopyayı da sakla." width="512" height="752" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>Tam senkronizasyon</strong> seçilince mod listesinin altında çakışma seçimleri görünür. Varsayılan <strong>İki kopyayı da sakla</strong> seçeneğidir. Son değişiklik geçerli, bir sürümün yerini alabilir. <a href="/screenshots/desktop-sync-conflicts-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Beklenen sonuç

Çiftin **Mod** sütunu seçiminizle eşleşir. Kaynakta oluşturulan örnekler amaçlanan hedefe ulaşır. Tek yönlü modda yalnızca hedefteki örnek kaynağa geri yüklenmez veya indirilmez.

Silme kuralını doğrulamak için iki tarafta da kopyası bulunan, gözden çıkarılabilir test dosyası kullanın. Kaynaktan kaldırın, senkronizasyonun bitmesini bekleyip iki klasörü kontrol edin. Saklamanız gereken dosyayla yıkıcı kuralı test etmeyin.

## Kayıtlı çiftin modunu değiştirme

Güncel uygulama kayıtlı modu gösterir. Ancak Genel bakış bölümünde mod düzenleme kontrolü yoktur. Yerel yolu ve bulut hedefini kaydedin. Eşleştirmeyi duraklatıp üç noktalı menüden **Kaldır** seçeneğini seçin. Amaçlanan modla yeni eşleştirme oluşturun. Kaldır, mevcut dosyaları silmeden ilişkiyi durdurur.

Yeniden başlatmadan önce mevcut dosyaları inceleyin. Eşleştirmeyi yeniden oluşturmak yeni karşılaştırmadır. Önceki silmeleri veya değiştirmeleri geri almaz. Uygunsa [Silinen dosyalar](/files/restore-deleted) veya [Sürüm geçmişi](/files/version-history) ile kurtarın.

## Sınırlamalar

Koruyucu modlar kaynak silinince hedef kopyaları tutar. Değişiklikleri yine aktarır. Bu nedenle geçmiş her sürümü süresiz sabitlemez. Kullanılabilir kurtarma ve tutulan sürümler, dosya ile hesabın geçerli sınırlarına bağlıdır.

Çakışma kuralları, Tam senkronizasyon birbirine rakip değişiklikler bulduğunda uygulanır. İki kopyayı da sakla otomatik bir kazanan seçmez. Uzlaştırmanız için ek kopyalar bırakabilir. Son değişiklik geçerli, seçilen sürümün saklamak istediğiniz sürüm olduğunu garanti etmez. Çözülmemiş çakışmalar ve atlanan dosyalar için **Sorunlar** bölümünü kontrol edin.

## Sorun giderme

**Yerel değişiklik buluta ulaşmadı.** Çiftin Buluttan al veya Cihaza kaydet modunda olup olmadığını kontrol edin. Bu modlar değişiklikleri buluttan alır. Yerel değişiklikler bu çift üzerinden yüklenmez.

**Bulut değişikliği bu bilgisayara ulaşmadı.** Modun Buluta gönder veya Koru ve yükle olup olmadığını kontrol edin. Bu modlar yerel değişiklikleri yükler. Bulut değişikliklerini almaz.

**Kaynak silinince hedef kopya kayboldu.** İlgili silmeleri aktaran Tam senkronizasyon, Buluta gönder veya Buluttan al modlarını kontrol edin. Dosyayı kurtarmadan önce çifti duraklatın. Aynı ilişki silmeyi tekrarlamasın diye modu inceleyin.

**Yinelenen çakışma kopyaları var.** Sorunlar bölümünü ve çakışma kuralını kontrol edin. İki kopyayı da sakla kullanılıyorsa kendi kopyalarınızı karşılaştırın. Amaçlanan sürümü saklayıp önemli çalışmaya dönmeden önce çakışmayı çözün.

**Mod doğru ama örnek eksik.** Duraklatmayı, çalışma alanını, dışlamaları, depolama alanını ve dosya hatalarını kontrol edin. Çifti yeniden oluşturmadan önce klasör kurulumu sorun giderme adımlarını izleyin.

## Sık sorulan sorular

### Varsayılan olarak hangi mod seçilir?

Güncel sihirbazın varsayılanı Koru ve yükle modudur.

### Tek yönlü senkronizasyon hedefte düzenleme yapılmasını engeller mi?

Hayır. İzinleri değil, aktarım yönünü tanımlar. Hedef değişiklikleri geri aktarılmaz ve sonraki kaynak güncellemelerinden etkilenebilir.

### Koruyucu modla silinmeye dayanıklı yedek oluşturabilir miyim?

Belirtilen yönde silmelerin aktarılmasını önler. Kaynak güncellemeleri yine aktarılır. Ayrı kurtarılabilir kopya gerekiyorsa bağımsız yedek tutun.

## İlgili kılavuzlar

- [Masaüstü senkronizasyonu kurulumu](/desktop/sync-folder)
- [Önceki sürümü geri yükleme](/files/version-history)
- [Silinen dosyaları geri yükleme](/files/restore-deleted)
