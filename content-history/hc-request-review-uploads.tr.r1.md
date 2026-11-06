---
{
  "articleId": "hc-request-review-uploads",
  "locale": "tr",
  "revision": 1,
  "title": "İsteğe gönderilen dosyaları inceleyin",
  "summary": "Web ve yerel istemcide istek yüklemesini ad, boyut, yükleyen ve zamanla inceleyin. Beklenmedik dosyayı kanıt kaybetmeden ele alın.",
  "category": "sharing",
  "articleSlug": "request-review-uploads",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/pages/file-request-detail.tsx, apps/desktop/src/renderer/pages/FileRequestsPage.tsx, apps/mobile/app/file-requests/[id].tsx, apps/api/src/pages/api/file-requests/[id]/uploads.ts ve apps/api/src/lib/repo/repo-d1/requests.ts üzerinden doğrulandı. Canlı işleyiş sınanmadı. Yükleme sonucuyla ilgili dar kapsamlı düzeltme, 2026-10-22 tarihinde src/pages/upload-request/[token].astro, apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/complete.ts, apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/abort.ts ve apps/api/src/pages/api/file-requests/[id]/uploads.ts üzerinden kontrol edildi: sunucu işlemi tamamladıktan sonra yanıtın kaybolması veya istemcide kesinti olması, dosyanın bulunmadığını kanıtlamaz; yeniden denemeden önce sonuç kaydını ve görünür hedefi doğrulayın. Mevcut tam makale inceleme tarihi ve görüntüler özgün kapsamını korur. Canlı yükleme yapılmadı.",
  "related": [
    "hc-file-request",
    "hc-request-manage"
  ],
  "keywords": [
    "istek yüklemelerini inceleme",
    "dosya isteği işlemleri",
    "dosya.dev yardım",
    "dosya paylaşımı"
  ],
  "sourceRevision": 7,
  "sourceHash": "4ddb419fbce5fe259c7ebf14aa9705942d6e0901760210578c6a6bc0541cf283"
}
---
Ayrıntı, dosya.dev tarafından kabul edilenlerle beklediğiniz dosyaları karşılaştırmanızı sağlar. Önce ad ve boyuta bakın. Yükleyen kimliği ve zamanı içeriğin güvenli olduğunun kanıtı değil, bağlam olarak kullanın.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/request-review-uploads-workflow-map-2026-10-14.webp" data-light-href="/screenshots/request-review-uploads-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/request-review-uploads-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/request-review-uploads-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/request-review-uploads-workflow-map-2026-10-14.webp" alt="Ad, boyut, yükleyen kimliği, tarih ve son dosya işlemine göre açık/koyu inceleme haritası." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Bilinmeyen dosyayı indirmeden, yeniden adlandırmadan, paylaşmadan veya taşımadan her beklenen gönderimi istek kaydıyla karşılaştırın. <a class="workflow-map-full" href="/screenshots/request-review-uploads-workflow-map-2026-10-14.webp" data-light-href="/screenshots/request-review-uploads-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/request-review-uploads-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Doğru istemciyi seçin

Web ayrıntısı en kapsamlı incelemeyi sunar. Tabloda **Ad**, **Boyut**, **Yükleyen**, **Yüklendi**; arama ve **En yeni**, **En eski**, **Ad A-Z**, **Ad Z-A**, **En büyük**, **En küçük** sıralaması vardır. Önizleme, indirme, yeniden adlandırma, silme, çoklu seçim ve ZIP indirme yapılır.

Masaüstü ayrıntısı ad/boyut gösterir. Mobil uygulama yükleyen kimliğini de gösterir ancak yalnızca salt okunur inceleme sunar. Zamanı incelemek veya dosyada işlem yapmak için web kullanın.

İnceleyen kişinin **Tüm paylaşım bağlantılarını görüntüle** veya kendi isteğinde **Kendi paylaşım bağlantılarını görüntüle** izni olmalıdır. Yerleşik Sahip/Yönetici tüm, Üye kendi isteklerini görür. Görüntüleyen göremez. Klasör sınırı/gizli dosya kuralları geçerlidir. Salt okunur API anahtarı izinli kaydı listeler ama genel istek belirtecini almaz.

## Adımlar

