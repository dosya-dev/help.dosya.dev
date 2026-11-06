---
{
  "articleId": "hc-folder-restriction-inheritance",
  "locale": "tr",
  "revision": 1,
  "title": "Klasörden devralınan kısıtları anlayın",
  "summary": "Parola, salt görüntüleme, gizleme ve klasör kapsamını üstten alta izleyin. Erişimi zayıflatmadan geçerli sonucu açıklayın.",
  "category": "files",
  "articleSlug": "folder-restriction-inheritance",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/lib/lock-mode.ts, apps/web/src/components/lock-modal.tsx, apps/web/src/components/hide-modal.tsx, apps/api/src/lib/download-guard.ts, apps/api/src/lib/hidden/decide.ts, apps/api/src/lib/hidden/rest-gate.ts, apps/api/src/lib/sync/exclusions.ts, apps/api/src/lib/access/scope.ts, apps/api/src/lib/folder-lock-gate.unit.test.ts ve apps/api/src/lib/folder-lock-write-gate.unit.test.ts ile kaynak incelendi. Üst parola/salt görüntüleme etkileri, gizleme zinciri, kişisel kilit açma, senkronizasyon/paylaşım ve üyelik klasör kısıtı doğrulandı. Yalnızca yerel kaynak/test; üretim kimlikleri kullanılmadı.",
  "related": [
    "hc-lock-hide",
    "hc-workspace-policies"
  ],
  "keywords": [
    "klasör kısıtı devralma",
    "dosya ve klasör koruması",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "995d13cda9d7e1d9bc55dfd3398725b60b8f3efd0d9bac4925ce6fbffe11a340"
}
---
Alt öğenin kendi rozeti geçerli erişimin yalnızca bir parçasıdır. Öğenin kendisi, tüm üst klasörler, isteyen üyenin rolü ve üyelik klasör sınırı değerlendirilir. Önce alt öğeyi değiştirmek yerine yolu yukarıdan aşağı inceleyin.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/folder-restriction-inheritance-workflow-map-2026-10-14.webp" data-light-href="/screenshots/folder-restriction-inheritance-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/folder-restriction-inheritance-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/folder-restriction-inheritance-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/folder-restriction-inheritance-workflow-map-2026-10-14.webp" alt="Alt dosyayı gizleme, salt görüntüleme/parolalı üst, üye kapsamı ve son erişimden izleyen kısıt devralma haritası." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Altın kendi **Kilitsiz** veya **Görünür** durumunu gerçek erişim saymadan tam klasör zincirini ve görüntüleyenin kimliğini değerlendirin. <a class="workflow-map-full" href="/screenshots/folder-restriction-inheritance-workflow-map-2026-10-14.webp" data-light-href="/screenshots/folder-restriction-inheritance-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/folder-restriction-inheritance-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Üyeyi, çalışma alanını ve tam yolu kaydedin. Açma belirteci ve kişiye özel gizleme kimliğe bağlıdır; o üyeyle test edin.
2. Atanmış kökü kontrol edin. Sınırlandırılmış üye yalnızca kökü ve altını kullanır. Parola bu ağacın üstüne/yanına erişim vermez.
3. Kökten alta her klasörü inceleyin. Kilit iletişim kutusu seçili klasörde **Kilitsiz**, **Salt görüntüleme** ve **Parola** sunar.
4. **Parola** kilitli üst klasörü açıp klasör parolasını gönderin. Doğru değer o üyeye bir saat erişim verir. İş arkadaşının belirteci geçmez; genel paylaşım üyeninkini ödünç almaz.
5. **Salt görüntüleme** için gezinme/önizleme çalışıp ek indirme reddedilsin. Web önizlemesi salt görüntülemeye bilerek izin verse de senkronizasyon salt görüntüleme/parolalı alt ağaçları dışlar.
6. **Dosya ve klasörleri gizle** izniyle gizliliği inceleyin. Öğenin **Görünür** seçimi gizli üst klasörün kısıtını aşmaz. Herkesten, seçili kişi/rolden gizleme alt zincire uygulanır.
7. Gerçek işlemi yeniden test edin: liste, önizleme, indirme, yükleme, taşıma, silme, paylaşım veya senkronizasyon. Bunlar farklı koşullar kullanır. Başarılı önizleme, indirme veya veri değişikliğinin de başarılı olması gerektiğini kanıtlamaz.

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="Üst klasörün Kilitsiz, Salt görüntüleme veya Parola durumunu incelemek için dosya.dev kilit seçenekleri." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Üstün modu alt satırdan daha sıkı olabilir. Kontrol eden sınırı bulmak için yol hiyerarşisini kullanın. <a href="/screenshots/file-lock-modes-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Parolalı üst klasör, o görüntüleyen açana kadar yeni dosya/alt klasör eklenmesini engeller. Alt öğelerde normal üstveri işlemlerini, indirme, kopyalama, taşıma ve silmeyi de engeller. Paylaşım oluşturma/erişim tam kilidi kişisel belirteçleri tanımadan değerlendirir. Klasöre geçici erişen üye, kısıtı aşan bir erişim yolu yayımlayamaz.

Salt görüntüleme daha dardır. İndirilen baytları engeller; desteklenen önizleme/gezinmeyi açık bırakır. Parola uç noktası kullanmaz. Üst **Salt görüntüleme** kaldıkça alt öğeyi **Kilitsiz** yapmak indirmeyi geri getirmez.

Gizleme kuralları görünürlük filtresidir; parola sorusu değildir. **Dosya ve klasörleri gizle** izni olmayan üye, kendi kişi/rol/herkes kuralı öğede veya üstte geçerliyse bulunamadı davranışı görür. Bu izne sahip kişi gizli içeriği görüp ayarlayabilir. Hedef deneyimini ayrıcalıksız hesapla test edin. Her kişi/rol gizleme ayarı en fazla 200 kayıtlı hedef kabul eder.

Kilit kalkınca/değişince senkronizasyon anlık görüntü önbelleği geçersiz kılınır. Sonraki istemciler alt ağacı yeniden değerlendirebilir; normal yenileme döngüsü gerekebilir. Gizleme kuralını kaldırmak çalışma alanı görünürlüğünü geçersiz kılar. Kalan üst klasör kuralı alt öğeyi gizlemeye devam eder.

Hassas içeriği köke taşımak ayrıca onaylı değilse devralınan reddi böyle çözmeyin. Kontrol eden üst kuralı kaldırın/değiştirin veya doğru rol/kapsamı verin. Etkilenen kimlikle tekrar test edin.

## Beklenen sonuç

Alt öğenin gözlenen davranışı, denenen işlemdeki en sıkı geçerli üst/kimlik kuralına uyar. Bilinçli üst değişikliğinde yalnızca o denetim kalkar. Diğer izin, gizleme ve klasör kısıtları geçerlidir.

## İlgili kılavuzlar

- [Dosyaları kilitleyin ve gizleyin](/files/lock-and-hide)
- [Çalışma alanı ilkeleri](/workspaces/policies)
