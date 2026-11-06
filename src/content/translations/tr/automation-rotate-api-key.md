---
{
  "articleId": "hc-automation-rotate-api-key",
  "locale": "tr",
  "revision": 1,
  "title": "Otomasyonun API anahtarını yenileyin",
  "summary": "Otomasyonun erişim bilgisini kesintisiz değiştirin. Yeni gizli anahtarı sınayın. Sonraki istekler hedeflenen erişimi kullansın diye eskisini geçersiz kılın.",
  "category": "integrations",
  "articleSlug": "automation-rotate-api-key",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/components/api-keys/api-keys-section.tsx, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/api/src/pages/api/me/api-keys/index.ts, apps/api/src/pages/api/me/api-keys/[id].ts, apps/api/src/lib/api-key-limits.ts üzerinden yerel kaynak incelemesi yapıldı. “Otomasyonun API anahtarını yenileyin” üretim ortamında denenmedi. Revizyon yayımlanmayı bekliyor. Düzeltme 2026-10-22 tarihinde apps/web/src/lib/api-keys.ts (emptyDraft ve draftFromKey), apps/web/src/lib/api-keys.test.ts, apps/web/src/pages/profile/api.tsx ve apps/web/src/pages/profile/shared.tsx üzerinden incelendi. Profil yönlendirmesi, çoğaltmada boş kullanım sınırları ve Süresiz varsayılanı doğrulandı. Eski akış görseli gözle incelendi. Sınırlamaları aşağıda açıklanıyor. Üretim ortamına istek gönderilmedi.",
  "related": [
    "hc-zapier-connect",
    "hc-n8n-connect"
  ],
  "keywords": [
    "otomasyon API anahtarı yenileme",
    "Zapier ve n8n otomasyonu",
    "dosya.dev yardım",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 6,
  "sourceHash": "74f0fe8c37f3f05765dd83dcf0b6f95da7a92add1e03e4e9e1531e09949835f6"
}
---
API anahtarını yenilerken eskisini ve yenisini yalnız doğrulamaya yetecek süre birlikte kullanın. dosya.dev anahtarları düzenlenemez. Tam `dos_…` gizli anahtarı bir kez gösterilir. Doğrudan otomasyonun şifreli erişim bilgisi alanına kaydedin.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/automation-rotate-api-key-help-workflow-2026-10-14.webp" data-light-href="/screenshots/automation-rotate-api-key-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/automation-rotate-api-key-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/automation-rotate-api-key-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/automation-rotate-api-key-help-workflow-2026-10-14.webp" alt="Eski dört adımlı API anahtarı yenileme şeması. Giriş Settings diye adlandırılır, sınırların kopyalandığı ima edilir. Güncel yol Profil → API anahtarları. Ayarları çoğalt, kullanım sınırlarını boş ve süreyi Süresiz başlatır." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Bu eski şemada Settings yazıyor. Kullanım sınırlarının kopyalandığı ima ediliyor. Güncel adımları izleyin: **Profil → API anahtarları** açın. **Ayarları çoğalt** sonrasında sınırları ve geçerlilik süresini yeniden girin. Son adım hâlâ eski anahtarı geçersiz kılıp yenisini doğrular. <a class="workflow-map-full" href="/screenshots/automation-rotate-api-key-help-workflow-2026-10-14.webp" data-light-href="/screenshots/automation-rotate-api-key-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/automation-rotate-api-key-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

1. **Profil → API anahtarları** açın. Otomasyonun kullandığı anahtarı genişletin. **İzin**, **Protokoller**, **Erişim**, geçerlilik süresi, izin verilen IP listesi ve etkin saatleri kaydedin.
2. **Ayarları çoğalt** seçip yenisine ayırt edici ad verin. Doldurulmuş izin, protokol, erişim, IP ve etkin saatleri inceleyin. Kullanım sınırları boş, süre **Süresiz** olarak başlar. Yeni anahtarı oluşturmadan hedef sınırları ve süreyi yeniden girin. Otomasyona daha azı yetiyorsa erişimi daraltın.
3. Yeni anahtarı **hazır** penceresi kapanmadan kopyalayın. dosya.dev onu yeniden gösteremez.
4. Zapier, n8n veya çağıran sistemde erişim bilgisini değiştirin. Anahtar kapsamına uygun bir okuma veya yükleme çalıştırıp başarılı olduğunu doğrulayın.
5. Listeye dönüp **Son kullanım** karşılaştırın. Denemenin önbellekteki sonuçla değil yeni anahtarla tamamlandığını doğrulayın.
6. Eski satırı genişletip **Geçersiz kıl** seçin. Geri alınamaz silmeyi onaylayın. Yalnız yenisinin çalıştığını kanıtlamak için aynı otomasyonu tekrar çalıştırın.

Geçersiz kılınan anahtar, önbellek kaydı temizlenince hemen reddedilir. Arayüz **Anahtar geçersiz kılındı** doğrulaması verir. Hâlâ kullananların reddedileceğini belirtir. Ücretsiz hesap 3, her hesap en fazla 20 anahtar tutabilir. Oluşturma sınır bildirirse önce kullanılmayan anahtarı geçersiz kılın. `wp_site` anahtarını geçersiz kılmak WordPress sitesinin bağlantısını da keser. Bunları site bağlantı akışından yenileyin.

## Beklenen sonuç

Yeni satır hedeflenen kısıtlamalara sahiptir. Üretim otomasyonu yeni saklanan gizli anahtarla çalışır. Eski anahtarı gönderen istekler kimlik doğrulamada reddedilir. Yenisini görev notu veya çalışma günlüğünde değil otomasyonun erişim bilgisi deposunda tutun.

## İlgili rehberler

- [Zapier bağlama](/integrations/zapier)
- [n8n bağlama](/integrations/n8n-connect)
