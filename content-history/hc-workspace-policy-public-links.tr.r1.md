---
{
  "articleId": "hc-workspace-policy-public-links",
  "locale": "tr",
  "revision": 1,
  "title": "Çalışma alanındaki herkese açık paylaşım bağlantılarını kısıtlayın",
  "summary": "Yeni herkese açık paylaşım bağlantılarını kapatın veya parola zorunlu kılın; varsayılan ve en uzun geçerlilik süresini belirleyip eski URL’leri ve sessiz kısaltmayı doğrulayın.",
  "category": "workspaces",
  "articleSlug": "workspace-policy-public-links",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/pages/settings.tsx, apps/api/src/lib/share/create.ts, apps/api/src/lib/share/update.ts, apps/api/src/pages/api/workspaces/[id]/settings.ts ve apps/api/src/lib/share/create.unit.test.ts temel alınarak 2026-10-14 tarihinde yerel ortamda incelendi. Canlı ortamda paylaşım değiştirilmedi.",
  "related": [
    "hc-workspace-policies",
    "hc-workspace-roles"
  ],
  "keywords": [
    "çalışma alanı herkese açık bağlantı ilkesi",
    "çalışma alanı ilkesi uygulama",
    "dosya.dev yardımı",
    "ekip bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "932e6572effce99fe110f6d1df9eee3c5b6c1845a171001b1c860d030f51bee5"
}
---
Çalışma alanı güvenlik ayarları yeni ve düzenlenen paylaşım bağlantılarını yönetir. Bağlantı oluşturmayı kapatmak mevcut URL’leri iptal etmez; etkin bağlantıları ayrıca inceleyip sonlandırmanız gerekir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-policy-public-links-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-policy-public-links-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-policy-public-links-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-policy-public-links-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-policy-public-links-help-workflow-2026-10-14.webp" alt="Bir güvenlik kuralını, “Ayarlar güncellendi” makbuzunu, parola zorunluluğundaki yanıtı ve eski bağlantıların ayrıca incelenmesini gösteren dört adımlı şema." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ayarların yayılması tamamlandıktan sonra geçici bir bağlantıyı deneyin ve mevcut URL’leri ayrıca ele alın; parola zorunluluğunda belgelenen çalışma alanı hatası döner. <a class="workflow-map-full" href="/screenshots/workspace-policy-public-links-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-policy-public-links-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-policy-public-links-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

- Yöneticinin **Ayarlara erişim** ve **Ayarları yönet** izinleri gerekir.
- Test kullanıcısında ayrıca **Paylaşım bağlantısı oluştur** izni ve seçilen dosya ya da klasöre erişim olmalıdır.
- Geçici bir öğe hazırlayın; URL’sini iptal etmek bu belirteç için geri alınamaz.

## Adımlar

1. İstenen çalışma alanında **Çalışma alanı ayarları → Güvenlik** sayfasını açın.
2. **Herkese açık paylaşım bağlantılarını kapat** veya **Paylaşım bağlantılarında parolayı zorunlu tut** ayarını etkinleştirin ya da bir **En uzun bağlantı süresi** ve **Varsayılan bağlantı süresi** seçin.
3. Satırdaki kaydetme denetimini seçin ve **Ayarlar güncellendi — Güvenlik ayarınız kaydedildi.** bildiriminin gelmesini bekleyin.
4. Önbellek değişiklikleri aldıktan sonra normal bir üye oturumundan geçici öğenin paylaşım penceresini açın.
5. Yeni bir bağlantı oluşturmayı deneyin; ardından parola ve etkin geçerlilik süresini gizli pencerede açılan URL’de inceleyin.
6. Eski bağlantıları ayrıca incelemek için **Paylaşılanlar** sayfasını açın ve ilkeye uymayanları sonlandırın.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-security-2026-10-12.webp"><img src="/screenshots/workspace-policy-security-2026-10-12.webp" alt="“Çalışma alanındaki herkese açık paylaşım bağlantılarını kısıtlayın” başvurusu: dosya.dev çalışma alanında üye paylaşım ve güvenlik ilkeleri." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>“Çalışma alanındaki herkese açık paylaşım bağlantılarını kısıtlayın” başvurusu: dosya.dev çalışma alanında paylaşım, güvenlik ve üye işlemlerine ilişkin ilke denetimleri. <a href="/screenshots/workspace-policy-security-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Kuralın işleyişi

Bağlantı oluşturma kapalıysa sunucu **Share links are disabled for this workspace** hatasını döndürür. Parola zorunluysa parola belirtilmediğinde **Bu çalışma alanındaki her paylaşım bağlantısı için parola gerekli.** döner. Paylaşım parolaları en az sekiz karakter olmalıdır.

Arayüzde süre sınırı için Sınır yok, 1, 7, 30, 90 veya 365 gün seçenekleri sunulur; sunucu 3.650 güne kadar tam sayı kabul eder. İstenen daha uzun süre sessizce çalışma alanı sınırına indirilir. Varsayılan değer başlangıç seçimini belirler ve bu sınırı aşamaz.

## Beklenen sonuç

Yeni bağlantı davranışı kaydedilen kurala uyar; geçici URL etkin parola ve süreyi gösterir; kaldırılması gereken eski her bağlantı ayrı ayrı iptal edilir.

## Sorun giderme

**Çalışma alanı ayarlarına erişiminiz yok.** Rolde **Ayarlara erişim** izni yoktur.

**Ayarları yönetme izni yok.** Sayfaya erişebilen rolün güvenlik alanlarını kaydetme yetkisi de olmalıdır.

**Bağlantı süresi seçilenden kısa.** Çalışma alanının üst sınırı istenen süreyi sessizce kısaltır; form değerine güvenmek yerine oluşturulan bağlantıyı inceleyin.

## İlgili kılavuzlar

- [Çalışma alanı ilkelerini ayarlayın](/workspaces/policies)
- [Rolleri seçin](/workspaces/roles)