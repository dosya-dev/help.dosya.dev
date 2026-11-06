---
{
  "articleId": "hc-trash-restore-name-conflict",
  "locale": "tr",
  "revision": 1,
  "title": "Geri yüklemede ad çakışmasını çözün",
  "summary": "Dosya geri yüklemede ad çakışması retlerini çözün. Klasör kökünün otomatik numaralanmasını anlayın; başka kaydın üzerine yazmadan hedefi doğrulayın.",
  "category": "files",
  "articleSlug": "trash-restore-name-conflict",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/pages/api/folders/[id]/index.ts ve apps/api/src/lib/files/purge.ts ile incelendi. Üretim davranışı sorgulanmadı; bu revizyon yayımlanmayı bekliyor. 2026-10-23 tarihli dar kaynak kontrolü: apps/api/src/pages/api/files/[id]/index.ts üzerinden dosya ön kontrolü ve benzersizlik kısıtı yedeği, apps/api/src/pages/api/folders/[id]/index.ts üzerinden alt ağacın işlem içinde reddi ve kök adı ile geri yükleme ad çakışması testleri doğrulandı. Eski aynı adla birlikte bulunma iddiası düzeltildi. İlk tam inceleme tarihi korundu; üretimde işlem yapılmadı. 2026-10-23 tarihli dar kaynak kontrolü: apps/api/src/lib/folder-trash.ts, apps/api/src/lib/workspace-do/repo/folders.ts ve folder-trash.unit.test.ts üzerinden uygun kök adının ek denemesinin (1) değil (2) ile başladığı doğrulandı. İki örnek düzeltildi. İlk tam inceleme tarihi korundu; üretimde işlem yapılmadı.",
  "related": [
    "hc-review-deleted-items",
    "hc-restore-deleted"
  ],
  "keywords": [
    "çöp kutusundan geri yüklemede ad çakışması",
    "Silinen öğeleri saklama ve temizleme",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 7,
  "sourceHash": "820fce3cfdc591cfccf171eea6a55fe5a5bff19d9d8e32016ed0f5a355a27190"
}
---
Geri yükleme türe göre değişir. Hedefte aynı adlı mevcut dosya varsa `409 name_conflict` ile reddedilir. İki dosyadan biri sessizce değiştirilmez veya yeniden adlandırılmaz. Klasör kökü `Photos (2)` gibi uygun ad alır. Ancak alt ağaçtaki çakışan dosya tüm geri yüklemeyi reddettirebilir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/trash-restore-name-conflict-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-restore-name-conflict-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-restore-name-conflict-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/trash-restore-name-conflict-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/trash-restore-name-conflict-workflow-map-2026-10-14.webp" alt="Silinen dosya/klasörü belirleme, hedefini kontrol etme, geri yükleme ve sonuç adını okumanın temaya uyumlu dört adımı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Harita otomatik klasör adlandırmasını dosya geri yükleme yolundan ayırır. <a class="workflow-map-full" href="/screenshots/trash-restore-name-conflict-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-restore-name-conflict-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-restore-name-conflict-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. **Silindi** bölümünde hedefin dosya mı klasör mü olduğunu belirleyin. Aynı ada işlem yapmadan zamanları ve ayrıntıları karşılaştırın.
2. Biliyorsanız ilk hedefi kontrol edin. İstenen adda klasör zaten varsa geri yüklenenin sonraki uygun numaralı adı almasını bekleyin.
3. Tek satırda **Geri yükle** seçin. Geri yükleme yolu aynı rol koşullarını kullandığı için ilgili kendi/tüm dosyaları silme izni gerekir.
4. Klasörde bildirimde dönen adı okuyun. dosya.dev eski çöp kutusu satırının adı yerine sunucunun seçtiği son adı kullanır.
5. Dosya geri yüklemede adın bulunduğu bildirilirse silineni çöp kutusunda bırakın; hedefteki mevcut kaydı inceleyin. Kimliğini doğrulamadan çakışan dosyayı yeniden adlandırmayın/taşımayın. Sonra **Geri yükle** seçeneğini deneyin. Klasör geri yüklemesi de alt ağaçta dosya adı çakışması bildirebilir. Bu ret alt ağacı çöp kutusunda bırakır.
6. Hangi kaydın hangisi olduğunu doğruladıktan sonra birini yeniden adlandırın veya taşıyın. Dosya adı en fazla 255, klasör adı 100 karakterdir. Klasör adı tek yol bölümü kalmalıdır.

**Diğer geri yükleme engelleri.** Dosyanın klasörü hâlâ çöp kutusundaysa `This file's folder is in the trash - restore the folder first` ile reddedilir. Başka klasörle birlikte silinen klasör, üst çöp kutusu kökü üzerinden geri yüklenmelidir.

## Beklenen sonuç

Klasör kökü `Name (2)` gibi uygun adla dönebilir. Aynı adlı mevcut dosyayla çakışma, yinelenen ad veya baytların üzerine yazma yerine bildirilir. Yeniden denemeden doğru mevcut dosyanın kimliğini doğrulayıp ad çakışmasını giderin; son geri yükleme hedefini doğrulayın.

## İlgili kılavuzlar

- [Geri yüklemeden Silindi öğelerini inceleyin](/files/review-deleted-items)
- [Silinen dosya ve klasörleri geri yükleyin](/files/restore-deleted)
