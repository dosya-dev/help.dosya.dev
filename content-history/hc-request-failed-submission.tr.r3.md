---
{
  "articleId": "hc-request-failed-submission",
  "locale": "tr",
  "revision": 3,
  "title": "Dosya isteğine yapılan başarısız yüklemenin nedenini araştırın",
  "summary": "Reddedilen veya kesilen dosya isteği yüklemesini tam mesajıyla inceleyin. Alınmış dosyaları tekrar göndermeden güvenle yeniden deneyin.",
  "category": "sharing",
  "articleSlug": "request-failed-submission",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "src/pages/upload-request/[token].astro; apps/api/src/lib/upload-request/guard.ts; apps/api/src/pages/api/upload-request/[token]/upload.ts; apps/api/src/pages/api/upload-request/[token]/multipart/init.ts ve apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/complete.ts kaynaklarıyla doğrulandı. Üretim davranışı denenmedi.",
  "related": [
    "hc-file-request",
    "hc-request-manage"
  ],
  "keywords": [
    "istek hatalı gönderim",
    "dosya isteği işlemleri",
    "dosya.dev yardım",
    "dosya paylaşımı"
  ],
  "sourceRevision": 6,
  "sourceHash": "24316748a29cd239adca4053347ea1e77e74661280d62578484364ee09f0ccc0"
}
---
Hatalı öğe istek sahibinin güncel yükleme listesine ulaşmamıştır. Dosyanın yanındaki mesajı inceleyin, tamamlanan her öğeyi koruyun. Yalnızca hatalı veya iptal edilmiş olanı yeniden deneyin. Etkin genel istek için alıcının dosya.dev hesabı gerekmez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/request-failed-submission-workflow-map-2026-10-14.webp" data-light-href="/screenshots/request-failed-submission-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/request-failed-submission-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/request-failed-submission-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/request-failed-submission-workflow-map-2026-10-14.webp" alt="Yükleme hatasını okuma, nedenini düzeltme, tek öğeyi yeniden deneme ve alındıyı doğrulama için açık/koyu kurtarma haritası." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Politika, erişim, depolama veya bağlantıyı başarılı gönderimi tekrarlamadan düzeltmek için tam dosya yanıtıyla başlayın. <a class="workflow-map-full" href="/screenshots/request-failed-submission-workflow-map-2026-10-14.webp" data-light-href="/screenshots/request-failed-submission-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/request-failed-submission-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

1. Yükleme sayfası açık kalsın. Hatalı dosyanın adını, bayt boyutunu ve tam hata metnini kaydedin.
2. Tamamlanan öğelere dokunmayın. Sayfa önceki başarıları tutar. Tüm seçimi tekrarlamak ad çakışması ekiyle çalışma alanında ikinci bir dosya oluşturabilir.
3. Aşağıdaki nedeni düzeltin. Sahibin politikayı değiştirmesi gerekiyorsa yeniden denemeden etkin isteği güncellemesini isteyin.
4. Hatalı satırda **Retry** seçin. Büyük çok parçalı deneme aynı etkin oturumu sürdürür, yalnızca eksik parçaları gönderir.
5. Takılan öğe gerekmiyorsa **Discard** seçin. dosya.dev eksik çok parçalı oturumu iptal edip ayrılan dosya yuvasını serbest bırakır. Tamamlanmış başka dosyayı kaldırmaz.
6. Tamamlanan gönderimin alındısını bekleyin. İstekte bulunanın dosyaları aldığını, toplam baytı, zamanı ve referansı gösterir. Karşılaştırma gerekirse referansı sahibine gönderin.

## Tam ret mesajını okuyun

Tarayıcı bayt aktarmadan önce bazı kuralları kontrol eder:

- **This file has no extension, so its type cannot be checked** istek yalnızca listelenen uzantıları kabul ediyor ama dosyada uzantı yok demektir.
- **.ext is not accepted here - send ...** **İzin verilen uzantılar** dışında uzantıyı belirtir.
- **This file is empty** sıfır baytlık öğeyi reddeder.
- **This file is over the X limit for this request** yerel boyutu **En büyük dosya boyutu (MB)** ile karşılaştırır.
- **There is no slot left on this request** ayarlanan dosya sayısı sınırına ulaşıldığını belirtir.

Sunucu gelen veriyi yeniden kontrol eder. **File type .ext is not allowed. Accepted: ...**, **File is too large. Maximum size is X.Y MB** veya **This request has reached its file limit.** döndürebilir. Gerçek alınan bayt uzunluğu esastır. 50 MiB üstü doğrudan tek parça denemesi **File exceeds the 50 MB limit for a single upload; use the multipart flow** ile reddedilir.

50 MiB üzerindeki dosyalar, 10 MiB'lik parçalar halinde çok parçalı yüklemeyle aktarılır. dosya.dev en fazla üç dosyayı paralel olarak aktarır; her dosya için en fazla üç parça aynı anda gönderilebilir. Yüklemenin tamamlanması için beklenen tüm parçaların ulaşması gerekir. **Only X of Y parts uploaded. Upload remaining parts before completing.** mesajı, yüklemeye aynı oturumdan devam edilebileceğini belirtir.

