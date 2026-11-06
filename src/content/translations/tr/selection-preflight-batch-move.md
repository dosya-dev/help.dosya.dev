---
{
  "articleId": "hc-selection-preflight-batch-move",
  "locale": "tr",
  "revision": 1,
  "title": "Toplu taşımadan önce kontrol edin",
  "summary": "Dosya veya klasörleri taşımadan önce sayfayla sınırlı seçimi, hedefi, izinleri, kilitleri ve ad çakışmalarını kontrol edin. Sonra her sonucu doğrulayın.",
  "category": "files",
  "articleSlug": "selection-preflight-batch-move",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/files.tsx, apps/web/src/components/folder-picker-dialog.tsx, apps/api/src/pages/api/files/[id]/move.ts ve apps/api/src/pages/api/folders/[id]/move.ts üzerinden incelendi. Canlı işleyiş sorgulanmadı; bu sürüm yayımlanmayı bekliyor.",
  "related": [
    "hc-select-multiple-files",
    "hc-clear-file-selection"
  ],
  "keywords": [
    "toplu taşıma öncesi seçim kontrolü",
    "çoklu dosya seçimi işlemleri",
    "dosya.dev yardımı",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "dadfc34b13cc9fadd0c87ca65b4201929c14f9494c35e5aa26f6629b279f161a"
}
---
Toplu taşıma, güncel Dosyalar görünümünde seçili satırları işler. Tam sayfayı ve hedefi önceden kontrol edin. Sayfa, klasör, filtre, arama, kitaplık türü veya çalışma alanını değiştirmek seçimi temizler.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/selection-preflight-batch-move-workflow-map-2026-10-14.webp" data-light-href="/screenshots/selection-preflight-batch-move-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/selection-preflight-batch-move-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/selection-preflight-batch-move-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/selection-preflight-batch-move-workflow-map-2026-10-14.webp" alt="Temaya uyumlu dört adım: Seçili satırları kontrol edin, Taşı açın, hedefi seçin. Taşınan veya atlanan öğeleri inceleyin." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Harita, sayfayla sınırlı seçim kontrolünü hedef ve sonuç kontrollerinden ayırır. <a class="workflow-map-full" href="/screenshots/selection-preflight-batch-move-workflow-map-2026-10-14.webp" data-light-href="/screenshots/selection-preflight-batch-move-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/selection-preflight-batch-move-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**İzinler ve engeller.** Dosya taşımak `upload_files`, klasör taşımak `rename_folders` gerektirir. Kapsamı sınırlandırılmış üye, atanmış alt ağacın dışına içerik taşıyamaz. Tam dosya kilitleri, kilitli üst klasörler, gizli hedefler, kilitli hedefler ve kilitli WordPress yedekleri işlemin reddedilmesine yol açabilir.

## Adımlar

1. **Dosyalar** içinde öğelerin bulunduğu kaynak klasörü ve sayfayı açın. Taşımak istediğiniz satırı gizleyen arama veya filtreyi kaldırın.
2. Dosya veya klasörleri kutularıyla, Ctrl-tıklama ya da Command-tıklamayla seçin. **N öğe seçildi** rozetini okuyun. **Tümünü seç** yalnızca bu sayfada yüklenmiş satırları kapsar; kilidi açılmamış tam kilitli dosyayı atlar.
3. Başlamadan önce hedefi kontrol edin. Aynı adlı dosya veya klasör `409` reddine yol açar. Öğeyi güncel klasörüne taşımak zaten orada olduğu için reddedilir.
4. **Taşı** seçeneğini seçin. Sonra **Klasör arayın…**, klasör ağacı veya **Kök (en üst düzey)** kullanın. Klasör araması eşleşmeleri istemeden önce 250 ms bekler. Seçici çalışma alanını değiştirmez.
5. İstenen hedefi seçip **Taşı** kullanın. dosya.dev seçili öğeleri eşzamanlı taşır. Live Photo fotoğrafı, video satırı seçilmemiş olsa da eş videosunu taşır.
6. Son bildirimi okuyun. **Taşındı**, başarıyla taşınan seçili öğe sayısını bildirir. **Taşıma tamamlandı**, kaçının taşındığını ve atlandığını bildirir. Atlanan satırı yeniden denemeden hem kaynağı hem hedefi açın.

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="İki satırı seçili Dosyalar listesi; 2 öğe seçildi rozeti, ZIP olarak indir, Paylaş, Taşı, Sil, Tümünü seç ve Temizle denetimleri." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Dosyalar araç çubuğu sayıyı ve güncel seçimi kullanacak toplu işlemleri gösterir. <a href="/screenshots/download-multi-select-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Yeniden denemeden ret nedenini giderin.** API’ler `This file is locked and cannot be moved`, `Target folder is locked`, `A file with this name already exists in the target folder`, `Folder is already here` veya `Cannot move a folder into its own subfolder` döndürebilir. Çakışan öğeyi yeniden adlandırın veya taşıyın; ilgili kaynak veya hedefin kilidini açın ya da izinli alt ağacınız içinde konum seçin.

## Beklenen sonuç

Başarılı her öğe seçilen klasörde bir kez görünür ve kaynaktan çıkar. Atlanan öğe yerinde kalır. Başarıyla taşınanları yeniden taşımadan onun kilit, izin, döngü veya ad çakışması nedenini düzeltebilirsiniz.

## İlgili kılavuzlar

- [Tek işlem için birden fazla dosya seçin](/files/select-multiple-files)
- [Dosyaları değiştirmeden seçimi temizleyin](/files/clear-file-selection)
