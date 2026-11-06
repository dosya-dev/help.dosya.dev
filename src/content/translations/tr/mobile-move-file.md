---
{
  "articleId": "hc-mobile-move-file",
  "locale": "tr",
  "revision": 1,
  "title": "Mobilde dosya taşıyın",
  "summary": "Bulut dosyasını kendi çalışma alanındaki görünür klasöre taşıyın. Klasör sınırı, kilit ve çakışma hatalarını çözün. Yalnızca üstverinin değiştiğini doğrulayın.",
  "category": "files",
  "articleSlug": "mobile-move-file",
  "status": "published",
  "lastReviewed": "2026-10-23",
  "verification": "apps/mobile/app/pick-destination.tsx, src/files/FileActionsSheet.tsx, mutations.ts, mutationHooks.ts, apps/api/src/pages/api/files/[id]/move.ts ve erişim denetimli testlerle yerel olarak doğrulandı. Bu revizyon üretimde yayımlanmayı bekliyor.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "mobil dosya taşıma",
    "mobil dosya işlemleri",
    "bulut dosyası taşı",
    "bulut depolama",
    "dosya yedekleme"
  ],
  "sourceRevision": 6,
  "sourceHash": "f20737d1b506147608771fee977aec1bd3b829ed443a8eb264d079b0ab65befe"
}
---
Taşıma, tek saklanan dosyayı güncel çalışma alanının klasörleri arasında taşır. Bayt indirmez veya çoğaltmaz; bulut üstverisini değiştirir. Mobil seçici başka çalışma alanına aktarım yapamaz.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-move-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-move-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-move-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-move-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-move-file-workflow-map-2026-10-14.webp" alt="Kaynak işlem panelinden yalnızca klasörlerde ilerlemeye ve sunucu hedef denetimlerine giden mobil dosya taşıma akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Etkin alanın klasör ağacında ilerleyip gösterilen dizini seçin. API kaynak ve hedefi doğrulasın. <a class="workflow-map-full" href="/screenshots/mobile-move-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-move-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-move-file-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. **Dosyalar** sekmesini açıp doğru alanı seçin. Taşınacak nesneyi bulun.
2. İşlemlerinden **Taşı** düğmesine basın. Yüklü izin kümesinde `upload_files` olan rollere görünür. API gönderimde izni yeniden denetler.
3. **Taşı…** içinde klasörlere dokunarak inin. Yalnızca ada göre sıralı alt klasörler görünür. **Alt klasör yok**, bu dizinde görünür alt klasör yok demektir. Dizin yine seçilebilir.
4. Gösterilen dizin için **Buraya taşı** düğmesine basın. En üstte bu, alan köküdür.
5. **Taşındı** mesajını bekleyin. Seçici kapanıp dosya sorguları yenilenir. Hedefi açın; öğenin önceki klasörde kalmadığını doğrulayın.

Seçici etkin alanı kullanır; alanlar arası hedef sunmaz. Klasörle sınırlı üye yalnızca atanmış kökte dolaşıp taşıyabilir. Alan kökünü seçmek **You cannot move a file outside the folder you're confined to**; kapsam dışı kaynak **This file is outside the folder you're confined to** döndürür.

Diğer retler başarısız denetimi belirtir:

- **You don't have permission to move files**, rolde `upload_files` yok demektir.
- **This file is locked and cannot be moved**, kilitli kaynağı korur.
- **This file is inside a locked folder. Unlock the folder to move it.**, kilitli üst klasöre uygulanır.
- **Target folder not found**, eksik veya gizli hedef içindir.
- **Target folder is locked**, hedefe yazmayı engeller.
- **File is already in this folder**, değişikliksiz işlemi reddeder.
- **A file with this name already exists in the target folder**, çakışmayı engeller. Mobil taşınan dosyayı otomatik yeniden adlandırmaz.

Etkin WordPress yedekleme kilidi kaynak veya hedefi de reddedebilir. Yedeğin korunduğu son UTC zamanı belirtilir. Sunucu hatası bildirilir, seçici açık kalır. Kısmi taşıma kaydedilmez.

Başarıda API klasör referansını değiştirir. Kaynak/hedef listelerini ve senkronizasyon anlık görüntülerini geçersiz kılar, `file_moved` etkinliği kaydeder. Aynı dosya kimliği, baytlar ve sürüm geçmişi kalır. Değişiklik ortak bulut durumuna hemen yansır. Özel geri alma düğmesi yoktur. Yanlış hedefe taşıdıysanız elle geri taşıyın.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Yerel bulut dosyası hedef seçicisi için iPhone ve Android uygulama indirme kartları." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Yalnızca klasör gösteren **Taşı…** seçicisi için güncel mobil istemciyi kullanın. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Yenilemeden sonra nesne hedef klasörde bir kez görünür, kaynakta görünmez. Cihaz kopyası oluşmaz. Salt taşıma yüzünden çalışma alanı depolama kullanımı artmamalıdır.

Hata sürerse yeniden denemeden rol, klasör sınırı, kilit, hedef veya çakışma nedenini çözün. Başlıktan alan değiştirmek Dosyalar görünümünü değiştirir. Taşımayı alanlar arası aktarıma dönüştürmez.

## İlgili rehberler

- [Mobilde saklanan dosyaları bulma](/files/mobile-browse-files)
- [Mobil erişim denetimlerini anlama](/account/mobile-permissions)
