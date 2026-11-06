---
{
  "articleId": "hc-workspace-member-removal",
  "locale": "tr",
  "revision": 1,
  "title": "Üye kaldırın, çalışma alanından ayrılın veya alanı silin",
  "summary": "Doğru ayrılma işlemini seçin: başka üyeyi kaldırın, üye olarak ayrılın, sahipliği devredin veya çalışma alanını ek doğrulama adımlarıyla silin.",
  "category": "workspaces",
  "articleSlug": "member-removal",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-12 tarihinde Ekip üye kaldırma penceresi, Çalışma alanı ayarlarındaki Kritik işlemler ve ek doğrulamalı çalışma alanı silme bileşeni güncel yerel web uygulaması ve API ile incelendi. Ekran görüntüleri yalıtılmış veri kullanır; canlı ortamda yıkıcı işlem gönderilmedi.",
  "related": [
    "hc-workspace-activity",
    "hc-workspace-roles",
    "hc-invite-team"
  ],
  "keywords": [
    "üye kaldırma",
    "çalışma alanından ayrılma",
    "çalışma alanını silme",
    "sahipliği devretme",
    "çalışma alanı silme"
  ],
  "sourceRevision": 1,
  "sourceHash": "bc47a65ca7c82ee87c1b625557873d381b24ffbb949342392358dc8246f35220"
}
---
Kimin ayrılacağına ve çalışma alanının devam edip etmeyeceğine uygun işlemi seçin. Üye kaldırınca çalışma alanı kalır. Ayrılınca kendi erişiminiz kalkar. Çalışma alanını silmek, ek doğrulama adımlarından sonra dosyaları ve ilgili verileri kalıcı olarak kaldırır.

Çalışma alanı sahibiyseniz ve yalnızca ayrılmak istiyorsanız önce sahipliği başka bir üyeye devredin.

## Başlamadan önce

- Doğru çalışma alanını seçip adını doğrulayın.
- Ayrılan kişinin sahip olduğu veya işlettiği etkin yüklemeleri, entegrasyonları, paylaşım bağlantılarını ve dosya isteklerini inceleyin.
- Ayrılmadan önce başka bir üyeye farklı rol, sahiplik veya klasör erişimi gerekip gerekmediğini belirleyin.
- Çalışma alanını silmeden önce erişilebilir kalması gereken her şeyi dışa aktarın veya taşıyın.
- Değişiklik erişim incelemesinin parçasıysa mevcut durumu kaydetmek için etkinlik günlüğünü kullanın.

## Adımlar: başka bir üyeyi kaldırın

1. **Ekip** bölümünü açıp **Üyeler** altında kişiyi bulun.
2. E-posta adresini, rolünü ve klasör kapsamını doğrulayın.
3. Satırın sağındaki kaldırma denetimini seçin.
4. **Üye kaldırılsın mı?** penceresinde kişinin adını ve erişimin hemen kaybolacağı uyarısını denetleyin.
5. **Kaldır** seçeneğini seçin.
6. Kişinin artık **Üyeler** altında görünmediğini doğrulayın.
7. Ayrı temizlik gerektirebilecek entegrasyonları, API anahtarlarını, bekleyen dosya isteklerini ve sahiplik sorumluluklarını inceleyin.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-remove-member-dialog-2026-10-12.webp">
    <img src="/screenshots/workspace-remove-member-dialog-2026-10-12.webp" alt="Maya Chen'in çalışma alanı erişimini hemen kaybedeceğini bildiren dosya.dev üye kaldırma doğrulama penceresi." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>**Kaldır** seçeneğini seçmeden önce üyenin adını denetleyin. Kişi çalışma alanı erişimini hemen kaybeder. <a href="/screenshots/workspace-remove-member-dialog-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption>
</figure>

Sahip olmayan üyeyi kaldırmak için **Rolleri yönet** gerekir. Çalışma alanı sahibi Ekip bölümünden kaldırılamaz.

## Adımlar: çalışma alanından ayrılın

1. Çalışma alanının **Ayarlar** bölümünü açın.
2. Ayarlar menüsünde **Kritik işlemler** seçin.
3. **Çalışma alanından ayrıl** bölümünde **Ayrıl** seçin.
4. Tüm çalışma alanı dosyalarına erişimin hemen kaybolacağını belirten doğrulamayı okuyun.
5. Doğrulamak için yeniden **Ayrıl** seçin.

Sahip, ayrılmadan önce sahipliği devretmelidir. Çalışma alanı kullanımdan kaldırılacaksa silme işlemine ancak kalıcı etkisini inceledikten sonra geçin.

## Adımlar: sahipliği devredin

1. Mevcut sahip olarak **Ayarlar → Kritik işlemler** bölümünü açın.
2. **Sahipliği devret** yanındaki **Devret** seçeneğini seçin.
3. Sahip olmayan mevcut bir üyeyi seçin.
4. Devri doğrulayın.
5. Ayarları yenileyin. Seçilen kişinin sahip, kendi hesabınızın normal üye olduğunu doğrulayın.
6. Çalışma alanından ancak sahiplik değişikliği doğrulanınca ayrılın.

## Adımlar: çalışma alanını silin

