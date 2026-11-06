---
{
  "articleId": "hc-rclone-transfer-filters",
  "locale": "tr",
  "revision": 1,
  "title": "rclone aktarımında dosyaları filtreleyin",
  "summary": "rclone kurallarıyla dosyaları dışlayın, seçilen yolları inceleyin, dosya.dev WebDAV kopyasını önizleyin. Kazara sync silmesi olmadan baytları doğrulayın.",
  "category": "integrations",
  "articleSlug": "rclone-transfer-filters",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde yerel kaynak uygulaması ve testleri incelendi. Yerel kanıtlar: src/pages/developer/rclone.astro; apps/web/src/components/api-keys/create-key-dialog.tsx; apps/web/src/pages/integrations/webdav.tsx; apps/api/src/pages/webdav/[...path].ts; apps/api/src/lib/webdav/methods/put.ts; apps/api/src/lib/webdav/methods/get.ts; apps/api/src/lib/webdav/methods/delete.ts; apps/api/src/lib/versioned-write.ts. Resmî kaynaklar: https://rclone.org/filtering/; https://rclone.org/webdav/; https://rclone.org/commands/rclone_copy/; https://rclone.org/commands/rclone_sync/; https://rclone.org/commands/rclone_check/; https://rclone.org/docs/; https://rclone.org/commands/rclone_obscure/. Dış komutlar kaynaktan türetildi ve belirtilenlerde geçici yerel test ortamında kontrol edildi. Üretim erişim bilgileri veya buluta yazma kullanılmadı. Mevcut görüntüler asıl doğrulama kapsamını korur. İnceleme düzeltmesi: eski görsel yerine güncel rehbere uygun, kaynaktan türetilen süreç şeması kondu. İki 1200x675 temada metin kesilmesi ve dar sayfa/tam boyut davranışı incelendi. Şemalar uydurma uygulama arayüzü değil, komut aşamalarını gösterir.",
  "related": [
    "hc-rclone-copy",
    "hc-rclone-download"
  ],
  "keywords": [
    "rclone aktarımdan dosya dışlama",
    "rclone filter-from filtresi",
    "dahil etme dışlama kuralları",
    "WebDAV yükleme"
  ],
  "sourceRevision": 5,
  "sourceHash": "fb0cff1d62ccf508cad476e232637e5ed5872e6b9f7afcbfc24a87d928e86b4e"
}
---
Yedek dosyalarını, geçici klasörleri veya istenmeyen uzantıları aktarım dışında tutmak için rclone filtreleri kullanın. Önce seçilen yolları listeleyin. Aynı kurallarla **copy** önizleyin. Filtre istemci komutunu daraltır, çalınan dosya.dev erişim bilgisinin ulaşabildiği yerleri sınırlamaz.

<figure class="help-screenshot"><a class="process-diagram-link" href="/screenshots/rclone-transfer-filters-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-transfer-filters-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-transfer-filters-help-workflow-2026-10-14-dark.webp"><picture class="process-diagram"><source data-theme-source="dark" media="not all" srcset="/screenshots/rclone-transfer-filters-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rclone-transfer-filters-help-workflow-2026-10-14.webp" alt="Süreç şeması: transfer.rules ile seçilen yolları listeleme, aynı filtreli kopyayı önizleyip çalıştırma, seçili hedef baytlarını karşılaştırma." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Süreç şeması: transfer.rules ile seçilen yolları listeleme, aynı filtreli kopyayı önizleyip çalıştırma, seçili hedef baytlarını karşılaştırma. <a class="process-diagram-full" href="/screenshots/rclone-transfer-filters-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-transfer-filters-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-transfer-filters-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

Örnekler `./sample-source` klasörünün **içeriğini**, `dosya-webdav` adlı WebDAV bağlantısıyla mevcut `filter-checks` klasörüne yükler. `report.pdf`, `draft.bak`, `tmp/cache.txt` ve `photos/photo.jpg` içeren zararsız kaynak ağacı oluşturun. Önemli dosya içermeyen hedef seçin.

