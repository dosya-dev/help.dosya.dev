---
{
  "articleId": "hc-mobile-search-correct-scope",
  "locale": "tr",
  "revision": 1,
  "title": "Mobilde doğru kapsamda arama yapın",
  "summary": "Etkin mobil çalışma alanında arayın, dosyaları klasörlerden ayırın ve istemcideki dört sıralamadan birini seçin. Aramanın yalnızca açık klasörü kapsadığını varsaymayın.",
  "category": "files",
  "articleSlug": "mobile-search-correct-scope",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/mobile/app/search.tsx, apps/mobile/src/files/search-view.ts, apps/mobile/src/files/api.ts, apps/api/src/lib/listing/file-search-core.ts kaynaklarıyla yerel olarak incelendi. Üretim davranışı denenmedi; bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-switch-account"
  ],
  "keywords": [
    "mobil doğru kapsamda arama",
    "Mobil gezinme ve arama ayrıntıları",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "ac9d29a50e13e4fb0d1ae993a55abf95d3ca5266d0b1d3ae8e155e61734987d0"
}
---
Mobil **Ara**, etkin çalışma alanını sorgular. Aramadan önce açık olan klasörle sınırlı değildir. Bu nedenle doğru çalışma alanını seçmek arama kapsamını belirler.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-search-correct-scope-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-search-correct-scope-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-search-correct-scope-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-search-correct-scope-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-search-correct-scope-help-workflow-2026-10-14.webp" alt="Mobil aramada çalışma alanını doğrulayın, dosya veya klasör adını girin, Tümü, Dosyalar ya da Klasörler ile daraltın. Sonucu açmadan satır ayrıntılarını kontrol edin." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Mobil aramada çalışma alanını doğrulayın, dosya veya klasör adını girin, Tümü, Dosyalar ya da Klasörler ile daraltın. Sonucu açmadan satır ayrıntılarını kontrol edin. <a class="workflow-map-full" href="/screenshots/mobile-search-correct-scope-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-search-correct-scope-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-search-correct-scope-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Ekranda **Tümü**, **Dosyalar** ve **Klasörler** vardır. Sıralama menüsü **Ad A-Z**, **Ad Z-A**, **Önce en yeniler** ve **Önce en eskiler** seçeneklerini sunar. Dönen sayfa istemcide sıralanır; klasörler dosyaların üstünde kalır. API, adın bir bölümünü eşleştirir ve üyelik, dosya erişimi, gizli öğe, kilitli üst klasör ve klasör sınırı kurallarını uygular.

## Adımlar

1. Ana mobil sekmeye dönüp **Ara** ekranını açmadan önce başlıktaki çalışma alanı adını doğrulayın.
2. **Dosya ve klasör ara** alanına dosya veya klasör adının ayırt edici bölümünü girin.
3. **Dosyalar** veya **Klasörler** seçeneğini seçerek karma **Tümü** listesindeki belirsizliği giderin.
4. **Sonuçları sırala** menüsünü açıp mevcut sonuç sayfasına gösterilen dört sıralamadan birini uygulayın.
5. Sonucu açmadan adını ve satır üstverilerini okuyun. Mobil sonuçlar tam klasör yolunu göstermez.
6. Öğe yoksa bulunduğu çalışma alanına geçip yeniden arayın. Sekme veya sıralama değişikliği çalışma alanı kapsamını genişletmez.

Arama çalışma alanı genelinde olsa da klasörle sınırlandırılmış üye yalnızca izinli alt ağacı görür. Mevcut görüntüleyen görmeye yetkili değilse gizli alt öğeler ve kilitli üst klasörün arkasındaki öğeler gösterilmez. Mobil aramada ayrı bir klasör kapsamı filtresi yoktur.

## Beklenen sonuç

Sonuç, mobil başlıkta adı görünen çalışma alanından gelir ve üyenin erişebildiği alt ağaca uyar. Sekmeler ve sıralama dönen sayfayı netleştirir. Sorgunun başka çalışma alanını veya yalnızca önceden açık klasörü aradığı anlamına gelmez.

## İlgili rehberler

- [Mobilde dosyalara göz atın](/files/mobile-browse-files)
- [Mobil hesap değiştirin](/account/mobile-switch-account)
