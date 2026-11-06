---
{
  "articleId": "hc-desktop-sync-invalid-name",
  "locale": "tr",
  "revision": 1,
  "title": "Masaüstü senkronizasyonunda geçersiz ad hatasını giderin",
  "summary": "Adı değiştirmeniz gerekip gerekmediğine tam hata metniyle karar verin. Öğeyi yeniden deneyin. Düzeltilmiş yolun buluta ulaştığını doğrulayın.",
  "category": "desktop",
  "articleSlug": "desktop-sync-invalid-name",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-15 tarihinde apps/desktop/src/main/sync/index.ts, apps/desktop/src/renderer/pages/SyncPage.tsx, apps/api/src/pages/api/upload/init.ts, apps/api/src/pages/api/sync/commit.ts, apps/api/src/lib/entity-name.ts ve apps/api/src/lib/validation-policy.generated.ts üzerinden yerelde kaynak kodu incelendi. Üretimde geçersiz ad işleme yeniden denenmedi.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-conflicts"
  ],
  "keywords": [
    "masaüstü senkronizasyonu geçersiz ad",
    "masaüstü senkronizasyon hata ayrıntıları",
    "dosya.dev yardım",
    "masaüstü bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "1593ca1d3e90265e18e0c668f2da80557da33bda9f6b934a147ec7747f23be81"
}
---
Alışılmadık bir ad otomatik olarak geçersiz değildir. Yeniden adlandırmadan önce **Sorunlar** bölümündeki tam mesajı kullanın. Yükleme hizmeti bazı karakterleri düzeltir. İşletim sistemleri de farklı yerel kurallar uygular.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-invalid-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-invalid-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-invalid-name-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-invalid-name-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-invalid-name-help-workflow-2026-10-14.webp" alt="Geçersiz ad için dört adım: hatalı öğeyi bulun, 255 karakteri aşan adı kısaltın, çiftin Yeniden dene kontrolünü kullanıp bulutu doğrulayın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Kayıtlı ad hatasını düzeltin. Listedeki her hatayı yeniden denemeye hazırlayın. Çiftin Yeniden dene kontrolünü kullanıp bu yolu doğrulayın. <a class="workflow-map-full" href="/screenshots/desktop-sync-invalid-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-invalid-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-invalid-name-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

**Senkronizasyon** bölümünü açın. **N dosya senkronize edilmedi** rozetini genişletin. **N dosya senkronize edilemedi.** başlıklı listede yol, sunucu veya işletim sistemi hatası ve **yeniden denenecek** ya da **yeniden denenmeyecek** durumu görünür. Başka uygulamanın kullandığı yolu yeniden adlandırmadan önce kopyasını saklayın.

dosya.dev doğrudan yükleme uç noktası baştaki/sondaki boşlukları temizler. `/` ve `\` yerine `_` koyar. Kontrol karakterlerini çıkarır. Tamamı `.` veya `..` olan adı `_` yapar. Temizleme sonrası ad boşsa **file_name is required** döner. Ad 255 karakteri aşıyorsa **Name too long (max 255)** döner. `<`, `>`, çift tırnak ve kesme işareti bu sunucu ilkesinde her durumda reddedilmez.

## Adımlar

1. Çiftin başarısız dosya listesini genişletip senkronize olmayan öğeyi bulun. **Yeniden dene**, o çiftin listedeki tüm hatalarına uygulanır.
2. Yeniden adlandırma gerekip gerekmediğine karar vermeden önce tam yolu ve hata metnini kopyalayın.
3. Mesaj **Name too long (max 255)** ise yararlı uzantıyı koruyarak son adı en fazla 255 karaktere kısaltın.
4. Yerel dosya sistemi reddinde yalnızca işletim sistemi hatasının belirttiği karakteri veya yol biçimini kaldırın. Düzeltilmiş ad klasöründe benzersiz kalsın.
5. Çifte dönün. Listedeki tüm hatalar yeniden çalışmaya hazır olunca tek **Yeniden dene** kontrolünü seçin. **Temizle** kullanmayın. Yalnızca kayıtlı sorunları kapatır.
6. Aktarım sonrası satırın kaybolduğunu kontrol edin. Düzeltilmiş bulut yolunu, dosya boyutunu ve içeriğin okunabildiğini doğrulayın.

Başarısız öğe en fazla beş kez yeniden denenir. Sonra kayıt defterinde **yeniden denenmeyecek** olarak işaretlenir. Genel taşınabilirlik listesine göre çok sayıda dosyayı yeniden adlandırmak gereksiz değişiklik veya ad çakışması yaratabilir. Önce temsili bir yolu düzeltin.

## Beklenen sonuç

Düzeltilmiş öğe amaçlanan benzersiz adla yüklenir ve başarısız dosya listesinde görünmez. Yerel asıl dosya yeni adıyla erişilebilir kalır. İlgisiz dosyalar değişmez.

Yeniden adlandırılan öğe yine başarısızsa yeni tam hatayı kaydedin. Ayırıcı zaten düzeltilmiş olabilir. İzin, ad çakışması, yol uzunluğu veya kilitli dosya hatası farklı çözüm gerektirir.

## İlgili kılavuzlar

- [Senkronizasyon sorunlarını tanılayın](/desktop/sync-issues)
- [Çakışmaları çözün](/desktop/sync-conflicts)
