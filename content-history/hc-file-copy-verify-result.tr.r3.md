---
{
  "articleId": "hc-file-copy-verify-result",
  "locale": "tr",
  "revision": 3,
  "title": "Dosya kopyasını bağımsız olarak doğrulayın",
  "summary": "Kopyalanan dosyayı hedef, önizleme, boyut, kimlik ve Live Photo çiftiyle doğrulayın. Asıl kaynağın kaldığını ve kullanılan depolama alanının arttığını kontrol edin.",
  "category": "files",
  "articleSlug": "file-copy-verify-result",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/copy.ts ve apps/api/src/lib/repo/file-copy.ts ile incelendi. Üretimde depolama değiştirilmedi.",
  "related": [
    "hc-move-rename",
    "hc-copy-file"
  ],
  "keywords": [
    "dosya kopyası sonucunu doğrulama",
    "Dosya taşıma ve kopyalama önlemleri",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "2e733aa1d692192305e01514568791c4d4a06a5d8776df56da2b16fcc76a87ad"
}
---
Kopya, içerik bakımından kaynakla eşleşmeli ve ayrı bir dosya kaydı olmalıdır. İkisinden birini silmeden, adlandırmadan, paylaşmadan veya düzenlemeden bu iki durumu doğrulayın.

<figure class="help-screenshot"><a href="/screenshots/file-copy-verify-result-help-workflow-2026-10-14.webp"><img src="/screenshots/file-copy-verify-result-help-workflow-2026-10-14.webp" alt="Kopya hedefini açma, ad/boyut/önizleme/dosya kimliği karşılaştırma ve aynı içerikle ayrı kimliği doğrulamanın dört adımlı haritası." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Harita, dosya kopyaladıktan sonra gereken içerik ve kimlik kontrollerini gösterir. <a href="/screenshots/file-copy-verify-result-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Kopyalamak ne oluşturur?** Sunucu yeni depolama nesnesi ve dosya kimliği yazar; kaynak dosyanın bayt boyutu kadar alan ayırır, yeni oluşturulma/güncellenme zamanları atar. Kaynağa ait ilgili zaman bilgilerini, içerik özetini ve özet durumunu korur. Mevcut kişi ve istemci yükleyen/kaynak olarak kaydedilir. Yorumlar, paylaşım bağlantıları ve kaynak kimliği yeni öğeye aktarılmaz.

## Adımlar

1. Web’de **Kopyala** sonrası mevcut klasörde `Copy of {filename}` adlı dosyayı bulun. Diğer API istemcileri asıl veya belirtilen adla başka klasöre kopyalayabilir.
2. Kaynağı ve kopyayı ayrı açın. Önizleme içeriği, tür ve görünen tam bayt boyutunu karşılaştırın. Sağlama toplamı önemliyse korunan içerik özetini kullanın veya ikisini indirip içerik özetlerini hesaplayın.
3. URL veya API yanıtında kimlikleri karşılaştırın. Farklı olmalıdır. Aynı kimliği iki kez görmek kopya yerine kaynağa döndüğünüzü söyler.
4. Aslın klasöründe kaldığını ve çalışma alanı depolamasının kopyanın tam boyutu kadar arttığını doğrulayın.
5. Live Photo’da fotoğrafı ve eş videosunu doğrulayın. **Kopyalandı — Fotoğraf kopyalandı ancak videosu kopyalanamadı.**, çiftin yalnızca kısmen kopyalandığını söyler.

**Yeni öğe yoksa.** Tekrar denemeden yenileyin. Web, ad çakışması, kilitli kaynak, `upload_files` eksikliği, gizli hedef, klasör kısıtı, kota eksikliği, bulunamayan kaynak nesnesi veya depolama kopyalama hatasında **Kopyalanamadı. — Dosya kopyalanamadı.** bildirir. Gecikmiş yanıt gereksiz ikinci kopyaya yol açmasın diye oluşmuş sonucu kontrol edin.

**Doğrulamadan sonraki bağımsızlık.** Kopyayı adlandırmak, taşımak veya çöp kutusuna atmak kaynakta aynı değişiklikleri yapmaz. Kaynak paylaşımı yeni dosyaya otomatik erişim vermez. Kopyanın yeni kaynağı ve yükleyeni oluşturulma olayını anlatır; asıl baytların değişmez kökeni değildir.

## Beklenen sonuç

Kaynak ve kopyanın önizlemeleri aynı içeriği gösterir; boyutları eşit, kimlikleri farklıdır. Kaynak korunur; kopya bağımsız yönetilir. Kota ek nesneyi yansıtır.

## İlgili kılavuzlar

- [Taşıma ve kopyalama farkını inceleyin](/files/move-and-rename)
- [Tam dosya kopyalama akışını izleyin](/files/copy-file)
