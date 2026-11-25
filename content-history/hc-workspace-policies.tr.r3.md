---
{
  "articleId": "hc-workspace-policies",
  "locale": "tr",
  "revision": 3,
  "title": "Çalışma alanı sınırlarını ve paylaşım ilkelerini ayarlayın",
  "summary": "Bir çalışma alanının yükleme, depolama, paylaşım ve erişim kurallarını ayarlayın; bunların plan ve rol sınırlarıyla nasıl birleştiğini öğrenin.",
  "category": "workspaces",
  "articleSlug": "policies",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "Güncel Üst sınırlar ve Güvenlik ayarları, 2026-10-12 tarihinde yerel web uygulaması ve API ile karşılaştırılarak incelendi. Ekran görüntüleri yalıtılmış örnek ayarları gösterir; istemciler arası uygulama iddiaları güncel sunucu denetimleri ve testlerle doğrulandı.",
  "related": [
    "hc-workspace-roles",
    "hc-storage-usage",
    "hc-password-link"
  ],
  "keywords": [
    "çalışma alanı ilkeleri",
    "yükleme sınırı",
    "depolama alanı sınırı",
    "paylaşım ilkesi",
    "parola zorunluluğu",
    "paylaşım bağlantılarını devre dışı bırakma",
    "izin verilen alan adı"
  ],
  "sourceRevision": 1,
  "sourceHash": "8e3cbdffe1f4d20212e1230921ec1c206ef5710d8c681067f746f78c97d9fc01"
}
---
Çalışma alanı ilkeleri, yetkili yöneticilerin hesap planından daha sıkı sınırlar belirlemesini sağlar. Dosya boyutu, depolama ve yükleme denetimleri için **Üst sınırlar**; paylaşım, oturumlar ve erişim listeleri için **Güvenlik** sayfasını kullanın.

## Başlamadan önce

- İstenen çalışma alanını seçin ve **Ayarlar** sayfasını açın.
- Ayarın gerektirdiği izne sahip olmanız gerekir. Güvenlik denetimlerinin çoğu **Ayarları yönet** iznini ister; üst sınırların kendine ait izinleri vardır.
- Değişiklik yapmadan önce mevcut değerleri kaydedin.
- Ekipte kullanmadan önce kısıtlayıcı değişiklikleri zararsız bir dosya ve ikinci bir test üyesiyle deneyin.
- Çalışma alanı ilkesi bir kullanım hakkını azaltabilir; hesap planının ötesinde depolama veya yetenek sağlayamaz.

## Üst sınırları ayarlama adımları

1. **Ayarlar → Üst sınırlar** sayfasını açın.
2. Çalışma alanının kabul etmesi gereken en büyük tek dosyayı **Yüklenen dosya boyutu sınırı** alanında belirleyin.
3. Bir üyenin çalışma alanı kotasının tamamını kullanmasını önlemek için **Üye başına depolama alanı** değerini belirleyin. Üye başına sınıra gerek yoksa alanı boş bırakın.
4. **Toplam depolama alanı sınırı** değerini çalışma alanının kullanabileceği kotaya eşit veya daha düşük ayarlayın.
5. Üye başına aktarım eşzamanlılığını denetlemek için **Eşzamanlı yükleme üst sınırı** değerini belirleyin.
6. Virgülle ayrılmış izin listesi için **İzin verilen dosya türleri**, belirli uzantıları reddetmek için **Engellenen dosya türleri** kullanın. Birbiriyle çelişen listeler oluşturmayın.
7. Değiştirilen her satırı kaydedin ve onayını bekleyin.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-hard-limits-2026-10-12.webp"><img src="/screenshots/workspace-policy-hard-limits-2026-10-12.webp" alt="Çalışma alanı ayarlarında dosya boyutu, üye başına ve toplam depolama alanı, eşzamanlı yükleme ve tür denetimleri." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Üst sınırlar, yükleme ve depolama için çalışma alanına özel üst sınırlar uygular. Birimleri kontrol ettikten sonra her satırı kaydedin. <a href="/screenshots/workspace-policy-hard-limits-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Paylaşım ve erişim kurallarını ayarlama adımları

