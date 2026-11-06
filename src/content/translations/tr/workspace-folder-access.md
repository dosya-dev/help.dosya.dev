---
{
  "articleId": "hc-workspace-folder-access",
  "locale": "tr",
  "revision": 1,
  "title": "Çalışma alanı üyesini tek klasörle sınırlandırın",
  "summary": "Üyenin web, masaüstü senkronizasyonu, WebDAV ve S3 ağ geçidindeki erişimini seçtiğiniz klasör ve içeriğiyle sınırlayın.",
  "category": "workspaces",
  "articleSlug": "folder-access",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-12 tarihinde güncel Ekip klasör erişimi penceresi ve sunucudaki klasör kapsamı davranışı yerel web uygulaması, API ve kapsam testleriyle incelendi. Ekran görüntüsü verileri yalıtılmıştır; canlı ortamda hiçbir üye sınırlandırılmadı.",
  "related": [
    "hc-workspace-roles",
    "hc-workspace-activity",
    "hc-organize-files"
  ],
  "keywords": [
    "klasör erişimi",
    "üyeyi sınırlandırma",
    "klasör sınırı",
    "ekip erişimi",
    "WebDAV klasörü",
    "S3 klasörü"
  ],
  "sourceRevision": 1,
  "sourceHash": "4cbd2afa26302658b79c1bd03fa0c72f0feb90e1f4552e53783f43bb71f7d1a7"
}
---
Klasör kısıtı, üyeyi seçilen tek klasör ve altındaki tüm içerikle sınırlar. Çalışma alanının bir dalında çalışması, kalan dosya ağacını görmemesi gereken müşteri, yüklenici veya proje ekibi için kullanın.

Bu ayar üyenin rolüyle birlikte uygulanır. Rol, izin verilen işlemleri; klasör kısıtı ise görülebilen kapsamı belirler.

## Başlamadan önce

- Doğru çalışma alanını seçip **Ekip** bölümünü açın.
- **Rolleri yönet** izniniz olmalıdır.
- Hedef, çalışma alanı sahibi olmayan başka bir üye olmalıdır. Kendinizi veya çalışma alanı sahibini sınırlandıramazsınız.
- Önce hedef klasörü oluşturup düzenleyin. Klasör aynı çalışma alanına ait olmalı ve çöp kutusunda bulunmamalıdır.
- Erişimi sınırlandırmadan önce üyenin rolünü inceleyin. Klasör kısıtı yükleme, indirme, paylaşım veya silme izni eklemez.
- Kapsam dışındaki sayfalar kullanılamayacağından değişikliği uygulamadan önce üyeye haber verin.

## Adımlar: üyeyi bir klasörle sınırlandırın

1. **Ekip** bölümünü açıp **Üyeler** altında üyeyi bulun.
2. Üye satırının sağındaki denetimlerden, ipucu **Klasör erişimini ayarla** olan klasör düğmesini seçin.
3. **Klasör erişimi** penceresinde **Klasör seç…** seçeneğini seçin.
4. Çalışma alanı ağacına göz atın. Üyenin göreceği en üst klasörü seçip doğrulayın.
5. **Bu kişi için ne değişir** açıklamasını okuyun. Seçilen kapsamın hedef projeyle eşleştiğini doğrulayın.
6. **Kaydet** seçeneğini seçin.
7. Üyenin rol sütununu denetleyin. Rolün altında **Tüm çalışma alanı** yerine seçilen klasörün adı görünür.
8. Üyeden istemcisini yenilemesini veya yeniden bağlamasını ve hedef dosyalara ulaşabildiğini doğrulamasını isteyin.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-folder-access-dialog-2026-10-12.webp">
    <img src="/screenshots/workspace-folder-access-dialog-2026-10-12.webp" alt="Maya Chen için dosya.dev klasör erişimi penceresi; klasör seçme denetimi ile web, WebDAV ve S3 ağ geçidi kapsamı açıklaması." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>**Klasör seç…** ile izin verilecek ağacın kökünü seçin. Kapsam açıklamasını okuyup kaydedin. <a href="/screenshots/workspace-folder-access-dialog-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption>
</figure>

## Üye için neler değişir?

Kısıt kaydedilince üye web uygulaması, masaüstü senkronizasyonu, WebDAV ve S3 ağ geçidinde seçilen klasörü ve alt öğelerini görür. Genel bakış, arama sonuçları ve paylaşım bağlantısı görünümleri bu ağaçla sınırlanır.

