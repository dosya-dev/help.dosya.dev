---
{
  "articleId": "hc-unhide-item",
  "locale": "tr",
  "revision": 1,
  "title": "Gizli öğeyi yeniden görünür yapın",
  "summary": "Gizli dosya veya klasörde Görünür seçin, diğer erişim kontrollerini koruyun ve üst klasörün öğeyi hâlâ gizleyip gizlemediğini test edin.",
  "category": "files",
  "articleSlug": "unhide-item",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/files.tsx, apps/web/src/components/hide-modal.tsx, apps/api/src/pages/api/files/[id]/hide.ts, apps/api/src/pages/api/folders/[id]/hide.ts, apps/api/src/lib/hidden/decide.ts, apps/api/src/lib/hidden/rest-gate.ts ve apps/api/src/lib/repo/types.ts incelendi. Gizlemeyi kaldır/Görünür/Uygula etiketleri, hide_files izni, hatalar ve bildirimler, kuralların tek işlemde temizlenmesi, 200 hedef sınırı, ayrıcalıklı görünürlük ve üst klasör gizlemesi doğrulandı. Yalnız yerel kaynaklar ve odaklı testler kullanıldı; üretimde görünürlük kuralı değiştirilmedi.",
  "related": [
    "hc-lock-hide",
    "hc-workspace-policies"
  ],
  "keywords": [
    "gizlemeyi kaldırma",
    "dosya ve klasör kısıtları",
    "dosya.dev yardım",
    "bulut depolama",
    "dosya yönetimi"
  ],
  "sourceRevision": 6,
  "sourceHash": "349ab1cce50d273cc527dc44b6b838ed4d404e0f5bb0e9e6de8a86e40ca027e0"
}
---
Gizlemeyi kaldırmak seçili öğenin kendi gizleme modunu ve hedef kurallarını temizler. Çalışma alanı üyeliği vermez, kök klasörle sınırlı üyenin ağacını genişletmez, kilidi kaldırmaz ve gizli üst klasörü aşmaz.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/unhide-item-workflow-map-2026-10-14.webp" data-light-href="/screenshots/unhide-item-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/unhide-item-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/unhide-item-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/unhide-item-workflow-map-2026-10-14.webp" alt="Öğe menüsü, Görünür seçimi, Uygula düğmesi ve etkilenen üyenin ayrı görünürlük testini gösteren akış." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Öğenin kendi gizleme kuralını **Görünür** ile temizleyin, ardından gerçekten dışlanmış hesapla sonucu doğrulayın. <a class="workflow-map-full" href="/screenshots/unhide-item-workflow-map-2026-10-14.webp" data-light-href="/screenshots/unhide-item-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/unhide-item-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. **Dosya ve klasörleri gizle** izni olan rolle oturum açın. Bu izin ayrıcalıklı görünürlüğü de sağlar; bu izne sahip kişi, normal üyelerin göremediği gizli öğeleri görür.
2. **Dosyalar** bölümünde gizli dosya veya klasöre sağ tıklayıp **Gizlemeyi kaldır** seçeneğini seçin. Aynı görünürlük düzenleyicisi iki yönü de işlediğinden başlık **Gizle: dosya** veya **Gizle: klasör** kalır.
3. Değiştirmeden etkin seçimi inceleyin: **Herkesten gizli**, **Belirli üyelerden gizli** veya **Belirli rollerden gizli**. Üye ve rol modlarında mevcut hedefler görünür.
4. Açıklaması **Herkes görebilir** olan **Görünür** seçimini yapıp **Uygula** düğmesine basın. Sunucu aynı işlemde `hidden_mode: none` yazar, gizli bayrağını ve kimin/ne zaman ayarladığını temizler, öğenin kayıtlı hedef kurallarını kaldırır.
5. Başarı bildirimini bekleyin. Hedef klasör olsa da güncel web metni **Dosya gösterildi** ve **Bu dosya artık herkese görünür.** der. Bu, öğe türü değişimi değil görünürlük güncellemesinin onayıdır.
6. Önceden etkilenen üye olarak öğenin bulunduğu klasörü yenileyin. Satırın yalnız normal çalışma alanı, rol ve klasör erişimi de varsa göründüğünü doğrulayın.

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="Görünürlük kurallarını ayrı Kilitsiz, Salt görüntüleme ve Parola kontrollerinden ayıran dosya.dev erişim başvurusu." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Görünürlük ve kilit modları ayrıdır. Gizlemeyi kaldırmak mevcut **Salt görüntüleme** veya **Parola** kilidini değiştirmez. <a href="/screenshots/file-lock-modes-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Satır hâlâ yoksa tüm üst klasörleri inceleyin. Öğenin kendi modu **Görünür** olsa bile bir üst klasörün gizleme kuralı onu filtreler. Test üyeliğinin başka kökle sınırlı olmadığını ve rolünde **Dosyalara erişim** bulunduğunu da doğrulayın.

**Dosya ve klasörleri gizle** izni yoksa API dosya için `You don't have permission to hide files`, klasör için `You don't have permission to hide folders` döndürür. İstekte bulunandan gizli hedef, izin bilgisi açıklanmadan önce bilerek `File not found` veya `Folder not found` olarak bildirilir. `Access denied`, hesabın çalışma alanı üyesi olmadığını belirtir.

Hedefli kuralı kaldırmak yerine düzenliyorsanız arayüz en az bir üye/rol ister; kendinizden veya kendi rolünüzden gizlemeyi devre dışı bırakır. API iletileri `You must select at least one user` ve `You must select at least one role` olur; kayıt katmanı en fazla 200 hedef tutar. Tam görünür yapmak yerine kuralı daraltacaksanız bu sınırlar önemlidir.

Yeni gizleme modu uygulanarak işlem tersine çevrilebilir. Ancak kaldırılan kuralın dışladığı, diğer izinleri olan her üye görünürlüğü hemen kazanır. Özellikle alt öğelerinin görünürlüğünü belirleyen klasörde **Uygula** düğmesine basmadan hedef kitleyi doğrulayın.

## Beklenen sonuç

Seçili öğenin doğrudan gizleme kuralı ve eski hedefleri kaldırılır; uygun üyeler yenileyince listeleyebilir. Üst klasör gizlemesi, kilit, üyelik sınırı ve rol kısıtları geçerli kalır.

## İlgili kılavuzlar

- [Dosyaları kilitleme ve gizleme](/files/lock-and-hide)
- [Çalışma alanı ilkeleri](/workspaces/policies)
