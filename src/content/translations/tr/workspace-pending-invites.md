---
{
  "articleId": "hc-workspace-pending-invites",
  "locale": "tr",
  "revision": 3,
  "title": "Bekleyen çalışma alanı davetlerini inceleyin",
  "summary": "Etkin çalışma alanı davetlerini alıcı, davet eden, rol ve süreye göre inceleyin. Yinelenen davet oluşturmadan yeniden gönderin, kopyalayın veya geçersiz kılın.",
  "category": "workspaces",
  "articleSlug": "workspace-pending-invites",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde yerel Ekip arayüzü ve listeleme uç noktası, davet oluşturma/yeniden gönderme/geçersiz kılma/kabul işleyicileri, çalışma alanı üye sınırı mantığı ve davet testleriyle incelendi. Canlı ortamdaki davetler sorgulanmadı.",
  "related": [
    "hc-workspace-roles",
    "hc-invite-team"
  ],
  "keywords": [
    "çalışma alanı bekleyen davetler",
    "ekip davetlerini inceleme",
    "çalışma alanı davetini geçersiz kılma",
    "bulut depolama üyeleri"
  ],
  "sourceRevision": 6,
  "sourceHash": "2cc886f78f3ee8286164c0d8e7163147335e5fd15c606a23ac60a51fc2bc1d6e"
}
---
**Bekleyen davetler** bölümü, e-posta davetlerinin güncel işlem kuyruğudur. Yalnızca kabul edilmemiş, geçersiz kılınmamış ve süresi dolmamış kayıtları içerir. Ulaşmayan bağlantıyı iletmek, yanlış erişimi geri çekmek veya yeni davetin ne zaman gerektiğine karar vermek için kullanın.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-pending-invites-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-pending-invites-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-pending-invites-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-pending-invites-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-pending-invites-workflow-map-2026-10-14.webp" alt="Alıcı, davet eden, rol, geçerlilik süresi ve kopyalama, yeniden gönderme veya geçersiz kılma kararını kapsayan bekleyen davet incelemesi." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Her etkin satır, ilgili e-posta davetini korumak, iletmek, yeniden göndermek veya iptal etmek için yeterli bilgiyi sağlar. <a class="workflow-map-full" href="/screenshots/workspace-pending-invites-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-pending-invites-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-pending-invites-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Listede neler bulunur?

Doğru çalışma alanını açıp **Ekip** seçin. **Bekleyen davetler · N** başlığı etkin e-posta daveti sayısını gösterir. Her satırda şunlar bulunur:

- standart biçime getirilmiş alıcı e-posta adresi;
- gönderen adıyla **Davet eden**, ad yoksa **Bilinmiyor**;
- ardından gün, saat veya dakika gelen **Kalan süre**;
- oluşturulurken atanan yerleşik veya özel rol;
- **Bağlantıyı kopyala**, **Yeniden gönder** ve **Geçersiz kıl** işlemleri.

Sayfa gönderim tarihini değil, kalan geçerlilik süresini gösterir. E-posta davetlerinin ilk geçerlilik süresi yedi gündür. Süresi dolan satırı Ekip API’si listelemez. Kabul edildiğinde alıcı **Üyeler** bölümüne geçer.

Bu listeyi görmek için **Ekibe erişim** ve **Ekip üyelerini görüntüle** gerekir. Gönderme, yeniden gönderme ve geçersiz kılma ayrıca **Üye davet et** ile korunur. Düğmenin görünmesi sunucunun izin kontrolünü geçersiz kılmaz.

## Adımlar

1. **Ekip** başlığının yanındaki çalışma alanı rozetini doğrulayın.
2. **Bekleyen davetler** içindeki her e-postayı çalışma alanına erişmesi gereken kişiyle eşleştirin.
3. Rol rozetini kişinin ihtiyaç duyduğu erişimle karşılaştırın. Bekleyen satırın rolü düzenlenemez.
4. Erişim isteğinin hâlâ beklenip beklenmediğine karar vermek için **Davet eden** ve **Kalan süre** değerlerini okuyun.
5. Doğru daveti beklemede bırakın, **Bağlantıyı kopyala** kullanın veya beş dakikalık bekleme sonrası **Yeniden gönder** seçin.
6. Yanlış adres veya rol için **Geçersiz kıl** seçin; **Daveti geçersiz kıl** iletişim kutusunu inceleyip **Geçersiz kıl** onaylayın.
7. **Çalışma alanına davet et** yalnızca önceki satır geçersiz kılındıktan veya süresi dolduktan sonra kullanılmalıdır.

<figure class="help-screenshot"><a href="/screenshots/workspace-team-overview-2026-10-12.webp"><img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="Ekip sayfasının bekleyen davet alanında rol rozetleri, kalan süreler ve üç davet işlemiyle etkin alıcılar." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Elle teslimat için Bağlantıyı kopyala, yeni e-posta için Yeniden gönder, daveti hemen geçersiz kılmak için Geçersiz kıl kullanın. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Doğru işlemi seçme

**Bağlantıyı kopyala** aynı taşıyıcı kabul URL’sini panoya koyar. Herkes URL’yi açabilir; ancak kabul, davet edilen e-postaya bağlıdır. Başka adresle oturum açan kişiye iki hesabı da belirten ileti gösterilir. Doğru hesapla oturum açmalıdır.

**Yeniden gönder** mevcut daveti yeniden gönderir. Belirteç, e-posta, rol ve ilk geçerlilik süresi korunur. Aynı davet beş dakika içinde birden fazla kez e-postayla gönderilemez.

**Geçersiz kıl** davetin kalıcı olarak geri çekildiği zamanı kaydeder. Bağlantı hemen çalışmayı bırakır; sonra açılırsa **This invite has been revoked** bildirir. E-posta mevcut dosya.dev hesabına aitse kişiye davetin geri çekildiğine dair uygulama içi bildirim de gider. Hesabı olmayan kişiye ek geri çekme e-postası gönderilmez.

Aynı çalışma alanı ve e-posta için ikinci etkin kayıt **An invite is already pending for this email** ile engellenir. **Üyeler** içinde zaten bulunan adresi davet etmek **This person is already a member** döndürür. Süresi dolmuş, geçersiz kılınmış veya önceden kabul edilmiş kayıtlar, kişi artık üye değilse yeni belirteçle değiştirilebilir.

Bekleyen satır üye kontenjanı ayırmaz. Ücretsiz plan çalışma alanlarına sahip dışında beş üye eklenebilir. Kabul kaydı bu sınırı bölünmez işlemle kontrol eder. Gereksiz davetleri inceleyin; ancak onaylı alıcı **Free plan workspaces can have at most 5 members. Upgrade to add more.** alırsa planı yükseltmek veya üye kaldırmak gerekir.

## Beklenen sonuç

Kalan her davetin geçerli alıcısı ve uygun rolü vardır; geçerlilik süresi bilinmektedir. İstenmeyen bağlantılar kabulden önce geçersiz kılınmıştır. Doğru davetler yinelenmeden tek kayıt olarak kalır.

## İlgili rehberler

- [Çalışma alanı rolleri](/workspaces/roles)
- [Ekip üyesi davet etme](/workspaces/invite-team)