<figure class="help-screenshot"><a href="/screenshots/request-recipient-management-2026-10-12.webp"><img src="/screenshots/request-recipient-management-2026-10-12.webp" alt="Hatalı gönderimden sonra ilgili kişisel adresin bekleme durumunu kontrol eden istek sahibinin alıcı paneli." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Sahip, alındıyı bu durum paneliyle karşılaştırabilir. Hatalı aktarım bekleyen alıcıyı **Yüklendi** yapmaz. <a href="/screenshots/request-recipient-management-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Erişim, depolama ve bağlantı hataları

**This request has expired** veya **This file request has expired** süre doldu demektir. Yalnızca sahip süreyi uzatabilir veya yeni istek açabilir. **This request was closed** ve **This file request has been revoked** sahibin erişimi geçersiz kıldığını belirtir. İki durumda da alınmış dosyalar alanda kalır.

**No request at this link** veya **Request not found** geçersiz ya da silinmiş belirteci belirtir. URL düzenlemek yerine gönderenden yeni bağlantı isteyin. **Could not reach dosya.dev** sayfa yüklemede ağ sorunudur.

Aktarımda parola erişimi biterse sayfa kalan işi duraklatır, **Your access timed out** gösterir. Sürdürmek için güncel parolayı girin. Alınmış dosyalar kaybolmaz. Çok yanlış tahminden sonra **Too many attempts. Unlocking is paused for 15 minutes - ask the sender for the password rather than guessing.** görünür. Tam süreyi bekleyin veya doğru parolayı alın.

**This upload request can no longer accept files.** bağlantı oluşturulduktan sonra hedefin tam kilitlendiğini belirtir. Alan kota hatasında sahip yer açmalı veya alan kapasitesini değiştirmelidir. Tarayıcı değiştirmek veya sürekli denemek iki nedeni de çözmez.

**The connection dropped. Nothing was saved.** o hatalı deneme için geçerlidir. Bağlantı düzelince deneyin. **Upload session is no longer active - start the upload again** bildiren çok parçalı oturum süremez. Yeni oturum için dosyayı yeniden seçin. **Failed to finalize upload in storage** ve **Failed to record file**, hizmet düzeldikten sonra yeni deneme gerektirir.

## Platform ve politika notları

Yükleyen masaüstü veya telefonda genel tarayıcı sayfasını kullanır. Fare veya benzeri işaretleme aygıtı kullanılan cihazlarda **Browse files**, **Choose a folder**; dokunmatik cihazlarda **Photo library**, **Take a photo**, **Browse files** gösterilir. Sahip sınırları ve hedefi dosya.dev web uygulamasında yönetir. Masaüstü ve mobil uygulamalar hedef değiştirme seçeneği sunmaz.

Yükleme erişiminde ayrı alıcı rolü veya ücretli plan şartı yoktur. Yükleme, alan sahibinin depolama kotası ile istek süresi, parola, uzantı, bayt boyutu, dosya sayısı ve hedef kilidi kurallarına tabidir. Reddedilen/iptal edilen deneme ayrılmış istek yuvasını serbest bırakır. Tamamlanan yükleme bir yuva kullanır.

## Beklenen sonuç

Yalnızca başarısız öğe tekrarlanır, ilerlemesi tamamlanır. Son alındı kabul edilen baytı ve zamanı tanımlar. Sahip yeni dosyayı bir kez görür, önceki başarılı yüklemeler değişmez.

## Sorun giderme

**Yeniden deneme uzantı veya boyut hatasını tekrarlıyor.** Dosya güncel kurala hâlâ aykırıdır. İzinli dosya seçin veya sahibinden **İzin verilen uzantılar** ya da **En büyük dosya boyutu (MB)** değiştirmesini isteyin. Uzantıyı değiştirmek gerçek içeriği değiştirmez.

**Sayfa tüm yuvalar dolu diyor.** Sahip **Dosya sayısı sınırı** artırmalı, izinli akışla uygun eski yüklemeyi kaldırmalı veya yeni istek açmalıdır. Yeniden deneme bölünmez yuva sınırını aşamaz.

**Sahip alındı sonrası dosyayı bulamıyor.** Referans, ad, bayt ve zamanı verin. Sahip hemen tekrar yükletmek yerine güncel hedefi, görünürlük kapsamını ve çöp kutusunu incelemelidir.

**İptal edilen öğe tekrar hazır görünüyor.** İptal dosyayı yeni denemeye hazırlar. Eksik oturumu bırakmak için **Discard** kullanın veya arayüz sunuyorsa listeden kaldırın.

## İlgili rehberler

- [Dosya isteği oluşturun](/sharing/file-request)
- [Dosya isteğini yönetin](/sharing/manage-file-request)