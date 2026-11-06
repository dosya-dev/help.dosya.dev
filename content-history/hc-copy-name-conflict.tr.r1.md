---
{
  "articleId": "hc-copy-name-conflict",
  "locale": "tr",
  "revision": 1,
  "title": "Kopyalanan dosyanın ad çakışmasını çözün",
  "summary": "Hedefin üzerine yazmadan kopya ad çakışmasını çözün. Copy of adlandırmasını anlayıp benzersiz ad veya klasörle güvenle yeniden deneyin.",
  "category": "files",
  "articleSlug": "copy-name-conflict",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/api/src/pages/api/files/[id]/copy.ts, apps/api/src/lib/repo/file-copy.ts ve apps/web/src/pages/files.tsx ile incelendi. Üretimde kopyalama denenmedi.",
  "related": [
    "hc-preview-files",
    "hc-organize-files"
  ],
  "keywords": [
    "kopya adı çakışması",
    "dosya ayrıntıları ve kopyalama",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "ca2cde9e053c2fe5fc2fad639d3f296223a05c761f15a1fabc78e1f80342cff8"
}
---
dosya.dev kopyalarken mevcut dosyayı sessizce değiştirmez. Web’de Dosyalar, mevcut klasöre hemen kopyalar. Çakışma çözme iletişim kutusu veya hedef sorusu göstermez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/copy-name-conflict-workflow-map-2026-10-14.webp" data-light-href="/screenshots/copy-name-conflict-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/copy-name-conflict-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/copy-name-conflict-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/copy-name-conflict-workflow-map-2026-10-14.webp" alt="Dosyalar’ı açma, öğeyi kopyalama, ad çakışmasını inceleme ve hedefin üzerine yazılmadığını doğrulamanın açık/koyu dört adımı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Temaya uyumlu harita, çakışma kontrolünü ve iki öğenin ayrı adlarda tutulması gerektiğini gösterir. <a class="workflow-map-full" href="/screenshots/copy-name-conflict-workflow-map-2026-10-14.webp" data-light-href="/screenshots/copy-name-conflict-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/copy-name-conflict-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Otomatik ad nasıl işler?** Kaynak klasöre kopyalanan dosyanın varsayılan adı `Copy of {filename}` olur. Başka istemci/API’den farklı klasöre kopyalama isteğinde varsayılan ad, asıl addır. Hedefte bu ad varsa API, 409 ile `A file with this name already exists in the target folder` döndürür.

## Adımlar

1. **Dosyalar** bölümünde kaynak klasörü açın. Kaynak menüsünden **Kopyala** seçeneğini seçmeden `Copy of {filename}` adlı dosya olup olmadığını kontrol edin.
2. Çakışma yoksa **Kopyala** seçeneğini seçin. Web’de başarı **Kopyalandı — Bu klasöre bir kopya eklendi.** bildirir.
3. **Kopyalanamadı. — Dosya kopyalanamadı.** görünürse yenileyip otomatik adı arayın. Web bildirimi API’nin ayrıntılı çakışma metnini göstermez.
4. İkisini tutmak için mevcut `Copy of …` öğesini adlandırın veya taşıyıp tekrar deneyin. Kopya adı/hedefi belirtmeyi destekleyen istemciden benzersiz hedef adı da verilebilir.
5. Önceden mevcut hedefin kimlik ve içeriğinin değişmediğini doğrulayın. Yeni kopyayı ayrı açıp yeni kimliğini kontrol edin.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Campaign overview.png görsel önizlemesinde boyut, tür, bölge, yükleyen, tarihler ve kaynak Ayrıntıları." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Görüntüleyici görseli, mevcut hedefi yeni kopyadan ayırabilecek üstveriyi gösterir. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**İzinler ve depolama.** Kopya `upload_files`, kaynak/hedef görünürlüğü ve tam boyut için yeterli çalışma alanı kotası gerektirir. Dosya/üst klasör kilidi kaynağı engelleyebilir. Korunan WordPress yedeği hedefi yeni içeriği reddeder. Klasör kısıtında kaynak ve hedef izinli sınırda olmalıdır.

**Diğer kopyalama hataları.** API `This file is locked and cannot be copied`, `This file is inside a locked folder. Unlock the folder to copy it.`, `You don't have permission to copy files`, `Target folder not found`, kota/erişim bilgisi boyut hataları, `Source file not found in storage` veya `Could not copy file in storage` bildirebilir. Mevcut hedefi silmek yerine belirtilen koşulu düzeltin.

## Beklenen sonuç

İlk hedef dosyası bayt bayt korunur. Başarılı tekrar, benzersiz adla ayrı kimlikli kopya oluşturur; nesne boyutu kadar depolama kullanır.

## İlgili kılavuzlar

- [Çakışmayı çözmeden iki dosyayı önizleyin](/files/preview-files)
- [Mevcut hedefi yeniden adlandırın veya taşıyın](/files/organize-files)