Klasörle sınırlanan üye çalışma alanı ayarlarına, Ekip sayfasına ve tüm etkinlik günlüğüne erişemez. Böylece klasör dışındaki yönetim veya denetim verileri üzerinden çalışma alanının geri kalanı görünmez.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-team-overview-2026-10-12.webp">
    <img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="dosya.dev Ekip tablosunda iki rolün altında Whole workspace, klasörle sınırlı özel rolün altında Client review yazıyor." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>Her üyenin rolünün altındaki metin, **Tüm çalışma alanı** veya erişimini sınırlandıran klasörün adıdır. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption>
</figure>

## Adımlar: kısıtı değiştirin veya kaldırın

1. **Ekip** bölümüne dönüp aynı üye için **Klasör erişimi** penceresini açın.
2. Sınırı değiştirmek için mevcut klasörü temizleyin, başka klasör seçip kaydedin.
3. Tüm çalışma alanını yeniden görünür kılmak için **Temizle** seçeneğini seçin, klasörü boş bırakıp **Kaydet** seçeneğini seçin.
4. Üye satırında yeni klasör adının veya **Tüm çalışma alanı** ifadesinin göründüğünü doğrulayın.
5. Yeni kapsamı sınamadan önce üyeden yenilemesini veya yeniden bağlanmasını isteyin.

## Beklenen sonuç

Üye, rolünün izin verdiği ölçüde seçilen klasörü ve alt öğelerini açabilir. Çalışma alanının başka yerlerindeki öğeler desteklenen web, masaüstü ve protokol görünümlerinde görünmez.

Ekip satırı kapsam sınırını gösterir. Çalışma alanı etkinlik günlüğü de sonraki incelemeler için klasör erişimi değişikliğini kaydeder.

## Sınırlar ve işleyiş

- Her üye için tek kök klasör kısıtı tanımlanabilir. Seçilen klasörün alt öğeleri de kapsama girer.
- Çalışma alanı sahibi sınırlandırılamaz.
- Kendinizi sınırlandıramazsınız; aksi halde değişikliği geri almak için gereken erişimi kaybedebilirsiniz.
- Seçilen klasör aynı çalışma alanında olmalı ve çöp kutusunda bulunmamalıdır.
- Klasör kısıtı dosyaları kopyalamaz veya taşımaz.
- Üyenin rolünde olmayan işlem izinlerini vermez.
- Seçilen klasörü taşımak, silmek veya yeniden düzenlemek üyenin erişebildiği içeriği etkileyebilir. Yapısal değişikliklerden sonra üyenin erişimini denetleyin.
- Mevcut API anahtarları ve entegrasyonlar kendi erişim bilgilerine ve koşullarına bağlı kalır. Bir üye ayarının ilgisiz tüm erişim bilgilerini değiştirdiğini varsaymayın; hedef kimliği ve kapsamı doğrulayın.

## Sorun giderme

**Klasör düğmesi yok.** **Rolleri yönet** izniniz yoktur, satır size aittir veya hedef çalışma alanı sahibidir.

**Klasör seçilemiyor.** Etkin çalışma alanına ait olduğunu ve çöp kutusunda olmadığını doğrulayın. Seçmeden önce klasörü geri yükleyin veya yeniden oluşturun.

**Üye boş bir alan görüyor.** Ekip satırının doğru klasörü gösterdiğini, klasörde silinmemiş öğeler olduğunu ve üyenin rolünde gereken sayfa ile dosya izinlerinin bulunduğunu doğrulayın.

**Üye eski sonuçları görüyor.** Web uygulamasını yenilemesini, masaüstü veya protokol istemcilerini yeniden bağlamasını isteyin. İzin ve üyelik önbelleklerinin etkin bağlantılarda güncellenmesi kısa sürebilir.

**Üye Ekip, Ayarlar veya Etkinlik bölümünü açamıyor.** Klasörle sınırlanan üyelerde bu beklenen durumdur. Bu işleri tüm çalışma alanına erişen bir yönetici yapmalıdır.

## Sık sorulan sorular

### Birbirinden bağımsız birkaç klasör seçebilir miyim?

Hayır. Ortak bir üst klasör seçin veya gereken klasörleri tek bir denetimli kökün altına alacak şekilde çalışma alanını düzenleyin.

### Sınırlandırılan üye alt klasör oluşturabilir mi?

Yalnızca rolünde gereken klasör ve yükleme izinleri varsa oluşturabilir. Oluşturduğu tüm öğeler sınırlandırılan ağacın içinde kalır.

### Kısıtı kaldırmak üyenin rolünü değiştirir mi?

Hayır. Atanan rol değişmez; kapsam yeniden tüm çalışma alanına genişler.

## İlgili rehberler

- [Yerleşik ve özel çalışma alanı rollerini seçin](/workspaces/roles)
- [Çalışma alanı etkinliğini ve denetim ayrıntılarını okuyun](/workspaces/activity)
- [Dosyaları klasör ve gruplarla düzenleyin](/files/organize-files)
