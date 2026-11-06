---
{
  "articleId": "hc-share-deliver-file-bundle",
  "locale": "tr",
  "revision": 1,
  "title": "Birden fazla dosyayı tek paylaşımda gönderin",
  "summary": "Aynı çalışma alanındaki 1–100 dosyaya tek bağlantı oluşturun. Alıcı ve indirme denetimlerini uygulayıp göndermeden tüm grubu alıcı sayfasında doğrulayın.",
  "category": "sharing",
  "articleSlug": "share-deliver-file-bundle",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde güncel kaynak davranışıyla yerelde incelendi; üretim dağıtımı doğrulanmadı. Kaynaklar: apps/api/src/lib/share/access.ts, apps/web/src/components/share-modal.tsx, apps/api/src/pages/api/files/share-bundle.ts, apps/api/src/lib/share/recipients.ts, apps/api/src/lib/share/downloads.ts, src/components/share/ShareShell.astro. Dar kapsamlı kaynak düzeltmesi, 2026-10-23 tarihinde apps/web/src/components/share-modal.tsx, apps/api/src/pages/api/files/share-bundle.ts, apps/api/src/lib/share/create.ts, apps/api/src/pages/api/share/[token]/download-all.ts ve src/components/share/ShareShell.astro üzerinden kontrol edildi. Güncel dosya grubu alanları ve ZIP davranışı düzeltildi. Yok sayılan grup denetimleri veya tüm görsellerde türev sözü vermemek için genel indirme ilkesi yönergeleri sınırlandırıldı. Mevcut tam makale inceleme tarihi ve görüntüler özgün kapsamını korur. Canlı paylaşım yapılmadı.",
  "related": [
    "hc-create-link",
    "hc-share-delivery-audit"
  ],
  "keywords": [
    "dosya grubunu paylaşımda gönderme",
    "paylaşım bağlantısı gönderim süreci",
    "dosya.dev yardımı",
    "dosya paylaşımı"
  ],
  "sourceRevision": 6,
  "sourceHash": "a0e2f01842054776112b86ca0d688d52f1e6e230a1f9812b9760912fe59f63fc"
}
---
Dosya grubu, birkaç dosyayı tek URL’de toplar. Seçilenler mevcut, görünür, izin kapsamınız içinde ve tek çalışma alanında olmalıdır. Bağlantı en fazla 100 dosya içerebilir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-deliver-file-bundle-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-deliver-file-bundle-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-deliver-file-bundle-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-deliver-file-bundle-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-deliver-file-bundle-help-workflow-2026-10-14.webp" alt="Aynı alandan dosya seçme, bağlantı/e-posta gönderimi, kısmi sonuçları kontrol etme ve her Bundle kutusunu denemeye dört adımlı harita." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>İncelenen seçim için tek bağlantı oluşturun. Yeniden denemeden gönderim hatalarını inceleyin; alıcıdaki Bundle grubunu ve mevcut indirme işlemlerini doğrulayın. <a class="workflow-map-full" href="/screenshots/share-deliver-file-bundle-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-deliver-file-bundle-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-deliver-file-bundle-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. **Dosyalar** içinde aynı çalışma alanından 1–100 mevcut dosya seçin. `create_share_links` gerekir. Her öğe görünür ve izinli klasör kapsamınızda olmalıdır.
2. **Paylaş** seçeneğini belirleyip pencerenin **tümü için tek bağlantı** dediğini doğrulayın. Yinelenen kimlikler, eksik, farklı alanlı veya gizli dosyalar reddedilir.
3. Göndermek için **E-postayla**, adresi taşıyanın erişebildiği URL için **Bağlantıyla** seçin. E-posta paylaşımı yinelenenler çıkarıldıktan sonra en fazla 50 adres destekler. İletmek erişim vermemeliyse **Yalnızca bu kişiler açabilir** açık kalsın.
4. **Bağlantı süresi** ve gerekirse en az 8 karakterli parola ayarlayın. Grup uç noktası şu anda süreyi, parolayı, alıcı erişimini, başlığı ve mesajı kaydeder. Web penceresinin salt görüntüleme, üstveri kaldırma ve indirme sınırı alanları grup oluştururken uygulanmaz.
5. Grubu oluşturun veya gönderin. Kısmi sonuç, ulaşılamayan adresleri belirtir. Tüm e-postalar hata verirse bağlantı oluşturulduktan sonra **Could not send email** görünür. İkinci etkin bağlantı oluşturmamak için yeniden denemeden **Paylaşıldı** bölümünü kontrol edin. Salt görüntüleme veya indirme sınırını sonradan mobilde ekleyin.
6. URL’yi gizli pencerede açıp dosya sayısını ve adlarını kontrol edin. Birden fazla dosya görünürse **Bundle** ızgarası vardır. Her kutuyu açıp doğrulayın. İndirme açıksa **Download all**, görünür üyelerin tek ZIP’ini ister. Arşivin 10.000 kayıt ve 5 GiB sınırları ile bağlantının erişim/indirme sınırları uygulanır.

<figure class="help-screenshot"><a href="/screenshots/share-created-2026-10-10.webp"><img src="/screenshots/share-created-2026-10-10.webp" alt="Yeni URL’yi ve kopyalama denetimini gösteren paylaşım oluşturma onayı." width="454" height="331" loading="lazy" decoding="async" /></a><figcaption>Dosya grubu oluşturulunca tek URL’yi kopyalayın. Seçilen kanaldan göndermeden tam o adresi deneyin. <a href="/screenshots/share-created-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Tek etkin URL, incelenen dosya grubunu süre, parola ve alıcı kısıtı uygulanmış hâlde açar. Sonraki mobil düzenlemede aynı URL korunur.

**Kaynak dosyayı değiştirmek veya silmek paylaşımın sunabileceklerini değiştirir; dosya grubu bağımsız arşiv değildir.**
**Yeni grup oluşturmak aynı dosyaların eski bağlantılarını geçersiz kılmaz.**

## İlgili kılavuzlar

- [Bağlantı oluşturun](/sharing/create-link)
- [Gönderimi denetleyin](/sharing/audit-delivery)
