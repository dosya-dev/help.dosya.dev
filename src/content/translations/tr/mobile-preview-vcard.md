---
{
  "articleId": "hc-mobile-preview-vcard",
  "locale": "tr",
  "revision": 1,
  "title": "Mobilde vCard açın",
  "summary": "Mobilde vCard’ı 200 KiB içinde önizleyip kişi okuyucusunu açın. Okuyucunun ayrı 5 MiB ayrıştırma sınırını öğrenin.",
  "category": "files",
  "articleSlug": "mobile-preview-vcard",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/mobile/src/viewer/useFilePreview.ts, apps/mobile/src/viewer/viewerModel.ts, apps/mobile/src/viewer/stages/ContactsStage.tsx, apps/mobile/src/contacts/vcardFile.ts ve apps/mobile/app/(tabs)/(files)/file/[id]/contacts.tsx yerel kaynakları incelendi. Üretim davranışı test edilmedi; bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "mobil vCard önizleme",
    "mobil belge önizlemeleri",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "9c488b6e21a1f4bc233dda9245e41a15742b141a95cee494a827e00e9f918a67"
}
---
`.vcf` dosyası en fazla 200 KiB ise uygulama içinde kişi önizlemesinde açılır. İlk ekranda ham `BEGIN:VCARD` yerine en fazla dört kart gösterilir. **1 kişiyi görüntüle** veya **Kişileri göster**, aranabilir kişi okuyucusunu açar.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-preview-vcard-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-vcard-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-vcard-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-preview-vcard-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-preview-vcard-help-workflow-2026-10-14.webp" alt="Mobil vCard: 200 KiB önizleme sınırı, Kişileri göster, kişi işlemleri ve kilitsiz dosyayı yeni sürüm kaydetme akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Akış, görüntüleyicinin 200 KiB getirme sınırıyla kişi okuyucusunun sonraki 5 MiB koruyucu ayrıştırma sınırını ayırır. <a class="workflow-map-full" href="/screenshots/mobile-preview-vcard-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-vcard-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-vcard-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Önizleme görünen adı ve ilk telefon, e-posta, kuruluş bilgisini veya **Numara yok** metnini gösterir. Dörtten fazla kart varsa **ve _N_ tane daha** ekler. Kişi yolu da 5 MiB üzeri gövdeyi reddeder; bu sonraki ayrıştırma koruması görüntüleyicinin 200 KiB getirme sınırını yükseltmez.

## Adımlar

1. **Dosyalar** bölümünde `.vcf` açın. Uygulama içi önizleme için görünen boyutun en fazla 200 KiB olduğunu kontrol edin.
2. Tam listeyi açmadan dört kartlık özeti ve kalan kişi sayısını inceleyin.
3. **1 kişiyi görüntüle** veya **_N_ kişiyi görüntüle** ile okuyucuyu açın.
4. Cihaz adres defterine aktarmadan ad, telefon, e-posta veya kuruluş arayın.
5. Telefon ya da e-postaya yalnız cihazın arama veya posta uygulamasına göndermek istiyorsanız dokunun. VCF’yi açmak tek başına içe aktarmaz.
6. Dosyada kilit yoksa yalnız yeni bulut sürümü istiyorsanız **Değişiklikleri kaydet** düğmesine basın. Değişmeyen gizli alanlar korunur.

Hâlâ parola isteyen tam kilitli dosyalar ve 200 KiB üstü dosyalar görüntüleyicide kalır; büyük metin seçeneği ayrıştırma yerine indirme sunar. Doğrudan veya önceden girilmiş kişi yolunun ayrı 5 MiB sınırı vardır. Salt görüntüleme dosyası salt okunur açılır. Kilitsiz dosya dosya.dev’de düzenlenebilir; kaydetmek yeni VCF sürümü yükler, telefonun Kişiler veritabanına sessizce eklemez.

## Beklenen sonuç

200 KiB sınırındaki VCF cihaz içe aktarımı olmadan kişi adlarını ve kullanılabilir alanları gösterir. Büyük dosyalarda indirme seçeneği kalır; bilerek düzenlemek yeni dosya.dev sürümü oluşturur.

## İlgili kılavuzlar

- [Mobilde dosyalara göz atın](/files/mobile-browse-files)
- [Mobilde indirin](/files/mobile-download-file)
