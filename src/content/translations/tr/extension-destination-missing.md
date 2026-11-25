---
{
  "articleId": "hc-extension-destination-missing",
  "locale": "tr",
  "revision": 2,
  "title": "Uzantının kayıt hedefi bulunamıyorsa sorunu giderin",
  "summary": "Kuyruktaki kayıtları kaybetmeden çalışma alanı erişimini, gizli klasör kurallarını ve bir saatlik önbelleği kontrol ederek uygun hedefi bulun.",
  "category": "extension",
  "articleSlug": "extension-destination-missing",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/extension/src/entrypoints/popup/state.ts, apps/extension/src/entrypoints/popup/components/FolderPicker.tsx, apps/extension/src/lib/store/prefs.ts, apps/extension/src/lib/auth/sign-in.ts, apps/extension/src/lib/api/routes.ts, apps/api/src/pages/api/folders/tree.ts üzerinden 2026-10-14 tarihinde yerelde kaynak kodu incelendi. “Eksik uzantı hedefini kurtarın” için üretim davranışı denenmedi. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-extension-reconnect",
    "hc-extension-permissions"
  ],
  "keywords": [
    "uzantı hedef eksik",
    "tarayıcı uzantısı sorun giderme ayrıntıları",
    "dosya.dev yardım",
    "tarayıcı dosya yükleme"
  ],
  "sourceRevision": 5,
  "sourceHash": "aad889d7ce0322fdf8f168e03656eafde9efc9947f282ffa7212ddfa5f777d2a"
}
---
Eksik hedef seçili çalışma alanından, klasör görünürlüğünden, rol izinlerinden veya uzantının bir saatlik klasör önbelleğinden kaynaklanabilir. Seçicide elle yenileme kontrolü yoktur.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-destination-missing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-destination-missing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-destination-missing-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-destination-missing-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-destination-missing-help-workflow-2026-10-14.webp" alt="Dört panel: seçici çalışma alanını doğrulama, izinli klasörleri arama, bir saatlik önbelleği hesaba katma ve kurtarılan hedefi test etme." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Çalışma alanı ve klasör görünürlüğünü izleyin. Önbelleği hesaba katın. Kurtarılan hedefte zararsız bir kaydı doğrulayın. <a class="workflow-map-full" href="/screenshots/extension-destination-missing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-destination-missing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-destination-missing-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. **Saving to** altındaki hedef satırını açın. **Choose a folder** penceresindeki çalışma alanını doğrulayın.
2. Birden fazla uygun alan varsa amaçlananı seçin. Uzantı şifreli hedefleri dışladığından Vault çalışma alanları bilerek sunulmaz.
3. **Search folders** alanına tam klasör adını girin. Klasörle sınırlı üye yalnızca atanmış klasör alt ağacını görür. Gizli klasörler API sonucuna alınmaz.
4. Klasör hâlâ yoksa dosya.dev üzerinde aynı hesabı kontrol edin. Rolde `access_files` bulunmalı, klasör üyenin çalışma alanı sınırında görünür olmalıdır.
5. Bir saatlik yerel klasör önbelleğini hesaba katın. **Refresh** düğmesi yoktur. Süre dolunca seçiciyi kapatıp açın. Ya da uygun hedef oluşturacaksanız **New folder here** seçeneğini kullanın. Oluşturma önbellekteki ağacı geçersiz kılar.
6. Kurtarılan satırı seçip zararsız tek kayıt yapın. Özel içerikten önce tamamlanan **Recent saves** kaydının o klasörü adlandırdığını doğrulayın.

<figure class="help-screenshot"><a href="/screenshots/extension-consent-2026-10-10.webp"><img src="/screenshots/extension-consent-2026-10-10.webp" alt="Uzantının sınırlı kaydetme ve klasör izinlerini açıklayan dosya.dev uzantı yetkilendirme ekranı." width="448" height="554" loading="lazy" decoding="async" /></a><figcaption>Yetkilendirme kaydetme ve klasör oluşturmayı sağlar. Klasör görünürlüğü yine çalışma alanı üyeliğine ve erişim kurallarına bağlıdır. <a href="/screenshots/extension-consent-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Uygun klasör görünür ve **Saving to** hedefi olur. Ya da yokluğu Vault dışlaması, rol erişimi, klasör sınırı, gizleme veya bir saatlik önbellekle açıklanır.

Sırf seçiciyi yenilemek için çıkış yapmayın. Çıkış belirteçleri, hedefi, önbellekteki ve son klasörleri, engellenen kaynakları, yerel kuyruk satırlarını ve yakalama verilerini temizler. Önceden yüklenen dosyalar dosya.dev üzerinde kalır.

## İlgili kılavuzlar

- [Tarayıcı uzantısını yeniden bağlayın](/extension/extension-reconnect)
- [Uzantı izinlerini inceleyin](/extension/extension-permissions)
