---
{
  "articleId": "hc-api-verify-mutation",
  "locale": "tr",
  "revision": 1,
  "title": "Sonraki adımdan önce API değişikliğini doğrulayın",
  "summary": "Her API yazma işlemini yolun yanıtıyla ve son durumu okuyarak doğrulayın. D1 yer imlerini yalnız isteğin D1 kullanan parçalarını sıralamak için kullanın.",
  "category": "developers",
  "articleSlug": "api-verify-mutation",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-15 tarihinde apps/api/src/lib/db.ts, apps/api/src/middleware.ts, apps/api/src/pages/api/files/[id]/move.ts, apps/api/src/pages/api/files/[id]/rename.ts, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/pages/api/files/index.ts, apps/api/src/pages/api/upload/file.ts ve apps/cli/src/client.ts üzerinden yerel inceleme yapıldı. Üretim ortamında veri değişikliği yapılmadı.",
  "related": [
    "hc-api-folder-operations",
    "hc-rest-api-connect"
  ],
  "keywords": [
    "API veri değişikliği doğrulama",
    "REST API veri değişikliği güvenliği",
    "dosya.dev yardım",
    "bulut depolama API"
  ],
  "sourceRevision": 5,
  "sourceHash": "25e730b0585cbfaec42f9625f1750a922a6812103ad09b22ffc364c7ec7dbaf3"
}
---
2xx yanıtı yolun kendi kurallarına göre isteği kabul ettiğini kanıtlar. Yola özel okuma, sonraki adımın hedef durumu görebildiğini kanıtlar. dosya.dev `X-D1-Bookmark` ile D1 oturum okumalarını sıralar. Dosya içeriği bu sıra dışındaki çalışma alanı nesnesinde bulunabilir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-verify-mutation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-verify-mutation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-verify-mutation-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-verify-mutation-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-verify-mutation-help-workflow-2026-10-14.webp" alt="Dört panelde beklenen son durum belirlenir. İşlem yanıtı saklanır. Yer imleri D1 sıralamasıyla sınırlanır. Yola özel doğrulama okuması karşılaştırılır." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Şema beklenen son durumu belirlemeyi, işlem yanıtını saklamayı, `X-D1-Bookmark` kullanımını D1 sıralamasıyla sınırlamayı ve yola özel doğrulama okumasını karşılaştırmayı gösterir. <a class="workflow-map-full" href="/screenshots/api-verify-mutation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-verify-mutation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-verify-mutation-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

- Değişikliği göndermeden beklenen son durumu belirleyin: tam kimlik, üst klasör, ad, silinme durumu, sürüm veya bayt boyutu.
- Yolun tekrar davranışını bilin. Tek istekte yüklemenin tekrarlı istek anahtarı vardır. Yalın dosya DELETE isteği ikinci çağrıda kalıcı silmeye dönüşebilir.
- Durumu ve yanıt gövdesini işlem kanıtı olarak saklayın. Varsa `X-D1-Bookmark` değerini sonraki D1 okumaları için saklayın.

## Adımlar

1. Kaynağı okuyup mevcut kimliği ve durumu kaydedin. Güncelliğini yitirmiş yerel varsayımları yazma isteğine dönüşmeden reddedin.
2. Dar kapsamlı tek değişiklik gönderin. Belgelenmiş durum ve alanları doğrulayın. Örnek: taşıma/ad değiştirme için `{ "ok": true, "name": "…" }` veya yüklenen dosya yanıtı.
3. Yanıt veriyorsa `X-D1-Bookmark` alın. Sonraki istekte o isteğin D1 oturumunu sıralamak için gönderin. Çalışma alanı nesnesi için depolar arası sıralama oluşturmaz.
4. Değişikliğe özel doğrulama okumasını yapın. Taşıma/ad değiştirmeden sonra aynı kimliği alın. Çöpe taşımadan sonra silinmişler listesini sorgulayın. Yüklemeden sonra dönen dosya kimliğini alın.
5. Okumayı önceden belirlenen son durumla karşılaştırın. Eski listenin boş olması, öğenin hedef yeni durumda bulunduğunun kanıtı değildir.
6. Sonraki bağımlı işlemden önce değişiklik yanıtını ve doğrulanmış durumu kaydedin. Sonuç belirsizse güvenli olmayan yazmayı tekrarlamak yerine durup inceleyin.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="API değişikliğini doğrulamak için API ve SDK başlangıç noktaları sunan dosya.dev geliştirici genel bakışı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Geliştirici genel bakışı “Sonraki adımdan önce API değişikliğini doğrulayın” rehberinin API ve SDK başlangıç noktalarını sunar. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

İşlem yanıtı ve yola özel okuma aynı kaynağı ve kaydedilmiş durumu doğrular. Sonraki otomasyon yalnız o işlemin beklenen son durumu görününce başlar. Yer imi yalnız D1 kullanan okumada yardımcı olur.

## Sorun giderme

**Değişiklik başarılı ama okuma eski görünüyor.** Sonraki isteğin aynı kimlik ve çalışma alanını hedeflediğini doğrulayın. D1 durumu için yanıt yer imini iletin. Çalışma alanı nesnesi içeriğini yolun kendi yanıtından değerlendirin.

**Yanıt kayboldu.** Önce okuyun. Yalnız yol tekrarlı isteğin güvenliğini belgeliyorsa veya gözlenen ön durum ilk isteğin kaydedilmediğini kanıtlıyorsa tekrarlayın.

**Eski konum boş.** Hedefi veya silinmişler listesini kimlikle kontrol edin. Yokluk tek başına beklenen son durumun tamamı değildir.

## İlgili rehberler

- [Klasör işlemlerini kullanma](/developers/api-folder-operations)
- [REST API hızlı başlangıç](/developers/rest-api-quickstart)
