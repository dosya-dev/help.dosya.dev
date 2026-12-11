---
{
  "articleId": "hc-api-key",
  "locale": "tr",
  "revision": 4,
  "title": "API anahtarı oluşturun ve yönetin",
  "summary": "Profilde anahtar oluşturun. İzinleri ve kısıtlamaları seçin. Gösterilirken kaydedin. Daha sonra yenisiyle değiştirin veya geçersiz kılın.",
  "category": "developers",
  "articleSlug": "api-key",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "2026-10-14 tarihinde kaynak incelemesi yapıldı. Kanıtlar: apps/web/src/pages/profile/api.tsx; apps/web/src/components/api-keys/create-key-dialog.tsx; apps/web/src/components/api-keys/api-keys-section.tsx; apps/web/src/lib/api-keys.ts; apps/web/src/lib/api-keys.test.ts; apps/web/src/lib/usage-units.ts; apps/api/src/pages/api/me/api-keys/index.ts; apps/api/src/pages/api/me/api-keys/index.refusal.unit.test.ts; apps/api/src/pages/api/me/api-keys/[id].ts; apps/api/src/pages/api/me/api-keys/s3-credentials.ts; apps/api/src/pages/api/me/api-keys/s3-credentials.unit.test.ts; apps/api/src/lib/api-key-limits.ts; apps/api/src/lib/api-key-limits.unit.test.ts; apps/api/src/lib/access/write-validation.ts; apps/api/src/lib/access/rest-scope.ts; apps/api/src/lib/access/conditions.ts; apps/api/src/lib/usage/plan-limits.ts; apps/api/src/middleware.ts; apps/api/src/lib/auth-guards.ts; apps/api/src/pages/api/workspaces/index.ts; apps/api/src/lib/files/download-grant-core.ts; apps/api/src/lib/upload/finalize-session.ts; apps/api/src/lib/usage/durable-object.ts; apps/api/src/lib/access/rest-scope.unit.test.ts; apps/api/src/lib/access/write-validation.unit.test.ts; apps/api/src/lib/usage/plan-limits.unit.test.ts; apps/api/src/lib/usage/durable-object.daily.unit.test.ts. Depodaki kurallar ve testler yerel olarak doğrulandı. Üretim ortamına istek gönderilmedi, canlı erişim bilgileri kullanılmadı.",
  "related": [
    "hc-sessions"
  ],
  "keywords": [
    "API anahtarı",
    "belirteç",
    "geliştirici",
    "izin kapsamı",
    "WebDAV",
    "S3",
    "geçersiz kılma",
    "entegrasyon"
  ],
  "sourceRevision": 3,
  "sourceHash": "c6cc58dd2651c04a13d5e529fa81cfddaec1be507e455e5737e233c1aebf29e0"
}
---
**Profil → API anahtarları** açın. **Yeni API anahtarı** seçip ad verin ve yapabileceklerini seçin. **Anahtar oluştur** seçmeden önce **Kısıtlamalar ve geçerlilik süresi** bölümünü inceleyin. Sonuç penceresi açıkken anahtarı kopyalayın. Tam anahtar yalnızca bir kez gösterilir.

## Başlamadan önce

- Entegrasyonun kullanacağı hesapta oturum açın. API anahtarları hesap profilinizde yönetilir. Tek çalışma alanıyla da sınırlanabilir.
- Aracınızın hangi protokol ve izinleri gerektirdiğini kontrol edin. Her araç için ayrı anahtar oluşturun. Böylece her birini tanıyıp ayrı ayrı geçersiz kılabilirsiniz.
- Anahtarı saklamak için özel erişim bilgisi deposu hazırlayın. Herkese açık kod deposuna, paylaşılan ekran görüntüsüne veya destek mesajına koymayın.
- Çalışma alanı veya klasör sınırı istiyorsanız o çalışma alanına üye olduğunuzu ve entegrasyonun hangi klasöre erişeceğini doğrulayın.

## Adımlar: anahtar oluşturma ve kaydetme