1. **Ayarlar → Güvenlik** sayfasını açın.
2. Çalışma alanının yeni paylaşım bağlantısı oluşturulmasını önlemesi gerekiyorsa **Herkese açık paylaşım bağlantılarını kapat** ayarını açın.
3. Oluşturulan her yeni bağlantıda parola istenmesi gerekiyorsa **Paylaşım bağlantılarında parolayı zorunlu tut** ayarını açın.
4. Bağlantının geçerlilik süresini sınırlamak için **En uzun bağlantı süresi** değerini belirleyin. **Varsayılan bağlantı süresi** yalnızca gerekli izinlere sahip paylaşım yapan kişinin sınır içinde değiştirebileceği başlangıç değerini seçer.
5. Gerekiyorsa **Oturum süresi** ve **Saatlik indirme sınırı** ayarlarını belirleyin.
6. IP, ülke ve izin verilen e-posta alan adı listelerini dikkatle yönetin. Hatalı bir izin listesi gerçek üyeleri engelleyebilir.
7. Kaydedin, ardından sahip olmayan bir test üyesiyle izin verilen ve bilerek reddedilen birer işlem deneyin.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-security-2026-10-12.webp"><img src="/screenshots/workspace-policy-security-2026-10-12.webp" alt="Çalışma alanı Güvenlik ayarlarında paylaşım bağlantılarını kapatma, parolayı zorunlu kılma ve yükleme kaynağını kaydetme." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Güvenlik ilkeleri bağlantı oluşturmayı ve diğer erişim davranışlarını yönetir. En uzun geçerlilik süresi bir üst sınırdır; varsayılan geçerlilik süresi yalnızca ilk seçimi belirler. <a href="/screenshots/workspace-policy-security-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Kaydedilen değerler yenilemeden sonra görünür kalır. Sınırı aşan veya kuralı ihlal eden yeni işlemler açıklamayla reddedilir. Mevcut üyelerin erişimi; rollerinin, klasör kapsamlarının, çalışma alanı ilkelerinin ve hesap planının birlikte izin verdiği düzeyde kalır.

## Sınırlar ve etkileşimler

- Geçerli yükleme sınırı; plan, çalışma alanı, rol, erişim bilgisi ve istek sınırları arasındaki en düşük değerdir.
- Paylaşım bağlantılarını kapatmak yenilerinin oluşturulmasını önler; mevcut bağlantıları ayrıca yönetin.
- Parolayı zorunlu kılmak paylaşım bağlantılarının oluşturulmasına uygulanır; sıradan depolamayı Vault şifrelemesine dönüştürmez.
- İzin verilen e-posta alan adları katılımı etkiler; mevcut üyelerin e-posta adreslerini değiştirmez.
- VPN, proxy ve kurumsal ağ geçitleri IP ve ülke kurallarını etkileyebilir.
- API’de görünüp güncel arayüzde bulunmayan ayarların uygulandığını varsaymayın.

## Sorun giderme

**Üye, planda belirtilenden daha düşük bir sınır görüyor.** Plan hakkını çalışma alanı üst sınırları, üyenin rol koşulları ve ilgili yükleme ya da dosya isteği sınırıyla karşılaştırın. En düşük sınır geçerlidir.

**Paylaşım bağlantısı oluşturulamıyor.** **Herkese açık paylaşım bağlantılarını kapat** ayarını, üyenin rolünü ve klasör izin kapsamını denetleyin.

**Bağlantıda istenen geçerlilik süresi kullanılamıyor.** Çalışma alanının en uzun süresi daha uzun seçimleri kısaltır. Daha kısa bir süre seçin veya yetkili yöneticiden sınırı incelemesini isteyin.

**Yetkili bir kişi katılamıyor.** İzin verilen e-posta alan adlarını ve üye sınırını inceleyin. Çözüm olarak ilgisiz rol izinlerini gevşetmeyin.

**Bir ilke test kullanıcısının erişimini engelledi.** Çalışma alanı sahibi veya yetkili kişinin oturumundan ayarı geri alın. Özel destek için tam hata ile ayar adını kaydedin.

## İlgili kılavuzlar

- [Yerleşik ve özel çalışma alanı rollerini seçin](/workspaces/roles)
- [Depolama kullanımını ve başarısız kota denetimlerini anlama](/uploading/storage-usage)
- [Paylaşım bağlantısını parolayla koruma](/sharing/password-link)