Yeni bağlantı için **Profil → API anahtarları → Yeni API anahtarı** içinde anahtar oluşturun. **Tam erişim** ve **Çalışma alanı** seçip **Kısıtlamalar ve geçerlilik süresi → Protokoller → Yalnızca seçtiklerim** altında **WebDAV** izni verin. Üretirken tam `dos_…` anahtarını saklayın. **Entegrasyonlar → WebDAV** içinde tam HTTPS bağlama URL adresini kopyalayın. `rclone config` çalıştırıp yeni `webdav` bağlantısı, Vendor `other`, bu URL, User için anahtar sahibinin e-postası ve gizli Password isteminde API anahtarı girin. Ayarı özel tutun. rclone tarafından gizlenen parola geri çözülebilir.

Normal bağlantı altı koleksiyon listeler. `Images` gibi akıllı görünüm değil, `All` üzerinden yazın. Klasöre sabitlenen anahtarda seçili klasörün alt öğeleri zaten köktür. Aşağıda `dosya-webdav:All/filter-checks` yerine `dosya-webdav:filter-checks` kullanın. Hedefi önce Dosyalar veya `rclone mkdir` ile oluşturun. Anahtar izinleri ve alan rolünüz WebDAV ile aktarıma izin vermelidir. Tam erişim seçmek rolünüzü genişletmez.

## Adımlar: dosyaları dışlayıp aktarımı önizleyin

1. **İki yolu doğrulayın.** İlk copy bağımsız değişkeni kaynaktır, ikincisi dosyaları alır. İndirmede ters çevirip boş yerel hedef seçin. Örnekler asla `sync` kullanmaz.
2. **Seçili kaynak dosyalarını listeleyin.** Tekrarlanan `--exclude` ayarları her yerde `.bak` dosyalarını ve üst düzey `tmp` alt ağacını dışlar:

```sh
rclone lsf ./sample-source --recursive --files-only --exclude '*.bak' --exclude '/tmp/**'
```

Örnek ağaçtan `report.pdf` ve `photos/photo.jpg` bekleyin. `draft.bak` veya `tmp/cache.txt` görünmemelidir. Baştaki `/`, kuralı **kaynak bağımsız değişkeninin köküne** sabitler. `/tmp/**`, `photos/tmp/cache.txt` yolunu dışlamaz. `**` dizin ayırıcılarını geçer, `*` tek yol parçasında kalır. Her platformda desenlerde eğik çizgi kullanın. Bilerek `--ignore-case` eklemedikçe eşleşme büyük/küçük harfe duyarlıdır.

3. **Yazmadan önizleyin.** Filtreler aynen kalsın:

```sh
rclone copy ./sample-source dosya-webdav:All/filter-checks --exclude '*.bak' --exclude '/tmp/**' --dry-run -vv
```

Planlanan yolları ve hataları okuyun. Önizleme hedefe bağlanıp listeleyebilir ama planlanan dosyaları yüklemez. Benzetilmiş aktarım sayaçları baytların ulaştığını kanıtlamaz. Beklenmeyen ad seçildiyse kuralı düzeltip listeleme ve önizlemeyi tekrarlayın.

4. **Kontrol edilen kopyayı çalıştırın.** Yalnızca `--dry-run` kaldırın. Yollar/kurallar kalsın:

```sh
rclone copy ./sample-source dosya-webdav:All/filter-checks --exclude '*.bak' --exclude '/tmp/**' --progress
```

Kabuk joker karakteri rclone uygulamasına iletsin diye desenleri tırnak içine alın. POSIX ve PowerShell üzerinde bu örnekler için tek tırnak çalışır. Windows Command Prompt üzerinde çift tırnak kullanın. Filtre yerine `dosya-webdav:*.pdf` yazmayın.

## Seçili türleri dahil edin veya karma kuralları sıralayın

Yalnızca PDF için dahil etme ailesini tek başına kullanın:

```sh
rclone lsf ./sample-source --recursive --files-only --include '*.pdf'
```

`--include` örtük olarak son bir tümünü dışlama kuralı ekler. İzinli türler ve istisnalar birlikte gerekiyorsa `--include`, `--exclude` ve `--filter` karıştırmak yerine **yalnızca** filtre ailesini kullanın. Kaynak ağacın dışında şu içerikle `transfer.rules` oluşturun:

