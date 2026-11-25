---
{
  "articleId": "hc-api-key-scopes",
  "locale": "tr",
  "revision": 3,
  "title": "API anahtarı için okuma, yükleme veya tam erişim izni seçin",
  "summary": "İstemcinin işlemine göre Salt okunur, Yalnızca yükleme veya Tam erişim seçin. İzinli isteğin çalıştığını ve kapsam dışı isteğin reddedildiğini doğrulayın.",
  "category": "developers",
  "articleSlug": "api-key-scopes",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-15 tarihinde apps/web/src/lib/api-keys.ts, apps/api/src/lib/access/rest-scope.ts, apps/api/src/lib/access/rest-scope.unit.test.ts ve apps/api/src/middleware.ts üzerinden yerel inceleme yapıldı. Üretim durumu: yenilenen izin örnekleri canlı hizmette henüz doğrulanmadı.",
  "related": [
    "hc-api-key",
    "hc-api-key-folder",
    "hc-api-key-protocols"
  ],
  "keywords": [
    "API anahtarı izin kapsamı",
    "okuma anahtarı",
    "yükleme anahtarı",
    "tam erişim",
    "en az izin",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "acbb72215dd340b24f9550bce9dce558fc301893ceddf207175b545fbf7f1bd5"
}
---
dosya.dev izinleri kademeli değildir. Ayrı işlem sınıflarıdır. **Yalnızca yükleme** okuma izni içermez. Protokolü etkinleştirmek eksik işlem iznini vermez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-scopes-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-key-scopes-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-key-scopes-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-scopes-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-key-scopes-workflow-map-2026-10-14.webp" alt="Dört panelde Salt okunur, Yalnızca yükleme ve Tam erişim karşılaştırılır. İstemci yöntemleri bir sınıfa eşlenir. İzinli istek sınanır, kapsam dışı işlemin reddedildiği doğrulanır." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dört panelde Salt okunur, Yalnızca yükleme ve Tam erişim karşılaştırılır. İstemci yöntemleri bir sınıfa eşlenir. İzinli istek sınanır, kapsam dışı işlemin reddedildiği doğrulanır. <a class="workflow-map-full" href="/screenshots/api-key-scopes-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-key-scopes-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-key-scopes-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## İzin modeli

**Salt okunur** anahtar dosyaları listeler ve indirir. **Yalnızca yükleme** anahtarı yükleme işlemlerini yürütür, hedef klasör oluşturabilir. Mevcut veriyi listeleyemez veya silemez. **Tam erişim** okuma, yükleme, taşıma, silme ve diğer yönetim değişikliklerini kapsar. Üye rolü ve kısıtlamalar yine geçerlidir.

REST için GET, HEAD ve OPTIONS normalde okuma ister. Tüm `/api/upload/*` yolları ve `POST /api/folders` yazma ister. Sınıflandırılmamış değişiklikler Tam erişim gerektiren işlem sayılır. Bu izin yoksa reddedilir.

## Adımlar

1. Doğrulama ve temizlik istekleri dahil istemcinin çağıracağı uç noktaları ve yöntemleri tam olarak yazın.
2. Tüm iş listeleme veya indirmeyse **Salt okunur** seçin. İş yalnızca veri alıyorsa ve doğrulama başka yerde yapılabiliyorsa **Yalnızca yükleme** seçin.
3. Yalnızca akış yeniden adlandırma, taşıma, paylaşma, silme ya da okuma ile kısıtlı yazma işlemlerini birlikte gerektiriyorsa **Tam erişim** seçin.
4. Protokol, çalışma alanı, kaynak, kullanım ve geçerlilik süresi kısıtlamalarını ekleyin. Bunlar işlem izninin yerine geçmez.
5. Anahtarı oluşturup hedeflenen bir isteği çalıştırın. Durum ve çıktı, seçilen işlemin çalıştığını kanıtlasın.
6. Sınıf dışındaki zararsız bir isteği çalıştırın ve `This credential's scope is '<scope>' and cannot perform METHOD /path` yanıtını doğrulayın.

## Yüklemede önemli ayrıntı

Yalnızca yükleme kartında **Yeni dosya ekler. Mevcut dosyaları okuyamaz veya silemez.** yazar. Yükleme uç noktası, aynı adlı mevcut hedefi yeni sürüm olarak kullanabilir. Entegrasyonun mevcut dosyanın sürüm geçmişini hiç değiştirmemesi gerekiyorsa benzersiz dosya adı kullanın.

Gerçek erişim; izin, seçilen protokol, çalışma alanı veya klasör sınırı, mevcut rol, IP ve zaman koşulları, kullanım sınırları, plan kuralları ve içerik kilitlerinin ortak sınırıdır. Tam erişim bunların hiçbirini atlatmaz.

Anahtarlar oluşturulduktan sonra düzenlenemez. Üretimdeki erişimi daraltmak veya genişletmek için mevcut ayarları çoğaltıp yeni gizli anahtar oluşturun. İstemciyi yeni anahtara geçirin. Doğruladıktan sonra eski anahtarı geçersiz kılın.

## Beklenen sonuç

Seçilen anahtar gereken işlem sınıfını çalıştırır. Bilerek kapsam dışında gönderilen istek, kapsamı belirten ret yanıtını alır. Kısıtlamaların hiçbiri ek erişim izni vermez.

<figure class="help-screenshot"><a href="/screenshots/api-key-permission-2026-10-10.webp"><img src="/screenshots/api-key-permission-2026-10-10.webp" alt="En az izinli erişim için okuma, yükleme ve tam erişim seçeneklerini gösteren dosya.dev API anahtarı adımı." width="582" height="666" loading="lazy" decoding="async" /></a><figcaption>En dar izni seçip sınırın iki tarafını da doğrulayın. <a href="/screenshots/api-key-permission-2026-10-10.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## İlgili rehberler

- [API anahtarı oluşturun ve yönetin](/developers/api-key)
- [Anahtarı bir klasörle sınırlama](/developers/api-key-folder-access)
- [Protokolleri sınırlama](/developers/api-key-protocols)
