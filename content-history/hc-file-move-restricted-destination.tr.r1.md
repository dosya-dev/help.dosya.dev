---
{
  "articleId": "hc-file-move-restricted-destination",
  "locale": "tr",
  "revision": 1,
  "title": "Kısıtlı klasöre taşımadan erişimi kontrol edin",
  "summary": "Engellenen taşımada yükleme iznini, klasör kısıtını, hedef görünürlüğünü, kilitleri, yedek korumasını ve ad çakışmasını kontrol edin.",
  "category": "files",
  "articleSlug": "file-move-restricted-destination",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/api/src/pages/api/files/[id]/move.ts, apps/api/src/lib/repo/file-move.ts ve apps/web/src/pages/files.tsx ile incelendi. Üretim izinleri değişmedi.",
  "related": [
    "hc-move-rename",
    "hc-copy-file"
  ],
  "keywords": [
    "dosya taşıma kısıtlı hedef",
    "Dosya taşıma ve kopyalama önlemleri",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "56034ee2efadb9c7022f6e1dd04940a1a72279f369b6927edb2deb7743e7fbcc"
}
---
Seçicide görünen hedef, sunucunun son erişim izni kontrolünde reddedilebilir. Daha geniş çalışma alanı erişimi istemeden tam kuralı teşhis edin.

<figure class="help-screenshot"><a href="/screenshots/file-move-restricted-destination-help-workflow-2026-10-14.webp"><img src="/screenshots/file-move-restricted-destination-help-workflow-2026-10-14.webp" alt="Taşıma seçicisini açma, rol/erişim kurallarını kontrol etme, izinli hedefi deneme ve listeyi yenilemenin dört adımlı haritası." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Harita, kısıtlı hedefe taşımadan önce gereken izin incelemesini gösterir. <a href="/screenshots/file-move-restricted-destination-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Gerekli izin.** Dosya taşımak `upload_files` gerektirir. Yoksa web normalde **Taşıma hedefi seç…** seçeneğini gizler; doğrudan istek `You don't have permission to move files` döndürebilir.

## Adımlar

1. Kaynağın görünür ve kilitsiz olduğunu doğrulayın. Doğrudan kilit `This file is locked and cannot be moved`, üst klasörün kilidi `This file is inside a locked folder. Unlock the folder to move it.` döndürür.
2. **Taşıma hedefi seç…** seçeneğini açıp aynı çalışma alanından hedef seçin. Seçicide görünmesini son izin kararı saymayın.
3. Sınırlandırılmış üyede kaynak/hedefin atanmış kök klasörün alt ağacında olduğunu doğrulayın. API `This file is outside the folder you're confined to` veya `You cannot move a file outside the folder you're confined to` döndürebilir.
4. Hedefin hâlâ mevcut, görünür ve kilitsiz olduğunu doğrulayın. Tam API yanıtları arasında `Target folder not found` ve `Target folder is locked` vardır.
5. Aynı adla mevcut dosyayı kontrol edin. Çakışmada `A file with this name already exists in the target folder` döner; üzerine yazılmaz.
6. İzinli hedefle yeniden deneyin. Aynı kimliğin orada görünmesini, kaynak klasörden kaybolmasını doğrulayın.

<figure class="help-screenshot"><a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="Kök, Projects, Brand assets, Client contracts ile İptal ve Taşı işlemlerini listeleyen Klasöre taşı seçicisi." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Görsel aday hedef ağacını gösterir. API seçimden sonra da klasör kısıtı, görünürlük ve kilit kurallarını uygular. <a href="/screenshots/move-file-picker-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Korunan yedek klasörleri.** Yedek koruması etkinken mevcut WordPress yedeği taşımanın kaynağı veya hedefi olamaz. Korumayı aşmak yerine normal çalışma alanı klasörü seçin veya yedeğin desteklenen yaşam döngüsünü izleyin.

**Ret neyi değiştirir?** Reddedilen taşıma klasör referansını, baytları, sürümleri ve ayrılan depolamayı değiştirmez. Web’de **Taşınamadı. — Dosya taşınamadı.** görünür. Ayrıntılı API mesajı görünmese de rol, klasör kısıtı, kilit, hedef ve çakışma koşullarını inceleyin.

**Destek için.** Dosya kimliği, kaynak klasör kimliği, hedef kimliği, etkin çalışma alanı ve varsa tam API yanıtını verin. Kilit için kullanılan erişim bilgilerini veya kurtarma sırlarını paylaşmayın.

## Beklenen sonuç

İzinli hedef mevcut kimliği kabul eder; dosya eski klasörde artık listelenmez. Reddedilen istek kısmi kopya oluşturmaz; dosyayı ilk yolunda bırakır.

## İlgili kılavuzlar

- [Taşıma izinlerini ve dosya konumunu kontrol edin](/files/move-and-rename)
- [Yalnızca ikinci nesne istiyorsanız Kopyala kullanın](/files/copy-file)