1. Sahip olarak **Ayarlar → Kritik işlemler** bölümünü açın.
2. **Çalışma alanını sil** yanındaki **Sil** seçeneğini seçin.
3. Silme önizlemesini inceleyin. Çalışma alanı adıyla etkilenecek dosya, depolama alanı, klasör ve üye sayılarını gösterir.
4. Tüm engelleri giderin. Başka üyeler varsa kaldırılmalı veya sahiplik durumu çözülmelidir. Hesapta en az bir çalışma alanı kalmalıdır.
5. Devam ederek altı haneli e-posta kodunu isteyin.
6. Sahibin e-posta adresine gelen kodu girin. Kodun süresi 15 dakika sonra dolar.
7. Çalışma alanı adını birebir yeniden yazın.
8. Son silme işlemini gönderin. Tamamlanmasını veya temizliğin beklediğini belirten doğrulamayı bekleyin.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-danger-zone-2026-10-12.webp">
    <img src="/screenshots/workspace-danger-zone-2026-10-12.webp" alt="dosya.dev Çalışma alanı ayarlarında sahipliği devretme, ayrılma ve çalışma alanını silme işlemlerini sunan Kritik işlemler bölümü." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>İstediğiniz sonuca göre **Devret**, **Ayrıl** veya **Sil** seçeneğini seçin. Çalışma alanını silmek ayrıca inceleme, e-posta doğrulama ve tam adla doğrulama gerektirir. <a href="/screenshots/workspace-danger-zone-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption>
</figure>

## Beklenen sonuç

Üye kaldırılınca veya ayrılınca ilgili hesap çalışma alanını artık açamaz. Çalışma alanı ve kalan üyeler varlığını sürdürür.

Sahiplik devrinden sonra seçilen üye sahip olur. Eski sahip, ayrılana veya kaldırılana kadar normal üye rolüyle kalır.

Silme kabul edilince çalışma alanı kullanılamaz. Fiziksel temizlik arka planda sürebilir. Alana ait dosyalar, klasörler, üyeler, paylaşım bağlantıları, dosya istekleri, yorumlar ve sürüm geçmişi kalıcı olarak kaldırılır.

## Sınırlar ve geri alınamayan etkiler

- Üyeyi kaldırmak çalışma alanını silmez.
- Çalışma alanı sahibi, Ekip üye denetimleriyle kaldırılamaz veya daha düşük role atanamaz.
- Sahip, ayrılmadan önce sahipliği devretmelidir.
- Çalışma alanını silmek kalıcıdır. Destek ekibi silinen dosyaları geri yükleyemez.
- Başka üyeler varsa kaldırılana veya uygun biçimde sahiplik devredilene kadar silme engellenir.
- Hesap, tek çalışma alanını silemez. Önce başka çalışma alanı oluşturun.
- Silme kodu sahibine gönderilir ve 15 dakika sonra geçersiz olur.
- Son doğrulamada çalışma alanının tam adı büyük/küçük harfe duyarlıdır.
- Daveti geçersiz kılmak, daveti kabul etmiş üyeyi kaldırmaktan farklıdır.

## Sorun giderme

**Kaldırma denetimi yok.** Rolünüzde **Rolleri yönet** izni yoktur, satır size aittir veya hedef çalışma alanı sahibidir.

**Sahibim ve ayrılamıyorum.** Önce sahipliği başka bir mevcut üyeye devredin. Uygun üye yoksa ve veriler yok edilecekse silme gereksinimlerini inceleyin.

**Üyeler kaldığı için silme engelleniyor.** Ekip bölümüne dönüp diğer üyeleri kaldırın. Çalışma alanı başkasında kalacaksa sahipliği devredin.

**Tek çalışma alanım olduğu için silme engelleniyor.** Önce başka çalışma alanı oluşturun. Hesapta her zaman en az bir çalışma alanı bulunmalıdır.

**Silme e-postası gelmedi.** Sahibin hesap e-postasını doğrulayın, filtrelenen iletileri denetleyin ve mevcut denemeden sonra yeni kod isteyin. Hiç kimseden kodunu herkese açık bir kanalda paylaşmasını istemeyin.

**Son ad eşleşmiyor.** Çalışma alanı adını silme önizlemesinden kopyalayın. Büyük/küçük harfleri ve boşlukları değiştirmeden birebir girin.

## Sık sorulan sorular

### Üyeyi kaldırmak yüklediği dosyaları siler mi?

Üye kaldırma bir erişim işlemidir; çalışma alanını silmez. Kaldırmadan önce kişinin dosya ve entegrasyonlarındaki sahiplik ile saklama gereksinimlerini inceleyin.

### Çalışma alanından ayrılmayı geri alabilir miyim?

Kendi başınıza geri alamazsınız. Davet izni olan bir üye, çalışma alanı politikaları ve sınırlarına uygun olarak sizi yeniden davet etmelidir.

### Destek ekibi silinen çalışma alanını geri yükleyebilir mi?

Hayır. Silme adımlarında dosyaların hesap sahibi veya dosya.dev destek ekibince kurtarılamayacağı belirtilir.

## İlgili rehberler

- [Çalışma alanı etkinliğini ve denetim ayrıntılarını okuyun](/workspaces/activity)
- [Yerleşik ve özel çalışma alanı rollerini seçin](/workspaces/roles)
- [Çalışma alanına kişi davet edin](/workspaces/invite-team)
