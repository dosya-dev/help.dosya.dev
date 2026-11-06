---
{
  "articleId": "hc-desktop-deletion-guard",
  "locale": "tr",
  "revision": 1,
  "title": "Beklenmedik toplu silmeye karşı korunun",
  "summary": "Duraklatılan toplu silmeyi inceleyin. Bulut kopyalarını saklamayı veya çöp kutusuna taşımayı seçin. Masaüstü senkronizasyonunda izin ya da ağ hatasından güvenle kurtulun.",
  "category": "desktop",
  "articleSlug": "desktop-deletion-guard",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/desktop/src/main/sync/deletion-guard.ts, apps/desktop/src/main/sync/index.ts, apps/desktop/src/renderer/pages/SyncPage.tsx ve apps/desktop/src/main/sync/sync-engine-refusals.test.ts üzerinden yerel olarak doğrulandı. Üretim davranışı denenmedi, üretimde işlem yapılmadı.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-modes"
  ],
  "keywords": [
    "masaüstü silme koruması",
    "gelişmiş masaüstü senkronizasyonu",
    "dosya.dev yardımı",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "5fe7a7f47de6cf6a317c7a7d011705131ce5896bd56e44abc101e49ce06f211b"
}
---
Yerelde kaybolan dosyalar kasıtlı silmeden çok okunamayan veya bağlantısı kesilmiş klasöre benziyorsa dosya.dev senkronizasyon çiftini duraklatır. Koruma yalnızca çift 10’dan fazla dosya izlerken ve tek izleyici grubunda hem 5’ten fazla dosya hem de izlenen tüm dosyaların yarısından fazlası kaldırılacaksa devreye girer.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-deletion-guard-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-deletion-guard-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-deletion-guard-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-deletion-guard-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-deletion-guard-workflow-map-2026-10-14.webp" alt="Yerelde kaybolan ağaçla bulut kopyalarını saklama ve buluttan da silme kararlarını karşılaştıran masaüstü senkronizasyon koruması." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Bulut kopyalarının ne olacağına karar vermeden önce adı verilen senkronizasyon çiftini ve örnek yolları inceleyin. <a class="workflow-map-full" href="/screenshots/desktop-deletion-guard-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-deletion-guard-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-deletion-guard-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

- Karar vermeden önce harici sürücüyü yeniden bağlayın, ağ birimini yeniden bağlayın veya taşınan yerel klasörü geri getirin.
- **Senkronizasyon** bölümünde çifti hem bulut klasörü adı hem yerel yolla belirleyin. Uyarıda en fazla beş kayıp örnek yol ve kalan sayı görünür.
- Çift düzelene kadar diğer araçların aynı yerel ağacı değiştirmesini durdurun.
- Kendi yüklediğiniz öğeyi silmek için **delete_own_files**, başka üyenin öğesini silmek için **delete_any_file** gerekir. Karışık grup kısmen tamamlanabilir. Koruma, desteklenen Windows, macOS ve Linux derlemelerinde masaüstü senkronizasyonunun parçasıdır. Ayrı plan hakkı gerektirmez.

## Adımlar

1. **dosya.dev bu klasörün senkronizasyonunu duraklattı. _N_ dosya artık yerel klasörde yok.** diye başlayan uyarıyı bulun.
2. Görünen bulut klasörünü, yerel yolu, örnek adları ve toplam sayıyı cihazla karşılaştırın. Sürücü çıkarıldıysa veya klasör yanlışlıkla taşındıysa önce yolu geri getirin.
3. Kaybolma kazara olduysa veya emin değilseniz **Bulut kopyalarını sakla** seçeneğini seçin. dosya.dev sunucuyu değiştirmeden bekletilen grubu temizler, izleyiciyi yeniden başlatır ve tam tarama yapar.
4. Listelenen her kaybolma kasıtlıysa **Buluttan da sil** seçeneğini seçin. dosya.dev bekletilen kimlikleri buluta tek grup olarak gönderirken düğme **Siliniyor…** olur.
5. Sonuç bildirimini ve senkronizasyon etkinliğini inceleyin. Tam silmede **Buluttan _N_ dosya silindi**, saklamada **Bulut kopyaları saklandı** görünür.
6. Sunucu istenenden az öğeyi sildiyse eksik kalanları etkinlik kaydından bulun. dosya.dev başarı bildirmek yerine kalan satırları izlemeye devam eder.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="Silme kararından sonra ilgili çiftin sürdüğünü doğrulamak için masaüstü senkronizasyon etkinliği görünümü." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Karardan sonra ilgili çiftin sürdüğünü ve sunucunun gerçek sonucunu kaydettiğini doğrulayın. <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Her seçim neyi değiştirir?

**Bulut kopyalarını sakla** sunucu verisini silmez. Sonraki tarama, mevcut bulut kopyalarını senkronizasyon çiftinin moduna göre uzlaştırır. İndirme açıksa kopyalar yerelde geri gelebilir.

**Buluttan da sil**, kabul edilen bulut dosyalarını bulut çöp kutusuna taşır. İşlem paylaşılan depolama alanını değiştirir, klasörü senkronize eden tüm cihazları etkileyebilir. Dosyalar yalnızca çöp kutusu saklama süresi boyunca kurtarılabilir. Kalıcı temizleme veya çöp süresinin dolması masaüstü korumasından geri alınamaz.

Soru açıkken izleyici durur, çift **needs-confirmation** bildirir. Çift başına yalnızca bir silme grubu bekletilir. İlgisiz değişiklikler karardan sonraki tam taramayı bekler.

## Sorun giderme

- **No delete permission** veya başka 403 aynı bekletmeyi geri getirir. Çalışma alanı sahibinden veya yöneticisinden doğru silme iznini isteyip yeniden deneyin.
- **session expired** görünürse onaylamadan önce yeniden oturum açın. Dosyalar bekletilir.
- İstek sıklığı sınırı reddinde bir dakika sonra yeniden denemeniz istenir. Uygulama soruyu bırakmaz, silindiğini iddia etmez.
- **İşlem uygulanamadı. Yeniden deneyin.** çifti duraklatılmış bırakır. Bağlantıyı düzeltip çifti yeniden oluşturmak yerine mevcut istemi kullanın.
- Klasörü okuyamayan tarama, dosyaların **were not deleted this time** olduğunu ve bir sonraki sağlıklı taramada yeniden deneneceğini bildirebilir. Önce yola erişimi düzeltin.

## Beklenen sonuç

Seçilen çift yalnızca bekletilen grup saklandıktan veya başarıyla işlendikten sonra sürer. Saklama sunucu dosyalarını korur. Onay, yalnızca sunucunun kabul ettiği kimlikleri çöpe taşır. Retlerde bekletme ve izlenen kayıtlar korunur. Böylece sessiz veri kaybı olmadan kurtarma yapılabilir.

## İlgili rehberler

- [Senkronizasyon sorunlarını inceleyin](/desktop/sync-issues)
- [Senkronizasyon modu seçin](/desktop/sync-modes)
