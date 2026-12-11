---
{
  "articleId": "hc-api-key-scopes",
  "locale": "tr",
  "revision": 4,
  "title": "API anahtarı için okuma, yükleme, yedekleme veya tam erişim izni seçin",
  "summary": "İstemcinin ihtiyaç duyduğu işlemlere göre Salt okunur, Yalnızca yükleme, Yedekleme veya Tam erişim seçin. İzinli isteğin çalıştığını ve kapsam dışı isteğin reddedildiğini doğrulayın.",
  "category": "developers",
  "articleSlug": "api-key-scopes",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "2026-12-11 tarihinde apps/web/src/lib/api-keys.ts, apps/api/src/lib/access/rest-scope.ts, apps/api/src/lib/access/rest-scope.backup.unit.test.ts, apps/api/src/lib/access/create-only.ts ve apps/api/src/middleware.ts üzerinden yerel inceleme yapıldı. Üretim durumu: Yedekleme izni ve Yalnızca yükleme anahtarının aynı adlı yüklemeleri reddetmesi canlıdadır. Bu revizyon için örnekler canlı hizmette çalıştırılmadı.",
  "related": [
    "hc-api-key",
    "hc-api-key-backup",
    "hc-api-key-folder",
    "hc-api-key-protocols"
  ],
  "keywords": [
    "API anahtarı izin kapsamı",
    "okuma anahtarı",
    "yükleme anahtarı",
    "yedekleme anahtarı",
    "tam erişim",
    "en az izin",
    "bulut depolama"
  ],
  "sourceRevision": 7,
  "sourceHash": "c3d7b0d96358c5234f7033561264ef4cd66d724726768f3804c8af56b6cda33d"
}
---
dosya.dev izinleri kademeli değildir. Ayrı işlem sınıflarıdır. **Yalnızca yükleme** okuma izni içermez. **Yedekleme** okuma ve yeni sürüm eklemeyi kapsar, ancak hiçbir şeyi kaldıramaz. Protokolü etkinleştirmek eksik işlem iznini vermez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-scopes-workflow-map-2026-12-11.webp" data-light-href="/screenshots/api-key-scopes-workflow-map-2026-12-11.webp" data-dark-href="/screenshots/api-key-scopes-workflow-map-2026-12-11-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-scopes-workflow-map-2026-12-11-dark.webp" type="image/webp" /><img src="/screenshots/api-key-scopes-workflow-map-2026-12-11.webp" alt="Dört panelde dört izin karşılaştırılır. Kaldırma ve paylaşma için Tam erişim ayrılır. İzinli istek sınanır, kapsam dışı işlemin reddedildiği doğrulanır." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dört panelde Salt okunur, Yalnızca yükleme, Yedekleme ve Tam erişim karşılaştırılır. Kaldırma ve paylaşma için Tam erişim ayrılır. İzinli istek sınanır, kapsam dışı işlemin reddedildiği doğrulanır. <a class="workflow-map-full" href="/screenshots/api-key-scopes-workflow-map-2026-12-11.webp" data-light-href="/screenshots/api-key-scopes-workflow-map-2026-12-11.webp" data-dark-href="/screenshots/api-key-scopes-workflow-map-2026-12-11-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## İzin modeli

**Salt okunur** anahtar dosyaları listeler ve indirir. **Yalnızca yükleme** anahtarı yükleme işlemlerini yürütür, hedef klasör oluşturabilir. Mevcut veriyi listeleyemez, zaten var olan bir dosyayı da değiştiremez. **Yedekleme** ikisini birleştirir ve mevcut bir dosyaya yeni sürüm de ekleyebilir. Silme, çöp kutusuna taşıma, yeniden adlandırma, taşıma, kopyalama, paylaşma ya da üye, anahtar veya ayar yönetimi yapamaz. **Tam erişim** üye rolünün izin verdiği her işlemi kapsar. Anahtarın kısıtlamaları yine geçerlidir.

REST için GET, HEAD ve OPTIONS normalde okuma ister. Tüm `/api/upload/*` yolları ve `POST /api/folders` yazma ister. `dosya sync` ve `dosya upload --skip-existing` komutlarının kullandığı senkronizasyon yolları (`/api/sync/manifest`, `/api/sync/commit`, `/api/folders/batch` ve `/api/sync/chunks/*`) okuma ve yazmayı birlikte ister. Bu ikisine yalnızca Yedekleme ve Tam erişim sahiptir. Sınıflandırılmamış değişiklikler Tam erişim gerektiren işlem sayılır. Bu izin yoksa reddedilir.

