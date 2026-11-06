---
{
  "articleId": "hc-upload-prepare-file-names",
  "locale": "tr",
  "revision": 1,
  "title": "Yüklemeden önce dosya adlarını hazırlayın",
  "summary": "Büyük yükleme grubundan önce adları dosya.dev’in temizlemesine, 255 karakter sınırına, uzantı kurallarına ve aynı adla sürüm oluşturmaya göre hazırlayın.",
  "category": "uploading",
  "articleSlug": "upload-prepare-file-names",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-15 tarihinde yerel kaynaklar incelendi. Bu revizyonun üretim davranışı denenmedi. Doğrulama kaynakları: apps/web/src/lib/upload-limits.ts, apps/web/src/lib/validation-policy.generated.ts, apps/web/src/lib/dropped-entries.ts, apps/api/src/pages/api/upload/init.ts, apps/api/src/lib/workspace-do/durable-object.ts.",
  "related": [
    "hc-upload-files",
    "hc-upload-states"
  ],
  "keywords": [
    "yüklemeden önce dosya adlarını hazırlama",
    "Yükleme hazırlığı ve ön kontrol",
    "dosya.dev yardım",
    "dosya yükleme"
  ],
  "sourceRevision": 5,
  "sourceHash": "4d4cdaab75b1c862bf45c7ed9e22c8636e4f0f6383d02b10fca6cbdabac42411"
}
---
Web yükleyicisi gelen adları doğrulamadan önce temizler. Baştaki ve sondaki boşluklar kırpılır. `/` ve `\\`, `_` olur. ASCII kontrol karakterleri kaldırılır. Tam adı `.` veya `..` olan dosyalar `_` olur. Sonuç en fazla 255 karakter olmalıdır.

Çalışma alanı yükleme kuralları uzantılara izin verebilir veya engel koyabilir. dosya.dev uzantıyı son ekten küçük harfle çıkarır. Aynı hedefte aynı adlı dosya normalde mevcut dosyanın yeni sürümü olur. İkisi ayrı etkin öğe kalacaksa önce kaynaklardan birini yeniden adlandırın.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/upload-prepare-file-names-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-prepare-file-names-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-prepare-file-names-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/upload-prepare-file-names-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/upload-prepare-file-names-help-workflow-2026-10-14.webp" alt="Ad çakışması, 255 karakter sınırı, çalışma alanı uzantı kuralları ve kaydedilen örnek ad kontrolünü gösteren dört adımlı ön kontrol." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Gruptan önce çakışma, uzunluk ve uzantıları kontrol edin. Tek örnek yükleyip <strong>Dosyayı görüntüle</strong> ile kaydedilen adını doğrulayın. <a class="workflow-map-full" href="/screenshots/upload-prepare-file-names-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-prepare-file-names-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-prepare-file-names-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Son dosya.dev klasörünü açıp kaynak adlarını mevcut etkin dosyalarla karşılaştırın. Yeni sürüm amaçlanmıyorsa yeni adlar seçin.
2. Kırpmadan sonra uzantı dâhil her dosya adı en fazla 255 karakter olsun. Uzun sonuç **Name too long (max 255)** ile reddedilir.
3. Tam kayıtlı yazım önemliyse yol ayırıcılarını ve ASCII kontrol karakterlerini kendiniz değiştirin. Aksi halde yükleme sırasında otomatik temizlenirler.
4. Yerel platform izin veriyorsa normal tırnakları, kesme işaretlerini, `<` ve `>` karakterlerini koruyun. dosya.dev’in güncel tek yol bileşeni ilkesi bunları reddetmez.
5. Her son ekin çalışma alanının izin veya engel listesine uyduğunu doğrulayın. İzin listesi uzantı gerektiriyorsa uzantısız dosyalar **(no extension)** olarak bildirilir.
6. Tek örnek yükleyip **Bitti** durumunu bekleyin. Kaydedilen adı incelemek için **Dosyayı görüntüle** seçin. Temizleme amaçlanan adı değiştirdiyse büyük gruptan önce yerel kaynağı yeniden adlandırın.

<figure class="help-screenshot"><a href="/screenshots/files-upload-2026-10-10.webp"><img src="/screenshots/files-upload-2026-10-10.webp" alt="Ad çakışmalarından sonra kullanılacak Yükle düğmesi vurgulanmış, mevcut adları gösteren dosya.dev Dosyalar görünümü." width="1440" height="520" loading="lazy" decoding="async" /></a><figcaption><strong>Yükle</strong> kullanmadan hedefteki mevcut adları inceleyin. Tam ad çakışması sürüm oluşturma olarak ele alınır. <a href="/screenshots/files-upload-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Kabul edilen her kuyruk satırının tanınabilir, geçerli adı ve izinli uzantısı vardır. Farklı kaynak adları ayrı etkin öğeler oluşturur. Bilerek aynı ad verilmesi mevcut öğenin sürüm geçmişini günceller.

Klasör yüklemeleri `.DS_Store`, `Thumbs.db`, `desktop.ini` ve `._` ile başlayan AppleDouble adlarını otomatik atlar. Engellenen son ek **File type .ext is not allowed in this workspace** hata satırı olarak kalır. İzin listesinde yoksa **is not in the allowed list** der. Yerel adı düzeltin, reddedilmiş satırı kaldırıp yeni adla kaynağı yeni yükleme olarak ekleyin. Değişmemiş girişte Yeniden dene seçmeyin.

## İlgili kılavuzlar

- [dosya.dev’e dosya ve klasör yükleyin](/uploading/files-and-folders)
- [Yeniden adlandırılmış dosyaların ret ve tamamlanma durumlarını okuyun](/uploading/progress-and-states)
