---
{
  "articleId": "hc-workspace-policy-file-requests",
  "locale": "tr",
  "revision": 1,
  "title": "Çalışma alanı ilkesi kapsamında dosya isteği denetimlerini inceleyin",
  "summary": "Dosya isteği görünürlüğünü rol izinleri ve istek başına sınırlarla denetleyin; konuk yüklemelerinin klasör, adet, boyut, tür ve geçerlilik süresi kurallarına uyduğunu doğrulayın.",
  "category": "workspaces",
  "articleSlug": "workspace-policy-file-requests",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/pages/file-requests.tsx, apps/api/src/pages/api/file-requests/create.ts, apps/api/src/pages/api/file-requests/index.ts ve packages/test-harness/tests/file-requests.int.test.ts temel alınarak 2026-10-14 tarihinde yerel ortamda incelendi. Canlı ortamda istek oluşturulmadı.",
  "related": [
    "hc-workspace-policies",
    "hc-workspace-roles"
  ],
  "keywords": [
    "çalışma alanı dosya isteği ilkesi",
    "çalışma alanı ilkesi uygulama",
    "dosya.dev yardımı",
    "ekip bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "0b5541eeb69b6b77186a7008c5e27607b0148581e9bba5805475db24c7b1b82a"
}
---
dosya.dev’de çalışma alanının tamamında dosya isteklerini kapatan bir anahtar yoktur. Bu herkese açık yükleme kanalını rol izinleri, hedef kapsamı ve her isteğe kaydedilen sınırlarla denetleyin.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-policy-file-requests-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-policy-file-requests-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-policy-file-requests-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-policy-file-requests-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-policy-file-requests-help-workflow-2026-10-14.webp" alt="Rol izinlerini, güvenli hedefi, istek başına korumaları ve izin verilen yüklemenin doğrulanıp iptal edilmesini gösteren dört adımlı dosya isteği ilkesi şeması." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>En az izni ve açık sınırları uygulayın; negatif ya da tam sayı olmayan dosya adetleri, geçici herkese açık URL denenmeden önce reddedilir. <a class="workflow-map-full" href="/screenshots/workspace-policy-file-requests-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-policy-file-requests-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-policy-file-requests-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

- İstek oluşturmak için **Dosya yükle** gerekir; çünkü istek URL’si kimlik doğrulaması yapmayan konuklara yükleme hakkı verir.
- İstekleri listelemek için **Kendi paylaşım bağlantılarını görüntüle** veya **Tüm paylaşım bağlantılarını görüntüle** gerekir; klasör kısıtlaması görünen hedefleri de filtreler.
- Vault ve tüm erişimi kilitli klasörlerin dışında geçici bir hedef kullanın.

## Adımlar

1. Özel rol düzenleyicisini açın ve hangi rollerin **Dosya yükle** iznine sahip olabileceğine, kendi kayıtlarını mı yoksa paylaşılan tüm kayıtları mı inceleyebileceğine karar verin.
2. En az yetkili rolü kaydedin ve bu role atanmış bir test üyesinin oturumunda sayfayı yeniden yükleyin.
3. **Dosya istekleri** sayfasını açın ve üyenin erişim kapsamındaki çalışır durumdaki bir klasöre yönelik geçici bir istek oluşturun.
4. Açık bir başlık ile gerekli geçerlilik süresini, en fazla dosya sayısını, dosya boyutunu, izin verilen uzantıları, parolayı ve alıcı adreslerini belirleyin.
5. Döndürülen konuk URL’sini gizli bir oturumda açın; izin verilen bir örnek dosyayı ve seçtiğiniz bir sınırı aşacak bir örneği yükleyin.
6. Hedefte yalnızca izin verilen yüklemenin göründüğünü doğrulayın, ardından herkese açık URL’yi sonlandırmak için isteği iptal edin.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-security-2026-10-12.webp"><img src="/screenshots/workspace-policy-security-2026-10-12.webp" alt="“Çalışma alanı ilkesi kapsamında dosya isteği denetimlerini inceleyin” başvurusu: dosya.dev çalışma alanında paylaşım, güvenlik ve üye işlemlerine ilişkin ilke denetimleri." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>“Çalışma alanı ilkesi kapsamında dosya isteği denetimlerini inceleyin” başvurusu: dosya.dev çalışma alanında paylaşım, güvenlik ve üye işlemlerine ilişkin ilke denetimleri. <a href="/screenshots/workspace-policy-security-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Uygulanan sınırlar

Parola en az sekiz karakter olmalıdır. Negatif sona erme süresi veya boyut değerleri ile negatif ya da tam sayı olmayan dosya adetleri reddedilir. En fazla 100 geçerli alıcı adresi işlenir; ayrılmış hizmet adresleri sessizce atlanmak yerine reddedilir.

İstek; bulunmayan, başka çalışma alanına ait, gizli, Vault içindeki veya tam erişim kilidi etkin bir hedefi kullanamaz. Klasör kapsamı oluşturucuyu kendi alt ağacıyla sınırlar. Konuk yüklemeleri dosya uzantısı, boyutu, depolama, eşzamanlılık ve kilit denetimlerine de tabidir.

## Beklenen sonuç

Yetkili üye yalnızca amaçlanan istek kayıtlarını oluşturup görüntüleyebilir; konuğun geçerli dosyası seçilen alt klasöre gelir, geçersiz örnek reddedilir ve iptal işlemi URL’yi kapatır.

## Sorun giderme

**Bu çalışma alanında yükleme izni yok.** Konuklara yükleme hakkı verilmesi gerekiyorsa role **Dosya yükle** iznini ekleyin.

**Destination folder not found** veya **folder_locked.** Vault dışında, görünür ve etkin bir klasör hedefi seçin; bu hedefte tam erişim kilidi etkin olmamalıdır.

**Üye boş bir istek listesi görüyor.** Üyede **Kendi paylaşım bağlantılarını görüntüle** ve **Tüm paylaşım bağlantılarını görüntüle** izinlerinin ikisi de yoktur ya da klasör kapsamı bu hedefleri dışarıda bırakır.

## İlgili kılavuzlar

- [Çalışma alanı ilkelerini ayarlayın](/workspaces/policies)
- [Rolleri seçin](/workspaces/roles)