## Adımlar

1. Doğrulama ve temizlik istekleri dahil istemcinin çağıracağı uç noktaları ve yöntemleri tam olarak yazın.
2. Tüm iş listeleme veya indirmeyse **Salt okunur** seçin. İş yalnızca yeni dosya ekliyorsa ve doğrulama başka yerde yapılıyorsa **Yalnızca yükleme** seçin. Gözetimsiz bir iş yükleme yapıyor, değişen dosyaları sürüm olarak yeniden gönderiyor ve sonucu kendisi kontrol ediyorsa **Yedekleme** seçin.
3. Yalnızca akış yeniden adlandırma, taşıma, paylaşma, silme veya çalışma alanını yönetme gerektiriyorsa **Tam erişim** seçin.
4. Protokol, çalışma alanı, kaynak, kullanım ve geçerlilik süresi kısıtlamalarını ekleyin. Bunlar işlem izninin yerine geçmez.
5. Anahtarı oluşturup hedeflenen bir isteği çalıştırın. Durum ve çıktı, seçilen işlemin çalıştığını kanıtlasın.
6. Sınıf dışındaki zararsız bir isteği çalıştırın ve `This credential's scope is '<scope>' and cannot perform METHOD /path` yanıtını doğrulayın.

## Yüklemede önemli ayrıntı

Yalnızca yükleme kartında **Yeni dosya ekler. Mevcut dosyaları okuyamaz veya silemez.** yazar. Canlı bir dosyayı hedefleyen yükleme, ister kimliğiyle ister klasörde zaten bulunan bir adla gelsin, `This API key can only upload new files; it cannot replace an existing file.` mesajıyla reddedilir. Çöp kutusundaki dosya sayılmaz. Bu durumda yükleme onun yanında yeni bir dosya olur.

Yedekleme kartında **Okur, yükler ve yeni sürüm ekler. Silemez, yeniden adlandıramaz, taşıyamaz veya paylaşamaz.** yazar. Aynı yükleme Yedekleme anahtarıyla yapılınca yeni sürüm olur. Önceki baytlar dosyanın sürüm geçmişinde kalır. Her çalışma alanı dosya başına sınırlı sayıda sürüm tutar. Bu yüzden aynı dosya çok kez yeniden yüklenirse en eski sürümü zamanla geçmişten düşer.

Gerçek erişim; izin, seçilen protokol, çalışma alanı veya klasör sınırı, mevcut rol, IP ve zaman koşulları, kullanım sınırları, plan kuralları ve içerik kilitlerinin ortak sınırıdır. Tam erişim bunların hiçbirini atlatmaz.

Anahtarlar oluşturulduktan sonra düzenlenemez. Üretimdeki erişimi daraltmak veya genişletmek için mevcut ayarları çoğaltıp yeni gizli anahtar oluşturun. İstemciyi yeni anahtara geçirin. Doğruladıktan sonra eski anahtarı geçersiz kılın.

## Beklenen sonuç

Seçilen anahtar gereken işlem sınıfını çalıştırır. Bilerek kapsam dışında gönderilen istek, kapsamı belirten ret yanıtını alır. Kısıtlamaların hiçbiri ek erişim izni vermez.

<figure class="help-screenshot"><a href="/screenshots/api-key-permission-2026-12-11.webp"><img src="/screenshots/api-key-permission-2026-12-11.webp" alt="En az izinli erişim için Salt okunur, Yalnızca yükleme, Yedekleme ve Tam erişim seçeneklerini gösteren dosya.dev API anahtarı adımı." width="580" height="737" loading="lazy" decoding="async" /></a><figcaption>En dar izni seçip sınırın iki tarafını da doğrulayın. <a href="/screenshots/api-key-permission-2026-12-11.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## İlgili rehberler

- [API anahtarı oluşturun ve yönetin](/developers/api-key)
- [Yedekleme API anahtarı oluşturun](/developers/api-key-backup)
- [Anahtarı bir klasörle sınırlama](/developers/api-key-folder-access)
- [Protokolleri sınırlama](/developers/api-key-protocols)
