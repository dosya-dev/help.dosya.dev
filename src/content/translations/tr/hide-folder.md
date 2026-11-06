---
{
  "articleId": "hc-hide-folder",
  "locale": "tr",
  "revision": 1,
  "title": "Klasörü seçili rollerden gizleyin",
  "summary": "Klasörü herkesten, seçili kişilerden veya rollerden gizleyin. Devralınan görünürlüğü, izinleri, hedef sınırlarını ve geri açmayı anlayın.",
  "category": "files",
  "articleSlug": "hide-folder",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/components/hide-modal.tsx, apps/api/src/pages/api/folders/[id]/hide.ts, apps/api/src/lib/hidden/decide.ts ve apps/api/src/lib/hidden/rest-gate.ts ile yerelde kaynak incelendi. Üretim denenmedi; revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-lock-hide",
    "hc-workspace-policies"
  ],
  "keywords": [
    "klasör gizleme",
    "dosya ve klasör koruması",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "8dc162bded539959b803e96ba2c7e150bb61a7b114360192e8fde761801b281d"
}
---
Gizlemek, klasörü ve alt öğelerini kimin bulacağını değiştirir. Kilitlemeden ayrıdır. Parola oluşturulmaz; kendisinden gizlenmeyen kişi kullanabilir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/hide-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/hide-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/hide-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/hide-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/hide-folder-workflow-map-2026-10-14.webp" alt="Gizle: klasör, rol seçici, üyeyle doğrulama ve yenilemeyle açık tema dört adımlı haritası." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Harita, Gizle: klasör işlemini, rol seçimini, izinli üye testini ve değişiklikten sonra yeniden açmayı görünür gösterir. <a class="workflow-map-full" href="/screenshots/hide-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/hide-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/hide-folder-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Mevcut modlar**

**Gizle: klasör** iletişim kutusu **Görünür**, **Herkesten gizli**, **Belirli üyelerden gizli** ve **Belirli rollerden gizli** sunar. Hedefli modlar en fazla 200 kişi/rol kabul eder. Kendiniz ve rolünüz seçilemez; mevcut kimliğinizden bilerek gizleyemezsiniz. **Dosya ve klasörleri gizle** izni gerekir; yoksa API **You don't have permission to hide folders** döndürür.

## Adımlar

1. **Dosyalar** bölümünde tam yolu doğrulayın. Görünürlüğü kaybedecek kişi/rolleri listeleyin. Kural alt öğelere devralınır.
2. Menüden gizlemeyi seçin. İhtiyacı karşılayan en dar modu seçin.
3. Hedefli modda en az bir kişi/rol seçin. Boşsa web **En az bir üye seçin.** veya **En az bir rol seçin.**; API **You must select at least one user** veya **You must select at least one role** diyebilir.
4. **Uygula** düğmesine basın. Hedef klasör olsa da başarı **Dosya gizlendi** ve **Bu dosya artık gizli.** der.
5. Etkilenen ve etkilenmeyen birer üyeyle oturum açın. **Dosyalar**, arama, harita ve doğrudan klasör gezinmesini yenileyip ikisini doğrulayın.

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="Gizlemeden ayrı Kilitsiz, Salt görüntüleme ve Parola seçenekleriyle dosya.dev kilit iletişim kutusu." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Görseldeki kilit farklı denetimdir. Gizlemek bulunabilirliği değiştirir; kilit seçenekleri erişilebilir içeriğin kullanımını yönetir. <a href="/screenshots/file-lock-modes-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Görünürlük ve geri açma**

Etkilenen üye açıklama yerine **Folder not found** görebilir; gizli ad açıklanmaz. Ayrıcalıklı gizli öğe izni olanlar içeriği görür. Görmeye devam eden herkes için kilit, atanmış kök ve rol kuralları bağımsız geçerlidir.

Gizleme geri alınabilir. İzinli kişi kutuyu açıp **Görünür** seçsin, uygulasın; üye yenilesin. Çöp kutusuna taşınmaz veya bayt silinmez. Çok geniş kural bütün alt ağacı uygun üyelerin liste/gezinmesinden hemen kaldırabilir.

## Beklenen sonuç

Klasör ve alt öğeleri yalnızca seçili kitleden kaybolur; izinlilere görünür kalır. Mod Görünür yapılıp istemciler yenilenince döner.

## İlgili kılavuzlar

- [Dosyaları kilitleyin ve gizleyin](/files/lock-and-hide)
- [Çalışma alanı ilkeleri](/workspaces/policies)
