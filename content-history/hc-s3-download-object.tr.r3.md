---
{
  "articleId": "hc-s3-download-object",
  "locale": "tr",
  "revision": 3,
  "title": "S3 istemcisiyle nesne indirin",
  "summary": "AWS CLI ile S3 ağ geçidinden dosya.dev nesnesi indirin. Belgelenmiş uç noktayı, bölgeyi, çalışma alanı kovasını ve okuma izinlerini kullanın.",
  "category": "integrations",
  "articleSlug": "s3-download-object",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/integrations/s3.tsx, apps/web/src/lib/integrations.ts, apps/api/src/pages/s3/[...path].ts, apps/api/src/lib/s3/auth.ts, apps/api/src/lib/s3/operations/get-object.ts, apps/api/src/lib/s3/operations/head-object.ts ve S3 yol/kök klasör testleri yerel kaynak kodundan incelendi. Üretim nesnesi indirilmedi. Dar kapsamlı kaynak düzeltmesi 2026-10-22 tarihinde AWS CLI ayar başvurusu (https://docs.aws.amazon.com/cli/latest/reference/configure/), AWS S3 ayar başvurusu (https://docs.aws.amazon.com/cli/latest/topic/s3-config.html) ve apps/help/src/content/articles/s3-aws-cli-connect.md içindeki ayrı profil rehberiyle doğrulandı: sır içeren komut argümanları ve varsayılan profile yazma adımları yerine etkileşimli adlandırılmış profil kurulumu, profile özel yol tabanlı adresleme ve her uzak komutta açık profil seçimi eklendi. Makalenin tümüne ait inceleme tarihi ve görsellerin ilk doğrulama kapsamı korundu. Erişim bilgileri girilmedi, uzak istek gönderilmedi.",
  "related": [
    "hc-s3-connect",
    "hc-s3-permissions"
  ],
  "keywords": [
    "S3 nesnesi indirme",
    "AWS CLI bulut depolama indirmesi",
    "dosya.dev S3 uç noktası",
    "S3 salt okunur erişim bilgileri"
  ],
  "sourceRevision": 6,
  "sourceHash": "321e5d15247163ff15fb636625c038fa5e4b1a1b788a83f6a724261da0f34c0a"
}
---
dosya.dev her çalışma alanını S3 uyumlu kova olarak sunar. Uç nokta `https://api.dosya.dev/s3`, imzalama bölgesi `us-east-1`, kova adı **Entegrasyonlar → S3** bölümündeki çalışma alanı kimliğidir.

<figure class="help-screenshot"><a href="/screenshots/s3-download-object-help-workflow-2026-10-14.webp"><img src="/screenshots/s3-download-object-help-workflow-2026-10-14.webp" alt="dosya.dev S3 uç noktası, us-east-1 bölgesi, çalışma alanı kimlikli kova, nesne anahtarı ve yerel hedefle AWS CLI indirme akışı." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Çalışma alanı kovasını ve göreli nesne anahtarını belirleyin. Boyutunu inceleyip baytları bilinçli seçtiğiniz yerel yola kopyalayın. <a href="/screenshots/s3-download-object-help-workflow-2026-10-14.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Erişim bilgilerini ve izinleri hazırlayın

Çalışma alanı rolünüz **S3 ağ geçidi**, dosya erişimi ve indirmeye izin vermeli. S3 kapalıysa kurulum sayfası **Rolünüz S3 ağ geçidini kullanmanıza izin vermiyor.** gösterir. Rolü sahip veya yönetici değiştirmelidir.

**Profil → API anahtarları** bölümünde **Salt okunur** anahtar oluşturun. Yalnızca indirme içinse protokollerini **S3 ağ geçidi** ile sınırlayın. API anahtarına S3 erişim bilgilerini ekleyin. dosya.dev gizli erişim anahtarını bir kez gösterir. Oluştururken güvenli erişim deposuna kopyalayın.

Anahtarı çalışma alanına bağlamak erişimi beklenen kovayla sınırlayabilir. Kök klasör de desteklenir. Klasör S3 görünümünde `/` olur. Nesne anahtarları ona görelidir; üstündeki veya aynı düzeydeki diğer klasörlere erişilemez.

Bu indirme için yeni, ayrı bir AWS CLI profili seçin. Önce `aws configure list-profiles` komutunu çalıştırın. `dosya-download-test` zaten varsa aşağıdaki tüm komutlarda başka bir kullanılmayan adı tutarlı biçimde kullanın.

Gösterilen S3 erişim kimliğini ve gizli anahtarını etkileşimli olarak girin:

```sh
aws configure --profile dosya-download-test
```

İstemlerde S3 erişim kimliğini, gizli anahtarını, `us-east-1` ve `json` değerlerini girin. Gizli anahtarı komut argümanına yazmayın, kaydedilen terminal oturumu kullanmayın: bu istem gizli anahtarların kabuk komut geçmişine girmesini önler ancak yazılan erişim bilgilerinin maskelendiğini garanti etmez. AWS CLI varsayılan olarak erişim bilgilerini `~/.aws/credentials`, ayarları `~/.aws/config` içinde saklar. Bunlar şifreli parola kasası değil, yerel dosyalardır. Gizli tutun, ortak kayıtlara veya kod depolarına eklemeyin.

Yalnızca bu profil için yol tabanlı adreslemeyi ayarlayın:

```sh
aws configure set s3.addressing_style path --profile dosya-download-test
```

Bu rehberde varsayılan profili kullanmamak veya değiştirmemek için her uzak komutta `--profile dosya-download-test` seçeneğini koruyun.

## Adımlar

1. Çalışma alanı kimliğini **Entegrasyonlar → S3** bölümünden kopyalayın. Dar bir öneki listeleyip tam nesne anahtarını belirleyin:

   ```sh
   aws --profile dosya-download-test --endpoint-url https://api.dosya.dev/s3 --region us-east-1 \
     s3api list-objects-v2 --bucket WORKSPACE_ID --prefix 'path/to/'
   ```

2. İçeriği indirmeden S3 nesnesinin `ContentLength` bilgisini inceleyin:

   ```sh
   aws --profile dosya-download-test --endpoint-url https://api.dosya.dev/s3 --region us-east-1 \
     s3api head-object --bucket WORKSPACE_ID --key 'path/to/object.bin'
   ```

3. Yeni yerel dosya adı seçin veya mevcut yolu yedekleyin. `aws s3 cp`, komuttaki yerel hedefin üzerine yazabilir.
4. Nesneyi indirin:

   ```sh
   aws --profile dosya-download-test --endpoint-url https://api.dosya.dev/s3 --region us-east-1 \
     s3 cp 's3://WORKSPACE_ID/path/to/object.bin' './object.bin'
   ```

5. Yerel bayt sayısını `head-object` yanıtındaki `ContentLength` ile karşılaştırın. Asıl kaynağın bağımsız güvenilir sağlama toplamı varsa aynı algoritmayla yerelde hesaplayıp karşılaştırın. Her S3 ETag değerini taşınabilir içerik özeti saymayın.

<figure class="help-screenshot"><a href="/screenshots/developer-s3-overview-2026-10-13.webp"><img src="/screenshots/developer-s3-overview-2026-10-13.webp" alt="Erişim bilgisi oluşturma, ağ geçidi adresi, us-east-1 bölgesi ve etkin çalışma alanı kova kimliğiyle dosya.dev S3 entegrasyon sayfası." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>S3 entegrasyonu AWS CLI’nin üç bağlantı sabitini verir: uç nokta, imzalama bölgesi ve çalışma alanı kimlikli kova. <a href="/screenshots/developer-s3-overview-2026-10-13.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Sorun giderme

- `AccessDenied: API key scope 'upload' cannot download files`, anahtarın yalnızca yüklemeye açık olduğunu belirtir. Salt okunur veya tam erişimli anahtar oluşturun.
- `AccessDenied: Access denied`, rolde genel dosya erişimi olmadığını belirtir. `AccessDenied: Download not allowed` ayrı indirme iznini belirtir.
- `NoSuchBucket` genelde çalışma alanı kimliğinin yanlış, anahtarın başka alana bağlı veya kullanıcının artık üye olmadığı anlamındadır.
- `NoSuchKey`, göreli yolun görünür mevcut dosyaya çözülmediğini belirtir. Gizli içerik de yok sayılır. Kök klasörlü anahtar, kökün üzerindeki tüm yol bölümlerini atlamalıdır.
- `AccessDenied: Object is locked`, dosya veya üst klasörlerinden birinin tam kilitli olduğunu belirtir. Web uygulamasında kişisel kilit açma, S3 isteğine indirme izni vermez.
- `SignatureDoesNotMatch` için erişim anahtarı çiftini, uç noktayı ve `us-east-1` imzalama bölgesini kontrol edin. Gizli anahtar bir kez gösterildiği için tek başına yeniden oluşturulamaz. Kaybolursa yeni S3 çifti ekleyin.
- Karşılanamayan bayt aralığı, HTTP `416` ve `Content-Range: bytes */SIZE` döndürür. Güncel nesne boyutunu kontrol edip eski aralığı kullanmadan yeniden deneyin.

İndirme dosya.dev için salt okunurdur. Bulut nesnesini kaldırmaz, taşımaz veya değiştirmez. Mevcut yerel hedefin üzerine yazılması yerel etkidir. Başka yerel kopya yoksa dosya.dev’den kurtarılamaz.

## Beklenen sonuç

AWS CLI başarıyla çıkar. Yerel boyut S3 `ContentLength` değerine eşittir. Varsa bağımsız bilinen sağlama toplamı eşleşir. Kaynak nesne, bulutta veri değişikliği olmadan aynı dosya.dev çalışma alanı yolunda kalır.

## İlgili kılavuzlar

- [S3 istemcisi bağlama](/integrations/s3-connect)
- [S3 izinlerini kısıtlama](/developers/s3-permissions)