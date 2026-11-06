---
{
  "articleId": "hc-cloud-import-connect",
  "locale": "tr",
  "revision": 1,
  "title": "İçe aktarmak için bulut hesabı bağlayın",
  "summary": "Google Drive, OneDrive veya Dropbox hesabını mevcut OAuth akışıyla bağlayın; dönen kimliği doğrulayıp belirli dönüş hatalarını giderin.",
  "category": "integrations",
  "articleSlug": "connect-cloud-account",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/profile/integrations.tsx, apps/web/src/components/cloud-import/cloud-connect-notice.tsx, apps/api/src/pages/api/cloud/connect/[provider].ts, apps/api/src/pages/api/cloud/callback/[provider].ts ve apps/api/src/pages/api/cloud/providers.ts üzerinden yerel koddan incelendi. “İçe aktarmak için bulut hesabı bağlayın” canlı davranışı denenmedi; bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-import-google-drive",
    "hc-import-onedrive",
    "hc-import-dropbox",
    "hc-cloud-import-disconnect"
  ],
  "keywords": [
    "bulut hesabı bağlama",
    "Google Drive bağlantısı",
    "OneDrive bağlantısı",
    "Dropbox bağlantısı",
    "OAuth içe aktarma",
    "bağlı hesaplar",
    "dosya aktarımı"
  ],
  "sourceRevision": 6,
  "sourceHash": "e79c134b45df8f4ccaa4195a007bda1f9bdb028a93b89367ea66e6dc0eff2a19"
}
---
Sunucunun imzalı ve oturuma bağlı OAuth isteği oluşturabilmesi için dosya.dev entegrasyon sayfasından bağlanın. Sağlayıcı içe aktarma için okuma izni verir; dosya.dev, sağlayıcı parolası veya erişim belirteci yapıştırmanızı asla istemez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/connect-cloud-account-workflow-map-2026-10-14.webp" data-light-href="/screenshots/connect-cloud-account-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/connect-cloud-account-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/connect-cloud-account-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/connect-cloud-account-workflow-map-2026-10-14.webp" alt="Bulut hesabı bağlama haritası: sağlayıcı için Hesap bağla seçin. Onaydan önce sağlayıcı e-postasını ve istenen okuma erişimini doğrulayın. Bağlı hesaplarda aynı e-postayı bulun. O hesapta İçe aktar açıp bilinen öğenin listelendiğini doğrulayın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Harita, ilgili sağlayıcıda Hesap bağla seçimiyle başlar; o hesap için İçe aktar açıp bilinen öğenin listelendiğini doğrulamayla biter. <a class="workflow-map-full" href="/screenshots/connect-cloud-account-workflow-map-2026-10-14.webp" data-light-href="/screenshots/connect-cloud-account-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/connect-cloud-account-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Tarayıcıda dosya.dev oturumu açıp **Entegrasyonlar** sayfasına gidin. Ayarlı sağlayıcının **Hesap bağla** denetimini seçin.
2. Google Drive, OneDrive veya Dropbox izin ekranında dosya.dev için onay vermeden önce oturumdaki e-postayı ve istenen okuma erişimini doğrulayın.
3. Sağlayıcı kurulum sayfasına dönüp **Bağlı hesaplar** altında o e-postayı bulun; hesap satırı başarı kaydıdır.
4. Sayfada **Bağlantı iptal edildi.**, **Oturum açma süresi dolduğu için bağlantı kurulamadı.**, **Sağlayıcı oturum açma isteğini kabul etmediği için bağlantı kurulamadı.** veya **Hesap kaydedilirken bağlantı kurulamadı.** yazarsa dosya.dev üzerinden yeni bağlantı başlatın.
5. Yeni hesabın yanındaki **İçe aktar** seçeneğiyle zararsız dosya veya klasöre göz atın; seçicide listelendiğini doğrulayın.
6. Yalnızca bağlantı testi yaptıysanız içe aktarmadan kapatın. Devam edecekseniz incelenen içeriği seçip içe aktarma kılavuzunu izleyin.

Yalnızca yayımlanan API’de ayarlı sağlayıcılar listelenir; kayıtlı küme Google Drive, OneDrive ve Dropbox’tır. OAuth durum değeri tek kullanımlıktır ve açık oturuma bağlıdır. Bağlantı dosya.dev hesabına aittir; hesap sahibi daha sonra `upload_files` izni olan çalışma alanına içe aktarmada kullanabilir.

## Beklenen sonuç

Sağlayıcı sayfasında onaylanan e-postayı ve bağlantının yaşını gösteren **Bağlı hesaplar** satırı vardır; **İçe aktar** işlemi uzak kökü açar. Sayfa yüklendikten sonra dönüş sorgu parametreleri kaldırılır; yenileme eski bildirimi yinelemez.

## İlgili kılavuzlar

- [Google Drive üzerinden içe aktarın](/integrations/google-drive)
- [OneDrive üzerinden içe aktarın](/integrations/onedrive)
- [Dropbox üzerinden içe aktarın](/integrations/dropbox)
- [Bulut içe aktarma hesabının bağlantısını kesin](/integrations/disconnect-cloud-account)
