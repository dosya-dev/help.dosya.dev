---
{
  "articleId": "hc-notifications-load-older",
  "locale": "tr",
  "revision": 1,
  "title": "Eski dosya.dev bildirimlerini yükleyin",
  "summary": "Sonraki 30 bildirimi listeye ekleyin. Devamını yükle düğmesinin ne zaman kaybolduğunu öğrenin, eski hesap bildirimleri kutuda görünmediğinde sorunu giderin.",
  "category": "account",
  "articleSlug": "notifications-load-older",
  "status": "published",
  "lastReviewed": "2026-10-14",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/notifications.tsx, apps/web/src/api/notifications.ts, apps/web/src/lib/notifications.ts, apps/api/src/pages/api/notifications/index.ts ve apps/api/src/lib/notifications/query.ts kaynakları yerel olarak incelendi. Sayfalama incelemesinde üretim API çağrılmadı. Kullanıcı bildirimi işaretlenmedi veya kapatılmadı.",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "eski bildirimleri yükleme",
    "bildirim kutusu",
    "dosya.dev yardım",
    "güvenli bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "c1beea49de8a79e2da3651744321b4bd11417ecbe60cb2b8276c646761d89a7d"
}
---
Tam bildirim sayfası her seferinde 30 öğe alır. **Devamını yükle**, mevcut sayfanın son zaman damgasından kesin olarak önce oluşturulan kayıtları ister. Kişisel ve toplu bildirimleri en yeniler önce olacak şekilde birleştirip dönen sayfayı görünenlerin altına ekler.

<figure class="help-screenshot"><a href="/screenshots/notifications-load-older-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-load-older-help-workflow-2026-10-14.webp" alt="Son görünen bildirimden yükleme durumuna ve eklenen eski sayfaya uzanan sayfalama sırası." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Eski sayfa isteği sunucu imlecini izlerken mevcut listeyi yerinde tutar. <a href="/screenshots/notifications-load-older-help-workflow-2026-10-14.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

Doğru hesapta oturum açıkken `/notifications` açın. Liste, hesabın çalışma alanlarındaki uygun bildirimlerini kapsar. Etkin alanı değiştirmek ayrı geçmiş oluşturmaz. Bu hesap sayfasını plan veya çalışma alanı izni denetlemez.

Sunucu, kapatılan öğeleri, süresi dolmuş kişisel bildirimleri ve **Uygulama** kanal tercihinin gizlediği kayıtları dışlar. Toplu bildirimlerde ilgili grubun susturulmuş olması da dikkate alınır. Bu filtreler görünen geçmişi beklediğinizden kısa yapabilir.

## Adımlar

1. **Bildirimler** adlı zili seçip **Tümünü gör** seçin.
2. İlk sayfanın yüklenmesini bekleyin. Tarayıcının yerel gece yarısına göre en yeni uygun öğeler **Bugün** ve **Daha önce** altında görünür.
3. Mevcut listenin altına kaydırıp **Devamını yükle** seçin.
4. İstek sürerken düğmede **Yükleniyor…** yazdığını ve kullanılamadığını doğrulayın.
5. Eski kayıtların mevcut öğelerin altına eklenmesini bekleyin.
6. Düğme kaybolana kadar tekrarlayın. Sunucu sonraki imleci döndürmediğinde sayfa onu kaldırır.

Web istemcisinde sayfa boyutu seçicisi yoktur. API en fazla 50 sınırını kabul etse de bu ekran her zaman varsayılan 30 kayıt ister. Başka sayfa yüklemek salt okunurdur. Öğeleri okundu olarak işaretlemez veya kapatmaz.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Eski bildirim geçmişinin ait olduğu hesabı doğrulamak için oturum açılan dosya.dev hesap bilgileri." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Bildirim geçmişi oturum açılan kullanıcıya aittir. Beklenen kayıtlar başka hesaptaysa hesabı doğrulayın. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Sonraki sayfa yoksa

**Devamını yükle** yoksa mevcut sonuçta sonraki imleç yoktur. Eski öğe bekliyorsanız önce kapatıldığını, süresinin dolduğunu, **Uygulama** tarafından engellendiğini veya grubunun susturulduğunu kontrol edin. Bağlantı hatasından sonra düğme geri dönüyor ama ekleme olmuyorsa ağı düzeltip tekrar seçin. Mevcut sayfa görünür kalır. Yenileme en yeni 30 kayıtla baştan başlar.

İmleç karşılaştırması zaman damgasına dayanır ve son öğeden kesin olarak eski kayıtları ister. Sayfalama, ayırt edilebilen bir bildirimi sürekli atlıyor veya yineliyorsa destek ekibine ulaşmadan önce görünen saatini ve başlığını kaydedin.

## Beklenen sonuç

Her başarılı seçim, mevcut bildirimlerin altına okundu durumunu değiştirmeden eski bildirimleri tarih sırasıyla ekler. En eski uygun sonuçtan sonra **Devamını yükle** görünmez.

## İlgili rehberler

- [dosya.dev bildirim kutusunu açın](/account/notifications-open-inbox)
- [Bildirim tercihlerini ayarlayın](/account/notification-preferences)
- [Bildirim sorunlarını araştırın](/troubleshooting/notifications)