1. **Dosya istekleri** içinde başlık, durum ve oluşturma zamanı beklenen toplamaya uyan isteği seçin.
2. Web üzerinde **Yüklemeler (n)** seçin veya masaüstü/mobil ayrıntıda **Yüklemeler (n)** açın.
3. Görünen sayıyı beklenen teslimle karşılaştırın. Sahip uç noktası yalnızca güncel kapsama görünür mevcut dosyayı listeler. Çöpte/gizli öğe farkı açıklayabilir.
4. Web üzerinde ada göre arayıp tekrarları, büyük dosyaları veya beklenmedik zamanları gösteren sıralamayı seçin.
5. **Yükleyen** bilgisini dikkatle okuyun. Önce girilen ad, sonra doğrulanmış alıcı e-postası, sonra **Anonim** kullanılır. E-posta yalnızca kişisel belirteç başarıyla çözüldüyse kayda bağlanır.
6. **Yüklendi** ile gönderenin iddiasını karşılaştırın, yükleme süresini hesaba katın. Alıcı durumu ilk doğrulanmış yükleme zamanıdır, her sonraki dosyada güncellenmez.
7. Zararsız desteklenen dosyayı önizleyin veya kuruluşunuzun tarama süreciyle indirin. Tanıdık ad ya da alıcı etiketi içeriği doğrulamaz.
8. Doğrulanan dosyayı gerekirse yeniden adlandırın/düzenleyin. İstenmeyeni, ekibin gereken ayrıntısını kaydettikten sonra web üzerinde silin.

<figure class="help-screenshot"><a href="/screenshots/request-recipient-management-2026-10-12.webp"><img src="/screenshots/request-recipient-management-2026-10-12.webp" alt="Bekleyen adresleri doğrulanmış ilk yüklemeyi bitirenlerle karşılaştırmak için yükleme incelemesi yanında alıcı paneli." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Alıcı durumu ilk kimliği doğrulanmış gönderimi destekleyebilir ama her dosyanın kaydı yükleme tablosudur. <a href="/screenshots/request-recipient-management-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Kimlik, saklama ve silme

Geçerli kişisel bağlantıdan yükleme doğrulanmış alıcı e-postası taşıyabilir. Anonim ziyaretçi klasör düzeni için ad/e-posta girebilir ama sahip kaydı yazılan e-postayı doğrulanmış alıcı kimliği saymaz. Ağ adresi özetleri insan kimliği olarak gösterilmez.

Sahip web görünümünden silme normal alan akışıyla çöp kutusuna taşır. Boşalana kadar geri yüklenir, kalıcı temizlemede kaldırılır. Alıcının genel sayfadan eski kendi yüklemesini kaldırması ayrı geri çekmedir. Dosyayı ve ilgili sürüm, paylaşım bağlantısı, parçaları kalıcı temizler.

Liste mevcut alan dosyalarına bağlanır. Çöpteki dosya listeden çıkar. Yeniden adlandırma alan dosyasının kendisini değiştirir. Toplu ZIP indirme seçili dosyaları okur, asılları kaldırmaz.

## Beklenen sonuç

Her görünen yükleme beklenenle eşleştirilir veya takip için ayrılır. Gerçek bayt boyutu, mevcut yükleyen kimliği ve kabul zamanı kaydedilir. Sahip silmesi kalıcı temizlemeye kadar çöp kutusundan kurtarılabilir.

## Sorun giderme

**Sayfada “Henüz dosya yüklenmedi.” yazıyor.** İstek başlığını ve çalışma alanını kontrol edin. Ardından gönderenin tamamlanma kaydını isteğin yükleme listesi ve hedefle karşılaştırın. Dosya seçmek, işlemin tamamlandığını kanıtlamaz. Aktarım kesildiyse veya iptal edildiyse ya da yanıt kaybolduysa dosyanın bulunmadığını varsaymadan önce isteği yenileyip hedefi inceleyin: sunucu dosyayı zaten kaydetmiş olabilir.

**Arama “Aramanızla eşleşen yükleme yok” diyor.** Aramayı temizleyip sıralamayı sıfırlayın. Bu mesaj mevcut filtrede sonuç yok demektir, istekte dosya olmadığını kanıtlamaz.

**Tüm istek açılamıyor.** Web **Bu dosya isteği mevcut değil veya erişim izniniz yok.** der. Kendi/tüm paylaşım erişimi, klasör kapsamı ve seçili hesabı doğrulayın.

**Alıcı Yüklendi ama dosya az.** **Yüklendi** ilk doğrulanmış başarıyı işaretler, dosya sayısını garanti etmez. Çöp/gizli görünürlüğünü inceleyip alıcıdan alındı veya referans isteyin.

**Gönderen Anonim görünüyor.** Gönderim kayıtlı doğrulanmış alıcı kimliğiyle eşleşmedi. Tamamlama referansı isteyin. Tahminle atamak yerine tam ad, boyut ve zamanı karşılaştırın.

## İlgili rehberler

- [Dosya isteği oluşturun](/sharing/file-request)
- [Dosya isteğini yönetin](/sharing/manage-file-request)