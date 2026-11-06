---
{
  "articleId": "hc-cloud-import-disconnect-after-verify",
  "locale": "tr",
  "revision": 1,
  "title": "Doğrulamadan sonra bulut hesabının bağlantısını kesin",
  "summary": "Sağlayıcı erişimini kaldırmadan önce içe aktarılan sonucu doğrulayın. Sonra tamamlanmış dosya.dev kopyalarını ve depolama kullanımlarını koruyarak bağlantıyı kesin.",
  "category": "integrations",
  "articleSlug": "cloud-import-disconnect-after-verify",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/profile/integrations.tsx, apps/web/src/components/cloud-import/connected-accounts-card.tsx, apps/api/src/pages/api/cloud/accounts/[id].ts ve apps/api/migrations/0148_control_plane_fks_to_object_tables.sql kaynakları yerelde incelendi. “Doğrulamadan sonra bulut hesabının bağlantısını kesin” akışı üretimde denenmedi; bu sürüm yayımlanmayı bekliyor.",
  "related": [
    "hc-cloud-import-progress",
    "hc-cloud-import-verify-folders"
  ],
  "keywords": [
    "doğrulama sonrası bulut hesabı bağlantısını kesme",
    "buluttan içe aktarma sonucunu doğrulama",
    "dosya.dev yardımı",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "24daef95b7f68269f789b8eadabed262a3eb9108bb0c219c8c16a710634c021c"
}
---
Bağlantıyı yalnızca işin son durum bildirimi geldikten ve örnek sonuçları açtıktan sonra kesin. Bağlı hesabı silmek, ilişkili içe aktarma iş kayıtlarını da siler. Sunucudaki sonuç kaydını ve bitmemiş işleri kaybedersiniz.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-disconnect-after-verify-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-disconnect-after-verify-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-disconnect-after-verify-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-disconnect-after-verify-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-disconnect-after-verify-help-workflow-2026-10-14.webp" alt="Doğrulama sonrası bağlantı kesme: Etkin aktarımı kesmeyin; son durum bildirimini bekleyin. Klasör adlarını, sayıları ve tek dosyayı doğrulayın. Ayarlar’da sağlayıcının tam e-postasını eşleştirin. Hesap kaldırıldıktan sonra doğrulanan dosya.dev kopyasını yeniden açın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Harita, “İşin son durum bildirimini bekleyin; etkin aktarımın bağlantısını kesmeyin.” adımıyla başlar. “Hesap kaldırıldıktan sonra doğrulanan dosya.dev kopyasını yeniden açın.” adımıyla biter. <a class="workflow-map-full" href="/screenshots/cloud-import-disconnect-after-verify-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-disconnect-after-verify-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-disconnect-after-verify-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. **İçe aktarma tamamlandı**, **İçe aktarılamadı** veya **İçe aktarma iptal edildi** bildirimini bekleyin. İlerleme kartında **İçe aktarma hazırlanıyor.** veya **İçe aktarılıyor** yazarken bağlantıyı kesmeyin.
2. İçe aktarmanın çalışma alanı kökünü açın. Beklenen üst düzey klasörleri, dosya adlarını ve tek dosyanın içeriğini sağlayıcı kaynağıyla karşılaştırın.
3. Yeniden göz atmak için gereken sağlayıcı hesabını kaldırmadan önce eksikleri, aynı ad hatalarını ve ilke retlerini çözün.
4. **Ayarlar → Entegrasyonlar** bölümünü açıp sağlayıcı grubunu bulun. İçe aktarmada kullanılan tam e-postayı eşleştirin.
5. O satırda **Bağlantıyı kes** seçeneğini belirleyip **Hesabın bağlantısı kesildi — Hesap kaldırıldı.** bildirimini bekleyin.
6. Dosyalar’a dönüp doğrulanan örneği yeniden açın. dosya.dev kopyasının sağlayıcı bağlantısından bağımsız kaldığını doğrulayın.

Sizin başlattığınız bağlantı kesme, istem dışı bağlantı kesilme bildirimi göndermeden dosya.dev’deki hesap ve belirteçleri siler. Tamamlanmış dosyaları silmez, kullandıkları depolama alanını boşaltmaz; sağlayıcının güvenlik panosundaki uygulama iznini kaldırmaz. Başka içe aktarma gerekirse sonra yeniden bağlayın.

## Beklenen sonuç

Seçilen e-posta **Bağlı hesaplar** listesinden çıkar. O satırdan yeniden göz atılamaz. Önceden tamamlanmış dosya.dev dosyaları hâlâ açılır. Hesap satırı silindikten sonra eski içe aktarma iş geçmişine erişilemez.

## İlgili kılavuzlar

- [İçe aktarma ilerlemesini izleyin](/integrations/import-progress)
- [Klasör yapısını doğrulayın](/integrations/cloud-import-verify-folders)
