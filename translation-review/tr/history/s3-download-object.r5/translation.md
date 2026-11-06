---
{
  "articleId": "hc-s3-download-object",
  "locale": "tr",
  "revision": 1,
  "title": "S3 istemcisiyle nesne indirme",
  "summary": "AWS CLI ile S3 ağ geçidinden dosya.dev nesnesi indirin. Belgelenmiş uç noktayı, bölgeyi, çalışma alanı kovasını ve okuma izinlerini kullanın.",
  "category": "integrations",
  "articleSlug": "s3-download-object",
  "status": "draft",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/integrations/s3.tsx, apps/web/src/lib/integrations.ts, apps/api/src/pages/s3/[...path].ts, apps/api/src/lib/s3/auth.ts, apps/api/src/lib/s3/operations/get-object.ts, apps/api/src/lib/s3/operations/head-object.ts ve S3 yol/kök klasör testleri yerel kaynak kodundan incelendi. Üretim nesnesi indirilmedi.",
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
  "sourceRevision": 5,
  "sourceHash": "68b1befb656110c17abd5f5ef2bfd9ba016fbdd8f5d142809e29def29c80638f"
}
---
dosya.dev her çalışma alanını S3 uyumlu kova olarak sunar. Uç nokta `https://api.dosya.dev/s3`, imzalama bölgesi `us-east-1`, kova adı **Entegrasyonlar → S3** bölümündeki çalışma alanı kimliğidir.

<figure class="help-screenshot"><a href="/screenshots/s3-download-object-help-workflow-2026-10-14.webp"><img src="/screenshots/s3-download-object-help-workflow-2026-10-14.webp" alt="dosya.dev S3 uç noktası, us-east-1 bölgesi, çalışma alanı kimlikli kova, nesne anahtarı ve yerel hedefle AWS CLI indirme akışı." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Çalışma alanı kovasını ve göreli nesne anahtarını belirleyin. Boyutunu inceleyip baytları bilinçli seçtiğiniz yerel yola kopyalayın. <a href="/screenshots/s3-download-object-help-workflow-2026-10-14.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Erişim bilgilerini ve izinleri hazırlayın

Çalışma alanı rolünüz **S3 ağ geçidi**, dosya erişimi ve indirmeye izin vermeli. S3 kapalıysa kurulum sayfası **Rolünüz S3 ağ geçidini kullanmanıza izin vermiyor.** gösterir. Rolü sahip veya yönetici değiştirmelidir.

**Profil → API anahtarları** bölümünde **Salt okunur** anahtar oluşturun. Yalnızca indirme içinse protokollerini **S3 ağ geçidi** ile sınırlayın. API anahtarına S3 erişim bilgilerini ekleyin. dosya.dev gizli erişim anahtarını bir kez gösterir. Oluştururken güvenli erişim deposuna kopyalayın.

Anahtarı çalışma alanına bağlamak erişimi beklenen kovayla sınırlayabilir. Kök klasör de desteklenir. Klasör S3 görünümünde `/` olur. Nesne anahtarları ona görelidir; üstüne veya yanına erişilemez.

Gösterilen S3 erişim anahtarı ve sırla AWS CLI’yi ayarlayın:

```sh
aws configure set aws_access_key_id DOSYA_your_access_key
aws configure set aws_secret_access_key your_secret_key
```

Komutları ortak kayıtlarda saklamayın. Makinede başka erişim bilgileri varsa ayrı AWS profili kullanın.

## Adımlar

1. Çalışma alanı kimliğini **Entegrasyonlar → S3** bölümünden kopyalayın. Dar bir öneki listeleyip tam nesne anahtarını belirleyin:

   ```sh
   aws --endpoint-url https://api.dosya.dev/s3 --region us-east-1 \
     s3api list-objects-v2 --bucket WORKSPACE_ID --prefix 'path/to/'
   ```

2. İçeriği indirmeden S3 nesnesinin `ContentLength` bilgisini inceleyin:

   ```sh
   aws --endpoint-url https://api.dosya.dev/s3 --region us-east-1 \
     s3api head-object --bucket WORKSPACE_ID --key 'path/to/object.bin'
   ```

3. Yeni yerel dosya adı seçin veya mevcut yolu yedekleyin. `aws s3 cp`, komuttaki yerel hedefin üzerine yazabilir.
4. Nesneyi indirin:

   ```sh
   aws --endpoint-url https://api.dosya.dev/s3 --region us-east-1 \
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
- `SignatureDoesNotMatch` için erişim anahtarı çiftini, uç noktayı ve `us-east-1` imzalama bölgesini kontrol edin. Sır bir kez gösterildiği için tek başına yeniden oluşturulamaz. Kaybolursa yeni S3 çifti ekleyin.
- Karşılanamayan bayt aralığı, HTTP `416` ve `Content-Range: bytes */SIZE` döndürür. Güncel nesne boyutunu kontrol edip eski aralığı kullanmadan yeniden deneyin.

İndirme dosya.dev için salt okunurdur. Bulut nesnesini kaldırmaz, taşımaz veya değiştirmez. Mevcut yerel hedefin üzerine yazılması yerel etkidir. Başka yerel kopya yoksa dosya.dev’den kurtarılamaz.

## Beklenen sonuç

AWS CLI başarıyla çıkar. Yerel boyut S3 `ContentLength` değerine eşittir. Varsa bağımsız bilinen sağlama toplamı eşleşir. Kaynak nesne, bulutta veri değişikliği olmadan aynı dosya.dev çalışma alanı yolunda kalır.

## İlgili kılavuzlar

- [S3 istemcisi bağlama](/integrations/s3-connect)
- [S3 izinlerini kısıtlama](/developers/s3-permissions)