```text
# Drop private and temporary material before allowing document types.
- /private/**
- *.bak
+ *.pdf
+ *.jpg
- **
```

Kurallar yukarıdan aşağı çalışır, ilk eşleşme geçerlidir. Tek başına `+ *.pdf` diğer her şeyi reddetmez. Açık son `- **` burada zorunludur. Tam satır `#` ve `;` yorumları desteklenir. Satır içi yorum desenin parçası olur. Akış boyunca aynı dosyayı tutun:

```sh
rclone lsf ./sample-source --recursive --files-only --filter-from ./transfer.rules
rclone copy ./sample-source dosya-webdav:All/filter-checks --filter-from ./transfer.rules --dry-run -vv --dump filters
rclone copy ./sample-source dosya-webdav:All/filter-checks --filter-from ./transfer.rules --progress
rclone check ./sample-source dosya-webdav:All/filter-checks --filter-from ./transfer.rules --one-way --download
```

Örnek ağaçta bu kural dosyası `report.pdf` ve `photos/photo.jpg` seçer. `check --download` karşılaştırmak için baytları okur ve indirme kotası kullanır. `--one-way`, hedefte ek dosya bulunmamasını şart koşmadan kaynağın seçtiği dosyaları kontrol eder. Sıfır çıkış, beklenen aday listesi ve başarılı bayt kontrolü bu filtreli kopyanın sonucunu doğrular. Sıfır dışı durum araştırılmalıdır.

## Beklenen sonuç ve silme riskleri

Yalnızca kontrol ettiğiniz kuralların seçtiği dosyalar kopyalanır. Dışlanan yerel dosyalar bilgisayarınızda kalır. Normal **copy** yalnızca hedefteki nesneleri silmez. rclone aktarım gerektiğine karar verirse eşleşen hedef adları değiştirilebilir. dosya.dev, kalıcı kurtarma garantisi yerine sınırlı geçmiş saklama süresiyle yeni sürüm yazar.

Komutu **sync** yaparsanız seçili kapsamındaki hedef dosyaları kaynakla aynı olmak için silinebilir. Normalde dışlanan hedef yolları sync silmesinden korunur. `--delete-excluded` bu korumayı kaldırır, filtrelerin gizlediği dosyaları silebilir. `rclone purge` filtreleri yok sayar. Bu testi temizlemek için kısayol olarak kullanmayın. Bulutta silme uygun dosyaları çöp kutusuna taşır, paylaşım bağlantılarını geçersiz kılar. Yerel hedef silmesi dosya.dev Çöp kutusundan kurtarılamaz.

## Sorun giderme

**Hiçbir şey seçilmiyor.** Köke göre eğik çizgiyi, ad harflerini kontrol edin. Yanlışlıkla dosyalar (`/photos/**`) yerine yalnızca dizin (`/photos/`) eşleştirmediğinizden emin olun. `--dump filters -vv` uygulanan kuralları gösterir. Desenleri düzeltirken aktarım yönünü değiştirmeyin.

**İstisna yok sayılıyor.** Filtre dosyasında dışlama kuralını geniş kapsamlı dahil etme kuralından önce koyun. Filtre ailelerini karıştırmak görünen komut satırı sırasını korumaz. Komutu tek `--filter-from` dosyasına dönüştürün.

**403, Locked veya kota reddi.** Filtreler rol/anahtar kısıtı, kilitli hedef, engelli uzantı veya depolama alanı kotasını aşmaz. WebDAV yüklemesi Content-Length ve mevcut üst klasör gerektirir. 429 durumunda Retry-After süresine uyup istemci eşzamanlılığını azaltın. İndirmede çoklu GET aralık akışları, `--transfers 1` yanında `--multi-thread-streams 0` de gerektirebilir.

## İlgili rehberler

- [dosya.dev rclone bağlantısı ayarlayın](/integrations/rclone)
- [Copy ve sync silme farkını anlayın](/integrations/rclone-copy-vs-sync)
- [Resmî rclone filtre kuralları](https://rclone.org/filtering/)
