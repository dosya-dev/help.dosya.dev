---
{
  "articleId": "hc-request-remove-recipient",
  "locale": "tr",
  "revision": 1,
  "title": "Dosya isteğinden alıcı kaldırın",
  "summary": "İstek alıcısını güvenle kaldırın. Genel bağlantının neden çalışabildiğini anlayın, adresin önceden yüklediği dosyaları koruyun.",
  "category": "sharing",
  "articleSlug": "request-remove-recipient",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/pages/file-requests.tsx; apps/desktop/src/renderer/pages/FileRequestsPage.tsx; apps/mobile/app/file-requests/[id].tsx; apps/api/src/pages/api/file-requests/[id]/recipients.ts ve apps/api/src/lib/repo/repo-d1/requests.ts kaynaklarıyla doğrulandı. Üretim davranışı denenmedi.",
  "related": [
    "hc-file-request",
    "hc-request-manage"
  ],
  "keywords": [
    "istek alıcısı kaldırma",
    "dosya isteği işlemleri",
    "dosya.dev yardım",
    "dosya paylaşımı"
  ],
  "sourceRevision": 6,
  "sourceHash": "d80e8ed525533da0acee50664d4af0a5d2c2e3da53571238954b1c1341732bd6"
}
---
E-posta kaldırmak alıcı kaydını siler, kişiselleştirilmiş kimlik belirtecini geçersiz kılar. İsteği kapatmaz, kişinin tam yüklemelerini silmez veya temel genel URL adresini özel yapmaz.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/request-remove-recipient-workflow-map-2026-10-14.webp" data-light-href="/screenshots/request-remove-recipient-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/request-remove-recipient-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/request-remove-recipient-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/request-remove-recipient-workflow-map-2026-10-14.webp" alt="Adresi kontrol eden, bağlantıyı açıklayan, satırı silip kalan dosyaları doğrulayan açık/koyu kaldırma haritası." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Özellikle genel istek anonime açıkken alıcı satırını silmeden erişim sonucunu inceleyin. <a class="workflow-map-full" href="/screenshots/request-remove-recipient-workflow-map-2026-10-14.webp" data-light-href="/screenshots/request-remove-recipient-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/request-remove-recipient-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Kaldırmanın yeterliliğine karar verin

Adres davet takibinden çıkacaksa veya kişisel belirteç yüklemeyi adlandırmayacaksa kaldırın. Eski davette temel genel URL kalır, istek etkinken açılır. Tanınan alıcı belirteci yoksa ziyaretçi güncel parola ve dosya kurallarını sağlayarak anonim yükleyebilir.

Tüm sonraki gönderimi durdurmak için isteği geçersiz kılın. Başkalarına açık tutup ortak sır eklemek için parola belirleyin/değiştirin. Tek satırı kaldırmak kişinin başka yerde kopyalanan genel bağlantıya erişemeyeceğini garanti etmez.

Web, masaüstü ve mobil alıcı kaldırmayı destekler. Mobil **Alıcı kaldırılsın mı?** gösterir, yüklenen dosyaların kaldığını açıklar. Web/masaüstü çöp denetimi aynı onay ekranı olmadan kaldırır. Önce tam adresi doğrulayın.

## Adımlar

1. İlgili istekte **Alıcılar** seçin.
2. Tam e-postayı eşleştirip **Bekliyor** veya **Yüklendi** durumuna bakın. Yüklediyse satır kaldırmadan dosyaları bulun.
3. Genel isteğin etkin kalıp kalmayacağına karar verin. Kimse eklemeyecekse alıcı kaldırmaya güvenmek yerine geçersiz kılın.
4. Mobilde kaldırmayı seçip **Alıcı kaldırılsın mı?** onaylayın. Web/masaüstünde adres yanındaki çöp denetimini seçin. Hemen değişir.
5. Paneli yenileyip e-postanın olmadığını doğrulayın.
6. Önceki dosyaların hâlâ kullanılabilir olduğunu doğrulamak için **Yüklemeler** inceleyin. Kaldırma uç noktası dosyaları silmez.
7. Uygunsa eski kişisel daveti özel tarayıcıda deneyin. Artık alıcı kimliğine çözülmemeli ama etkin temel istek açılabilir.

<figure class="help-screenshot"><a href="/screenshots/request-recipient-management-2026-10-12.webp"><img src="/screenshots/request-recipient-management-2026-10-12.webp" alt="E-posta, bekleyen/yüklendi durumu ve tek kaldırma için satır silme denetimiyle alıcı listesi." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Yanlış kimliği kaldırmamak için panelde adres/durumu kullanın. Web kaldırması ayrı onay eklemez. <a href="/screenshots/request-recipient-management-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## İzinler ve kalıcı etkiler

İşlemi yapan kişinin **Tüm paylaşım bağlantılarını görüntüle** veya kendi isteğinde **Kendi paylaşım bağlantılarını görüntüle** izni olmalıdır. İstek klasör kapsamında olmalıdır. Sahip/Yönetici normalde tüm, Üye kendi isteklerini yönetir. Görüntüleyen ikisini de yönetmez. Alıcı silme işleyicisinde ayrı plan kısıtı yoktur.

Satır silme geri alınamaz. Aynı adresi eklemek yeni kişisel belirteçle yeni satır oluşturur. Eski belirteci, gönderim zamanını veya yükleme durumunu geri getirmez. dosya.dev kaldırılan adrese bildirim göndermez.

Alınmış dosyalar alan depolamasında ve yükleme kayıtlarında kalır. Alıcı silmek dosya silmek/geri çekmekten ayrıdır. Başlık, mesaj, hedef, süre, parola, uzantı, en büyük boyut ve kalan yuva da değişmez.

## Beklenen sonuç

Adres alıcı takibinden kaybolur, eski belirteç artık doğrulanmış alıcı kimliği sağlamaz. Önceki yüklemeler alanda kalır. Genel istek süre dolana veya geçersiz kılınana kadar izinli dosya kabul eder.

## Sorun giderme

**Kaldırılan kişi bağlantıyı açıyor.** Etkin genel istekte normaldir. Herkese kapatmak için geçersiz kılın veya parola uygulayıp yeni sırrı yalnızca amaçlanan yükleyenle paylaşın.

**Satır geri geliyor veya kaldırılamıyor.** İsteği yeniden yükleyip etkin alanı doğrulayın. Uygun kendi/tüm paylaşım yönetimi ve klasör kapsamına erişim gerekir.

**Yanlış adresi kaldırdınız.** Yeniden ekleyin. Yeni kişisel URL ve yeni alıcı durumuyla başlar. Silinen belirteç kurtarılamaz.

**Kaldırma sonrası dosya eksik görünüyor.** Alıcı silmek dosyayı silmez. **Yüklemeler**, asıl hedef, gizli öğe görünürlüğü ve çöp kutusunu kontrol edin. Ayrı silinen dosya çöpte olabilir. Alıcı işlemi dosyaları asla çöp kutusuna koymaz.

## İlgili rehberler

- [Dosya isteği oluşturun](/sharing/file-request)
- [Dosya isteğini yönetin](/sharing/manage-file-request)