1. **API anahtarlarını bulun.** Profil resmindeki **Hesap menüsü** açın. **Profil**, ardından profil menüsünde **API anahtarları** seçin. [API anahtarları](https://app.dosya.dev/profile/api) sayfasını doğrudan da açabilirsiniz.
2. **Formu açın.** Anahtar listesinin üstündeki şeritte **Yeni API anahtarı** seçin.
3. **Amacını adlandırın.** **Ne için kullanılacak?** alanına daha sonra tanıyacağınız bir ad girin. Araç adı ve amacı olabilir. Ad anahtarı tanımlar, erişim bilgisinin kendisi değildir. En fazla **64 karakter** olabilir.
4. **İznini seçin.** **Hangi işlemleri yapabilir?** altında **Salt okunur**, **Yalnızca yükleme**, **Yedekleme** veya **Tam erişim** seçin. **Salt okunur** listeleme ve indirmeyi destekler. **Yalnızca yükleme** yükleme işlemi ve klasör oluşturma izni verir. Mevcut dosyaları listeleyemez, indiremez veya silemez. Canlı bir dosyanın yerine geçecek yüklemeyi de reddeder. **Yedekleme** okur, yükler ve mevcut dosyalara yeni sürüm ekler. Silemez, yeniden adlandıramaz, taşıyamaz veya paylaşamaz. **Tam erişim** en geniş izindir. Form başlangıçta **Tam erişim** seçer. Bu yüzden bilinçli seçim yapın.
5. **Kısıtlamaları inceleyin.** **Kısıtlamalar ve geçerlilik süresi** açın. Aşağıdaki seçeneklerle protokol, çalışma alanı, adres, zaman ve kullanımı amaçlanan sınırda tutun. Yeni kısıtlamasız form **Hesabın tamamı**, **Tüm protokoller** ve **Süresiz** ile başlar.
6. **Özeti okuyun.** Formun altındaki açıklamayı aracın amacıyla karşılaştırın. Erişimin, iznin ve geçerlilik süresinin istediğiniz gibi olduğunu doğrulayın.
7. **Erişim bilgisini oluşturun.** **Anahtar oluştur** seçin. Başarılıysa anahtar adı ve **hazır** başlıklı pencerede tam anahtar gösterilir.
8. **Kapatmadan kaydedin.** Anahtarın yanındaki **Kopyala** ile kopyalayıp özel olarak saklayın. Ardından aracınızın erişim bilgisi ayarlarına girin. Ancak kaydettikten sonra **Tamam** seçin. Pencereyi kapatınca tam anahtarı görme fırsatı sona erer.

<figure class="help-screenshot">
  <a href="/screenshots/api-key-permission-2026-12-11.webp">
    <img src="/screenshots/api-key-permission-2026-12-11.webp" alt="Örnek adlı Yeni API anahtarı formu. 1 numara seçili Salt okunur iznini gösterir." width="580" height="737" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Araç yalnız dosya listeleyecek ve indirecekse Salt okunur seçin. Kısıtlama eklemeden önce özeti inceleyin. <a href="/screenshots/api-key-permission-2026-12-11.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption>
</figure>

## Aracınıza uygun kısıtlamalar seçin

Genişletilmiş form, seçenekleri sorulara göre gruplar:

- **Nelere erişebilsin?** **Protokoller** altında **Tüm protokoller** veya **Yalnızca seçtiklerim** seçin. İkincisini seçerseniz **REST API**, **WebDAV**, **SFTP** veya **S3 ağ geçidi** seçeneklerinden en az birini işaretleyin. Hiçbiri seçili değilse form kısıtlama eklemez. Anahtar tüm protokollerde kullanılabilir kalır. Oluşturmadan önce gerçekten gereken protokolü seçin. **Çalışma alanı** seçerek **Hesabın tamamı** yerine tek çalışma alanını belirleyin. Sonra **Klasör seç…** ile erişimi klasör ve alt öğeleriyle sınırlayabilirsiniz. Seçicide **Klasör seç** ile onaylayın.
- **Nereden kullanılabilsin?** **İzin verilen IP aralıkları** altında virgülle ayrılmış adresler veya CIDR aralıkları ekleyin. Ya da **Yalnızca haftalık zaman aralığında** açıp saat dilimi, günler, **Başlangıç** ve **Bitiş** saatlerini seçin.
- **Ne kadar kullanabilsin?** İsterseniz **Dakikadaki istek sayısı**, **Günlük indirme (GB)**, **En büyük dosya boyutu (MB)** veya **Eşzamanlı aktarımlar** girin. Boş alanlar anahtara özel kullanım sınırı eklemez. Planınızı veya geçerli hizmet sınırlarını geçersiz kılmaz.
- **Ne zaman çalışmayı bıraksın?** **Süresiz**, **30 gün sonra sona erer** veya **90 gün sonra sona erer** seçin.

Kaydetmeden önce iki protokol kısıtını dikkate alın: klasörle sınırlı anahtar yalnız WebDAV veya S3 ağ geçidiyle kullanılabilir. İzin verilen IP listesi eklemek o anahtarda SFTP kullanımını durdurur. Seçenekleri birleştirirken form açıklamalarını inceleyin.

<figure class="help-screenshot">
  <a href="/screenshots/api-key-restrictions-2026-10-10.webp">
    <img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="Yalnızca seçtiklerim seçili API anahtarı kısıtlamaları. 1 seçili REST API protokolünü, 2 ise 30 gün sonra sona erer seçeneğini gösterir." width="582" height="867" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Bu örnek yalnız REST API izni verir. <strong>2.</strong> 30 gün sonra sona erer. Anahtar oluştur seçmeden önce seçimleri inceleyin. <a href="/screenshots/api-key-restrictions-2026-10-10.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption>
</figure>

## Beklenen sonuç

Yeni anahtar **API anahtarları** listesinde görünür. Satırda **İzin**, **Protokoller**, **Erişim**, **Son kullanım** ve varsa geçerlilik bilgisi bulunur. Liste tam erişim bilgisi yerine kısmi kimlik gösterir.

Aracı seçilen protokolü kullanacak şekilde ayarlayıp hedeflenen işlemi deneyin. Anahtar başarıyla oluşturulsa bile izni, erişim sınırı veya koşulları uygun değilse işlem reddedilebilir.

<figure class="help-screenshot">
  <a href="/screenshots/api-key-listed-2026-10-10.webp">
    <img src="/screenshots/api-key-listed-2026-10-10.webp" alt="Anahtar oluşturulduktan sonraki liste. 1 numara kısmi kimlik, Salt okunur izni, REST API protokolü ve geçerlilik tarihi bulunan örnek satırı gösterir." width="1160" height="750" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Kaydedilen anahtar listede izin, protokol ve geçerlilik süresiyle görünür. Tam gizli anahtar burada gösterilmez. <a href="/screenshots/api-key-listed-2026-10-10.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption>
</figure>

## Anahtarı inceleme, değiştirme veya geçersiz kılma

Anahtarı bulmak için **Ad veya ön ek ara** ve izin filtresini kullanın. Satır sonundaki genişletme denetimini açınca **Ayarlar**, **Kısıtlamalar** ve **İşlemler** görünür.

Anahtarlar oluşturulduktan sonra düzenlenemez. **Ayarları çoğalt**, mevcut ayarların bazıları doldurulmuş yeni bir anahtar formu açar. Yeni anahtarı dikkatle inceleyin. Geçerlilik **Süresiz** olarak başlar. Kullanım sınırları boş başlar. Oluşturmadan önce gereken süreyi ve sınırları yeniden girin. Yenisini oluşturup kaydedin, aracı güncelleyin. Uygun olduğunda eski erişim bilgisini geçersiz kılın.

Anahtarı geçersiz kılmak için satırı genişletip **Geçersiz kıl** seçin. Onay penceresini kontrol edip yeniden **Geçersiz kıl** seçin. Geri alınamaz. O anahtarı kullanan araçların erişimi reddedilir. Birden fazla satırı işaretlemek seçili anahtarlar için **Geçersiz kıl** işlemini de sunar.

## S3 erişim bilgileri

API belirteci ve S3 erişim bilgisi çifti farklı ayarlardır. Anahtar **S3 ağ geçidi** izni veriyorsa satırı genişletin. **S3 kimlik bilgileri** yanındaki **Etkinleştir** seçeneğini seçin. Açılan pencere S3 uyumlu istemci için **Erişim anahtarı kimliği**, **Gizli erişim anahtarı**, **Uç nokta** ve **Bölge** sunar.

**Tamam** seçmeden önce gizli anahtarı kaydedin. **Etkin · göster** diğer S3 bilgilerini sonra yeniden açabilir. Gizli anahtarı geri getiremez. Süresi dolan anahtarla S3 erişimi etkinleştirilemez. S3 izni olmayan anahtarda **İzin verilmiyor** görünür.


## Hesap sınırları ve tam hata mesajları

Ücretsiz plan hesap genelinde **kişi başına 3 API anahtarı** sunar. Diğer planlarda da üst sınır **toplam 20** anahtardır. Süresi dolanlar geçersiz kılınana kadar sayılır. Çalışma alanı kısıtlaması erişimi değiştirir, sayımı değiştirmez. Ücretsiz planda anahtar oluşturabilirsiniz. Çalışma alanı belirtmek için oraya üye olmanız gerekir.

| Oluşturma yanıtı | Çözüm |
| --- | --- |
| `Name is required` | **Ne için kullanılacak?** alanına boş olmayan bir ad girin. |
| `Name must be 64 characters or less` | Adı kısaltın. Adı değiştirmek belirtecin güvenliğini değiştirmez. |
| `Maximum of 20 API keys reached` | Yeni anahtar oluşturmadan kullanılmayan erişim bilgisini geçersiz kılın. |
| `The free plan allows 3 API keys. Delete one or upgrade for more.` | Süresi dolanlar dahil tüm anahtar listesini inceleyin. |
| `Not a member of that workspace` | Üyesi olduğunuz çalışma alanını seçin. Anahtar oluşturmak üyelik eklemez. |
| `Folder not found in that workspace` | Seçilen çalışma alanında klasör seçiciyi yeniden açıp mevcut klasör seçin. |
| `Invalid IP/CIDR entry: "…"` | Erişim sınırını kaldırmak yerine belirtilen adresi veya alt ağı düzeltin. |

20 anahtar sınırı ücretsiz plan sınırından önce kontrol edilir. Oluşturulan anahtar kullanımda yine reddedilebilir. Protokol, adres/zaman koşulları, klasör sınırı, işlem kapsamı ve çalışma alanı bağı, istek kullanımı sayılmadan kontrol edilir. **Tam erişim** olsa da rol ek bir sınır olarak kalır.

## Entegrasyonu etkileyen birimler ve geçerlilik süresi

**Günlük indirme (GB)** ve **En büyük dosya boyutu (MB)**, 1024 tabanlı birimler kullanır. 1 GB **1.073.741.824 bayt**, 1 MB **1.048.576 bayt** eder. İstekler ve eşzamanlı aktarımlar adet olarak sayılır. Kaydedilen kullanım sınırları pozitif tam sayı olmalıdır. Sıfır, sınırsız kullanım istemenin yolu değildir. Anahtara özel sınır istemiyorsanız isteğe bağlı alanı boş bırakın. Geçerli plan ve çalışma alanı kısıtları yine uygulanır.

**30 gün sonra sona erer** ve **90 gün sonra sona erer** ilk kullanımdan değil oluşturma anından ölçülür. **Süresiz**, planlanmış sona erme tarihi koymaz. Anahtar başarıyla oluşturulunca kullanılabilir. İşi etkinleştirmeden kaydedip ayarlayın. Gösterilen süreyi son kullanım anı kabul edin. Kimlik doğrulama önbelleğinin erişimi uzatmasına güvenmeyin.

REST için istek sayısını, eşzamanlı aktarımı ve indirme baytlarını belirlenen anahtar sınırı ile geçerli plan sınırından daha kısıtlayıcı olanı belirler. WebDAV, S3 ve SFTP istek sayısı ve eşzamanlı aktarımda plan sınırı uygulamaz. Belirlenen erişim bilgisi sınırları yine uygulanır. İndirme baytı sınırları her protokolde geçerlidir. İmzalı indirme URL adresi verilirken dosya boyutu sayılır. Adres hiç açılmasa da sayılır. Günlük indirme sayaçları **UTC gece yarısında** sıfırlanır. Haftalık etkin saat aralığı ise seçtiğiniz saat dilimini kullanır.

## Belirteci kullanma ve doğrulama

REST istemcisinde `Authorization: Bearer` ardından tam `dos_` belirtecini gönderin. **Salt okunur** erişim bilgisi bu zararsız isteği yapabilir. **Yalnızca yükleme** çalışma alanlarını listeleyemez:

```bash
# DOSYA_API_KEY must already be supplied privately by your secret store.
curl --fail-with-body --silent --show-error \
  'https://api.dosya.dev/api/workspaces' \
  -H "Authorization: Bearer $DOSYA_API_KEY"
```

HTTP 200 ve `workspaces` dizisini hedef hesapla karşılaştırın. Çalışma alanı bağı bu diziyi seçilen alanla sınırlar. Yükleme anahtarını bunun yerine küçük yükleme ve dönen dosya kimliğiyle doğrulayın. Yükleme oturumu durumuna izin verilir, normal dosya listelemeye verilmez.

`Invalid or expired API key` içeren **401**, belirtecin geçersiz, süresi dolmuş veya geçersiz kılınmış olduğunu belirtir. `api surface` belirten **403**, REST API izni olmadığını gösterir. Kapsamı, istek yöntemini ve yolu belirten mesaj, farklı işlem izni gerektiğini gösterir. Çalışma alanı erişimini genişletmek sorunu çözmez. **429**, `Retry-After` değerini saniye olarak verir. Kimlik doğrulamada geçici **503**, beş saniye sonra yeniden denemenizi ister. Anahtarın kaybolduğunu göstermez.

API anahtarlarını yönetmek için hesabınızda açık oturum gerekir. Taşıyıcı belirteç, profil uç noktalarıyla diğer anahtarları oluşturamaz, listeleyemez veya geçersiz kılamaz. Sunulan anahtarda **Tam erişim** olsa da diğer erişim bilgileri korunur.

## Sınırlamalar ve sorun giderme

Tam API anahtarı ve S3 gizli anahtarı sonradan yeniden gösterilemez. Biri kaybolursa yenisini oluşturup gerektiğinde eskisini geçersiz kılın. Listedeki kısmi kimliği kopyalamak araca kimlik doğrulama sağlamaz.

**Anahtar oluştur** çalışmazsa adı ve hata mesajını kontrol edin. Hesap anahtar sınırına ulaştıysanız yeni oluşturmadan önce gereksiz anahtarı kaldırın veya planı inceleyin. Süresi dolanlar listede kalır. Toplamı kontrol ederken onları da inceleyin.

Araç reddedilirse **İzin**, **Protokoller**, **Erişim**, geçerlilik süresi, izin verilen IP listesi ve etkin saatleri kontrol edin. Klasörle sınırlı anahtar REST API veya SFTP ile çalışmaz. SFTP istemcisi IP kısıtlı anahtarla çalışmaz. Gerçek ihtiyacı kontrol etmeden erişimi genişleterek çözmeye çalışmayın.

Süren erişim bilgisi sorunu için [özel destek](https://app.dosya.dev/support) kullanın. Anahtarın adını, seçilen protokolü ve hata mesajını paylaşın. Tam anahtarı, yetkilendirme üstbilgilerini, S3 gizli anahtarını ve oluşturulan erişim bilgisi komutlarını göndermeyin.

## Sık sorulan sorular

### Tamam seçtikten sonra tam anahtarı yeniden görebilir miyim?

Hayır. Tam belirteç yalnız oluşturulurken gösterilir. Kaydetmediyseniz yenisini oluşturun. Entegrasyonu güncelleyip kullanılmayan eski anahtarı geçersiz kılın.

### Ayarları çoğalt tüm kısıtlamaları korur mu?

Hayır. Yeni formu inceleyin. Kullanım sınırları boş, geçerlilik süresi **Süresiz** olarak başlar. Yenisini oluşturmadan bu seçenekleri açıkça ayarlayın.

### Oturumları geçersiz kılmak API anahtarlarını da etkiler mi?

API anahtarları ayrı yönetilir. Entegrasyonun kimlik doğrulamasını durdurmak için bu sayfada anahtarı geçersiz kılın. Oturum açmış tarayıcı ve uygulamaları incelemek için **Profil → Oturumlar** kullanın.

## İlgili rehberler

- [Etkin oturumları inceleme](/account/sessions)
- [Mevcut API anahtarı eğitimini izleme](https://dosya.dev/tutorials/create-an-api-key/)
- [Mevcut WebDAV eğitimini izleme](https://dosya.dev/tutorials/mount-your-storage-with-webdav/)
