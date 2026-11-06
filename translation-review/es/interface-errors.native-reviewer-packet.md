# Reviewer packet: Spanish, interface-errors.reviewer.batch

Prepared 2026-10-29. Screen: Help search and interaction failures, not-found page, and backend validation messages presented through article.ts. Translate the actual error and only the source next action.

## Brief

You are checking Spanish (Spain, es-ES) copy for dosya, a cloud storage app for teams. The app addresses users as tú. Mark anything a native speaker would not write for that screen element, anything that sounds translated, and any product term you would say differently. You may rewrite freely in the "Your version" column. Keep placeholders like {count} and the ICU plural blocks as they are. The English is there only so you know the intent; do not comment on it.

## 1. Product terms

Tick the ones you agree with. Replace the ones you would say differently.

| English | Spanish | Where | Agree? / Your term |
|---|---|---|---|
| workspace | espacio de trabajo | everywhere | |
| folder | carpeta | everywhere | |
| file | archivo | everywhere | |
| upload | subir | buttons and actions | |
| download | descargar | everywhere | |
| share link | enlace para compartir | everywhere | |
| file request | solicitud de archivos | collect files from anyone | |
| sync | sincronización | desktop sync | |
| sync (verb) | sincronizar | desktop sync | |
| password | contraseña | account password (2026-10-16: 'clave' un-rejected, it is part of 'clave de recuperación') | |
| passphrase (Vault) | contraseña de Vault | the secret that unlocks Vault; distinct from the account password | |
| sign in | iniciar sesión | auth | |
| sign out | cerrar sesión | auth | |
| sign up | registrarse | auth | |
| trash | papelera | deleted items | |
| settings | ajustes | settings screens | |
| member | miembro | workspace member | |
| owner | propietario | workspace owner | |
| two-factor authentication | verificación en dos pasos | sentences; short UI uses 2FA | |
| 2FA (short form) | 2FA | buttons, short labels and titles only | |
| recovery key | clave de recuperación | Vault and 2FA recovery | |
| dashboard | panel | home screen | |
| storage | almacenamiento | quota and usage | |
| computer | ordenador | Spain usage | |
| archive | archivo comprimido | archive viewer and archive type labels | |
| Live Photo | Foto en directo | Apple Live Photo media and badges | |
| AES key | llave AES | AES encryption and ZIP parser errors | |
| location | ubicación | workspace creation storage-region selector | |
| Space | espacio | Vault shared storage entity, headings and labels | |
| Vault | Vault | product feature name; preserve byte-identically | |
| place (family plan) | plaza | a seat in a family plan (2026-10-16: 'lugar' un-rejected, everyday word: 'en un lugar seguro') | |
| family pool | cuota familiar | the storage allowance shared by a family plan | |
| view only | solo lectura | file and folder access mode | |
| peer-to-peer | entre pares | direct file transfer between devices | |
| custom role | rol personalizado | custom workspace roles | |
| bearer token | token Bearer | REST API authentication | |
| replace (find bar button) | Reemplazar | text editor find and replace bar | |
| replace all | Reemplazar todo | text editor find and replace bar | |
| match (search hit) | coincidencia | text editor find and replace bar | |
| match case | Distinguir mayúsculas | text editor find and replace bar | |
| regular expression | expresión regular | text editor find and replace bar | |
| whole word | Palabra completa | text editor find and replace bar | |
| live chat | chat en vivo | support chat feature name (menu row, support page card, panel) | |
| support (team) | soporte | dosya support, support page | |
| support ticket | solicitud de soporte | support page and chat | |
| conversation (support chat) | conversación | support chat thread | |
| push notification | notificación push | support chat away banner | |
| online (support status) | En línea | support chat status line | |
| away (support status) | Ausente | support chat status line | |
| paid plan | plan de pago | plan gating copy | |
| screenshot | captura | attach button in support chat (short form of captura de pantalla) | |
| end (a support chat conversation) | finalizar | support chat menu and confirmation: Finalizar conversación | |
| issue (support chat rating) | problema | support chat rating card | |
| feedback (support chat rating) | opinión | support chat rating card | |
| mute sounds | Silenciar | support chat header sound toggle; pairs with Activar sonido as in the media player | |
| import (remote copy job) | importación | remote import page: one copy job from another cloud into dosya | |
| service (remote cloud or server) | servicio | remote import page: the source cloud or server | |
| import allowance | cuota de importación | remote import page: monthly transfer quota of the plan | |
| connection (remote import) | conexión | remote import page: credentials to the source; Probar conexión | |
| destination (remote import) | destino | remote import wizard step: the dosya folder files go to | |
| source (remote import) | origen | remote import wizard step and table column: the service and path copied from | |
| token (rclone authorize) | token | remote import: badge and hint for services that sign in with a token from rclone authorize | |
| object storage | almacén de objetos | remote import service group heading (S3-style storage) | |
| AI search | Búsqueda con IA | web Settings section and search results for content search (2026-10-26) | |
| processing units | unidades de procesamiento | AI search: the owner's allowance that indexing spends | |
| AI processing | Procesamiento con IA | Billing card heading for AI search processing units (2026-10-26) | |
| verification code | código de verificación | account email verification | |
| identity provider | proveedor de identidad | Google, GitHub and Apple sign-in | |
| cooldown | tiempo de espera | required delay between authentication requests | |
| rate limit | límite de solicitudes | authentication request throttling | |
| role | rol | workspace roles | |
| permission | permiso | workspace capabilities and access control | |
| invitation | invitación | workspace invitations | |
| membership | pertenencia | workspace membership, distinct from account | |
| invite link | enlace de invitación | workspace join links | |
| upload (noun) | subida | upload workflow and transfer history | |
| upload batch | lote de subida | help: a group of files submitted together | |
| recovery code | código de recuperación | one-time authenticator 2FA recovery; catalog uses Códigos de recuperación | |
| authenticator app | aplicación de autenticación | account 2FA; web profile Spanish catalog | |
| session | sesión | authenticated browser and mobile account access | |
| API key | clave de API | account API credentials | |
| upload queue | cola de subida | web upload page heading upload.heading.uploadQueue | |
| subtree | rama | help folder hierarchy under one parent | |
| multipart upload | subida multiparte | upload recovery; transfer split into separately tracked parts | |
| credential | credencial | authentication: browser/mobile credential, distinct from session | |
| edge cache | caché perimetral | authentication invalidation propagation across edge workers | |
| folder access | acceso a carpetas | workspace member folder scope; actual teams heading | |
| folder anchor | carpeta de referencia | workspace membership root_folder_id; folder establishing scope boundary | |
| upload dock | panel de subidas | global bottom-right upload list; web catalog explanatory toast uses panel de subidas | |
| passphrase (account) | contraseña larga | account password advice; distinct from Vault passphrase | |
| token (authentication) | token | password reset and email verification authentication token | |
| cache invalidation | invalidación de la caché | revoking cached authentication across devices | |
| worker isolate | entorno aislado de ejecución | edge worker runtime isolation in authentication cache propagation | |
| relay address | dirección de retransmisión | identity-provider relay email address | |
| provider subject | identificador de sujeto del proveedor | stable provider identity used to link OAuth accounts | |
| canonical email | correo canónico | canonicalized mailbox identity matched at first OAuth linkage | |
| checksum | suma de comprobación | help: independent completed-file integrity verification | |
| hard limits | límites máximos | workspace settings, settings.label.hardLimits | |
| storage region | región de almacenamiento | workspace permanent storage region | |
| workspace switcher | selector de espacios de trabajo | web sidebar active workspace selection | |
| storage limit | límite de almacenamiento | workspace storage allocation cap in help prose; UI labels copied separately | |
| storage allocation | asignación de almacenamiento | plan capacity assigned to owned workspaces | |
| help center | centro de ayuda | Help interface navigation and discovery | |
| guide | guía | Help task articles | |
| view measurement | medición de visitas | Help optional article page-opening count; not reading or completion | |
| ballot cookie | cookie de votación | Help necessary vote identity cookie, up to 180 days | |
| ballot | sesión de votación | Help voting identity initialized before voting | |
| helpfulness | utilidad | Help yes/no article usefulness measurements | |
| fingerprinting | identificación por huella del navegador | Help privacy disclosure: browser fingerprinting is not used | |
| webhook | webhook | integration event callbacks; existing web UI catalog uses Webhooks | |
| backup | copia de seguridad | mobile photo and site backup | |
| selective sync | sincronización selectiva | desktop folder synchronization mode | |
| help feedback | opinión | Help private usefulness feedback; distinct from public questions | |
| endpoint | punto de conexión | API endpoint; existing integrations-webhooks Spanish catalog | |
| save folder | carpeta de destino | browser extension default destination for saved content | |
| filename sanitization | normalización de nombres | Help upload naming: dosya removes unsafe name characters before upload | |
| headroom | margen disponible | remaining capacity before a storage cap is reached | |
| storage quota | cuota de almacenamiento | workspace and account storage allowance | |
| permanent deletion | eliminación definitiva | irreversible file and folder removal after Trash | |
| version pruning | depuración de versiones | retention-driven removal of old stored versions | |
| version | versión | stored file version | |
| activity log | registro de actividad | workspace activity audit page; web activity.heading.activityLog | |
| event | evento | recorded workspace activity event | |
| forensic fields | campos forenses | privileged activity evidence:IP,device,location,session,request identifier | |
| browser extension | extensión del navegador | Save to dosya browser extension help | |
| viewport | área visible | browser screenshot capture: currently visible browser page area | |
| danger zone | zona de riesgo | workspace destructive settings section; settings.label.dangerZone | |
| transfer ownership | transferir la propiedad | workspace owner transfer; adjacent settings control | |
| leave workspace | salir del espacio de trabajo | workspace membership departure | |
| expiry | caducidad | workspace invitation validity deadline | |
| use limit | límite de usos | workspace invitation-link maximum successful joins | |
| access conditions | condiciones de acceso | custom role optional IP and active-hours conditions | |
| usage limits | límites de uso | custom role requests,egress,file-size,concurrency fields | |
| IP allowlist | lista de IP permitidas | custom role network source restriction | |
| routing | enrutamiento | network transfer routing distinct from workspace storage placement | |
| object bucket | contenedor de objetos | workspace regional object-storage bucket | |
| signed URL | URL firmada | short-lived upload/download object URL | |
| full lock | bloqueo completo | folder lock mode that blocks reads and writes throughout descendants | |
| download (noun) | descarga | browser transfer of cloud content to the device | |
| branding | identidad visual | workspace recipient identity, actual web branding catalog | |
| share handle | alias para compartir | permanent workspace public-sharing URL name; settings.label.shareHandle | |
| workspace policy | política del espacio de trabajo | workspace-wide operating limits and access rules | |
| session timeout | cierre por inactividad | workspace security setting; settings.label.sessionTimeout | |
| temporary storage allowance | asignación temporal de almacenamiento | byte reservations for in-progress writes, distinct from persistent workspace cap allocation | |
| file bundle | conjunto de archivos | sharing: fixed selected-file membership behind one link, distinct from a live folder tree | |
| checkout | proceso de pago | billing purchase flow before Stripe authorization, distinct from an existing-subscription update | |
| add-on | extra | billing paid storage or family-place additions; actual web billing catalog Extras de almacenamiento | |
| proration | ajuste proporcional | billing existing-subscription change; web estimated invoice label | |
| file comment | comentario | comments attached to workspace files; files.label.comments, distinct from support-chat rating feedback | |
| service worker | script de servicio | browser background script used to register and handle web push; actual API identifiers remain exact | |
| encryption at rest | cifrado en reposo | ordinary stored file protection on the server | |
| encryption in transit | cifrado en tránsito | encrypted transport connection, HTTPS/TLS or SFTP/SSH | |
| client-side encryption | cifrado en el dispositivo | Vault encryption before upload, distinct from server-side stored-object protection | |
| end-to-end encryption | cifrado de extremo a extremo | encryption boundary determined by key holders; actual web Vault badge | |
| ciphertext | texto cifrado | encrypted Vault content distinct from a decrypted local copy | |
| cursor | cursor de paginación | notification history: timestamp boundary for requesting the next older page | |
| display name | nombre visible | account-wide name shown to collaborators; actual editable field label remains Nombre completo | |
| submission receipt | comprobante de envío | public file-request accepted submission stamp; visible proof, not a downloaded certificate | |
| trigger | activador | automation event trigger; current integrations-zapier Spanish catalog | |
| scope | ámbito | API-key access scope, distinct from workspace/folder reach and permission | |
| idempotency key | clave de idempotencia | automation retry identity; code Idempotency-Key remains unchanged | |
| nonce | nonce | OAuth protocol random value binding a sign-in callback to the initiating flow | |
| referral | recomendación | account referral-storage program; billing.label.referralBonus is Bonificación por recomendaciones | |
| tombstone identity | identidad de cuenta eliminada | account deletion: retained attribution for surviving content in another person’s workspace | |
| bug bounty | programa de recompensas por vulnerabilidades | Help prose about security research rewards; actual English public-page form labels remain unchanged | |
| triage | evaluación inicial | security report assessment and severity/scope decision before remediation discussion | |
| responsible disclosure | divulgación responsable | security vulnerability disclosure policy | |
| credential stuffing | prueba masiva de credenciales filtradas | security research boundary: testing reused compromised login credentials | |
| vulnerability | vulnerabilidad | security flaw affecting dosya assets | |
| denial of service | denegación de servicio | security research boundary and availability attacks | |
| social engineering | ingeniería social | security research boundary and identity manipulation | |
| storage grant | concesión de almacenamiento | redeemed license/coupon storage capacity entitlement, distinct from temporary upload allowance | |
| license | licencia | redeemed storage licenses and provider license codes | |
| group | grupo | Files personal collection of file and folder pointers; actual files.action.addToGroup catalog | |
| favourite | favorito | Personal file or folder shortcut; actual common.label.favourites catalog Favoritos | |
| pin (group item) | acceso | Personal group pointer to an existing file or folder; groups UI description uses accesos directos | |
| redemption claim | autorización de canje | opaque one-time redemption continuation token; actual redeem.description.theCodeIsSwappedForAOneTimeClaimAndIsNot catalog | |
| file fingerprint | huella de archivo | mobile backup per-workspace deduplication identifier for checking existing content; distinct from browser fingerprinting | |
| push subscription | suscripción push | browser registration for web push, distinct from billing subscription | |
| clawback window | plazo de revocación | referral reward: period after crediting during which invitee ban or deletion request can revoke the bonus | |
| settlement (referral rewards) | asignación de bonificaciones | daily referral qualification and storage-reward assignment; not a monetary settlement | |
| payload | datos del evento | webhook envelope and delivery data; exact JSON field names remain unchanged | |
| signing secret | clave secreta de firma | webhook HMAC key; actual integrations-webhooks.heading.signingSecret catalog | |
| timeout | tiempo de espera | webhook HTTP receiver deadline; prose uses agotarse el tiempo de espera for expiry | |
| bucket | contenedor | S3 workspace bucket; actual integrations-s3.label.thenOperateOnYourWorkspaceBucket catalog | |
| path style | direccionamiento por ruta | S3 addressing with bucket in URL path rather than hostname; forcePathStyle remains exact code | |
| continuation token | token de continuación | S3 listing pagination; protocol query field names remain exact | |
| secret key | clave secreta | S3 credential paired with access key ID; actual profile.description.secretKeyIsNotRetrievableRevokeAndRecreateTheKey catalog | |
| trigger sample | muestra del activador | Zapier editor sample data for testing and mapping a trigger, distinct from a live webhook event | |
| OAuth grant | autorización OAuth | standing AI-app OAuth permission granted for one workspace; distinct from a storage-capacity grant | |
| consent handle | identificador de autorización | temporary browser/account-bound identifier for the ten-minute AI-app OAuth approval transaction; code handle stays unchanged | |
| gallery | galería | Lightroom published photo gallery and recipient client-selection experience | |
| published collection | colección publicada | Lightroom Classic publish-service collection mapped to a dosya gallery | |
| client selection | selección del cliente | Lightroom gallery picks submitted or still in progress by an identified client; separate from personal Files favourites | |
| grant (Vault access) | concesión de acceso | Vault sealed access/key grant to an encrypted Space; distinct from OAuth authorization and storage capacity grants; actual vault error catalog | |
| mount (WebDAV) | montaje | WebDAV client network-volume connection; mount URL and saved mount, distinct from cloud file operations | |
| archive (originals) | archivar | Lightroom original-file archival upload, not compressed-file archive noun | |
| sidecar | archivo asociado | Lightroom XMP metadata file stored beside an original; not embedded metadata | |
| Pick flag | marca Pick | Lightroom host selection flag optionally set by client-selection sync; English control retained because no Spanish Lightroom catalog is available | |
| color label | etiqueta de color | Lightroom photo color classification optionally applied during client-selection sync | |
| object key | clave de objeto | S3 relative object path within workspace bucket or folder anchor; distinct from authentication API/access key | |
| S3 gateway | pasarela S3 | S3-compatible dosya protocol service; actual UI label Pasarela S3 | |
| egress allowance | cuota de transferencia de salida | Metered download bytes charged against applicable outbound transfer allowance | |
| retention (backup) | conservación | WordPress plan backup retention period; actual integrations-wordpress plan-line catalog | |
| remote (rclone) | conexión remota | Named rclone backend configuration entry, distinct from a dosya workspace or server-side remote import job | |
| password obscuring | ofuscación de contraseñas | rclone reversible config-file credential encoding, not secure encryption | |
| exit code | código de salida | CLI process result consumed by shell scripts; distinct from HTTP status | |
| API base | URL base de la API | CLI configured API origin used to construct requests; DOSYA_API_BASE remains exact identifier | |
| API key rotation | renovación de claves de API | Automation credential replacement: create and test a new overlapping API key, then revoke the old one | |
| SSH host key | clave del servidor SSH | SFTP server identity key checked before client API-key authentication; distinct from API credentials | |
| host-key fingerprint | huella de la clave del servidor | SFTP SHA fingerprint checked against independently trusted server identity; not file fingerprint or browser fingerprinting | |
| ebook | libro electrónico | Digital book files opened by the web/mobile reader; EPUB, MOBI, AZW3, FB2 and CBZ | |
| bookmark (book reader) | marcador | Locally saved reading-location pointer; actual common.tooltip.bookmarks and common.tooltip.bookmarkThisPage catalog | |
| storage entitlement | almacenamiento asignado | Billing combined account capacity from plan, add-ons, licenses and referrals; distinct from allocation to an individual workspace | |
| audio queue | cola de reproducción | Ordered audio tracks in web and mobile players; distinct from upload queue | |
| waveform | forma de onda | Audio player's amplitude visualization and seek surface | |
| playhead | cursor de reproducción | Current time marker in audio/video playback timeline | |
| artwork (audio) | carátula | Embedded album/track cover image, actual common.alternative.coverArtForTitle catalog | |
| bitrate | tasa de bits | Audio metadata bit rate in Kbps, distinct from network transfer speed | |
| sample rate | frecuencia de muestreo | Audio metadata sampling frequency in Hz/kHz | |
| breadcrumbs | ruta de navegación | Files folder-navigation chain and REST listing breadcrumbs value; exact field names, folder names and IDs stay unchanged | |
| pagination | paginación | REST API numbered result pages; distinct from navigating folders | |
| metadata | metadatos | REST API file metadata records and fields; exact JSON property names stay unchanged | |
| map pin | marcador | Geographic file/folder marker on Map; actual map.label.noPinsToShow, distinct from personal group-item acceso | |
| map cluster | agrupación | Nearby geographic markers combined under a counted map marker; distinct from file groups and folders | |
| jitter | variación aleatoria | Retry backoff: bounded random delay added to avoid synchronized retries; not audiovisual playback jitter | |
| idempotency | idempotencia | API replay contract: repeating the same operation without additional effects; exact code identifiers stay unchanged | |
| content fingerprint | huella de contenido | Exact-duplicate grouping of stored file bytes by SHA-256; distinct from browser fingerprinting and mobile backup file identity | |
| bookmark (connection) | marcador | Saved Cyberduck protocol connection with host/path/username settings; distinct from book-reader location marker. Actual external English UI labels remain English without a Spanish catalog. | |
| legal hold (S3) | retención legal | AWS S3 legal-hold immutability concept, unsupported by dosya S3 gateway; distinct from workspace folder locks and ordinary Trash/version retention. | |
| download grant | autorización de descarga | REST download URL issuance: JSON response authorizing a temporary storage URL, distinct from Vault access grants, OAuth permission and share links | |
| postcondition | estado esperado | API mutation verification: exact resource ID, parent, name, deletion state, version or byte size the verification read must show before dependent work | |
| precondition | condición previa | API mutation replay: observed condition before a write used to determine whether the earlier operation committed | |
| bookmark (D1 session) | marcador D1 | D1 session read ordering carried in X-D1-Bookmark; not book-reader or saved-connection bookmarks and not a cross-storage consistency guarantee | |
| plaintext | texto sin cifrar | Readable exported or local file bytes, distinct from encrypted Vault ciphertext; adjective prose uses sin cifrar | |
| request fingerprint | huella de la solicitud | One-shot upload idempotency: tuple of workspace,folder,rawfilename and declaredlength; not a content hash or browser fingerprint | |
| digest | resumen | Cryptographic byte-integrity digest such as SHA-256; not an article summary, and distinct from the exact API field names | |
| gallery cover | portada de la galería | Lightroom/public client gallery lead image; distinct from audio album artwork/carátula. | |
| site fingerprint | huella del sitio | WordPress installation identity stored with site credential to detect a database clone; distinct from file or browser fingerprint. | |
| scan watermark | marca de avance del análisis | Mobile backup incremental scan timestamp boundary, reset when eligibility filters change; distinct from file versions and reader progress | |
| shortcut (Google Drive) | acceso directo | Google Drive pointer to a file or folder; distinct from personal group-item acceso and book/connection marcador. External control labels stay English without same-surface Spanish catalog. | |
| motion photo | foto con movimiento | Android photo with embedded motion-video tail, distinct from Apple Foto en directo; no dedicated toggle or user-facing Spanish format label exists | |
| Live Activity | actividad en directo | iOS ActivityKit ongoing backup progress on Lock Screen/Dynamic Island; conceptual prose, native UI labels remain English without actual localized target resources | |
| collection set (Lightroom) | conjunto de colecciones | Lightroom published collection-set hierarchy, distinct from a published collection/gallery. External controls remain English without same-surface Spanish catalog. | |
| sync pairing | emparejamiento de sincronización | Desktop saved relationship between one local folder and one cloud folder; shorter emparejamiento when sync context is explicit. | |
| re-keying (Vault) | renovación de claves | Vault Space access revocation: regenerate Space key to exclude revoked member from future content | |
| trust on first use | confianza en el primer uso | Vault contact-key trust without automatic key transparency; verify contact out of band | |
| system tray | bandeja del sistema | Desktop operating-system notification/tray area; macOS-specific menu bar remains barra de menús. | |
| anchor (file comment) | referencia | File comment association with PDF page or media playback position; distinct from folder anchor/carpeta de referencia | |
| chunk | fragmento | Vault and desktop content-defined binary pieces of a file; exact protocol identifiers stay unchanged. | |
| manifest | manifiesto | Vault encrypted file manifest and signed root manifest cryptographic records; exact protocol fields remain unchanged. | |
| snapshot (file tree) | instantánea | CLI recursive download and sync point-in-time remote file-tree listing; not a screenshot | |
| symbolic link | enlace simbólico | Filesystem symlink that CLI path-containment checks may reject; not a dosya share link | |
| deep link | enlace directo | Desktop dosya:// custom protocol links delivering authentication callbacks or local synchronization folder paths; not a public share link. | |
| conflict copy | copia en conflicto | Desktop synchronization preserved alternative version. Actual generated filename substring conflict copy remains English byte-for-byte; actual UI prose uses copia en conflicto. | |
| transfer concurrency | transferencias simultáneas | Desktop sync transfer scheduling and base setting; conceptual prose follows actual Máx. transferencias simultáneas catalog label. | |
| bookmark (macOS folder access) | marcador de acceso de macOS | Desktop Mac App Store security-scoped bookmark persisting permission to a selected local sync folder; distinct from D1, book-reader and connection bookmarks. | |

## 2. Strings

| Key | Where it appears | English | Translation | Your version |
|---|---|---|---|---|
| interface.107 | ERROR MODE: User-visible validation or service error. Help search and interaction failures, not-found page, and backend validation messages presented through article.ts. Translate the actual error and only the source next action. Source surface: apps/help/src/scripts/article.ts; apps/api/src/lib/help/handler.ts, public.ts and types.ts. | Search is unavailable. Please try again or browse the help home. | La búsqueda no está disponible. Reinténtalo o ve al inicio de la ayuda. | |
| interface.144 | ERROR MODE: User-visible validation or service error. Help search and interaction failures, not-found page, and backend validation messages presented through article.ts. Translate the actual error and only the source next action. Source surface: apps/help/src/scripts/article.ts; apps/api/src/lib/help/handler.ts, public.ts and types.ts. | The help service could not respond. Try again. | El servicio de ayuda no ha podido responder. Reinténtalo. | |
| interface.145 | ERROR MODE: User-visible validation or service error. Help search and interaction failures, not-found page, and backend validation messages presented through article.ts. Translate the actual error and only the source next action. Source surface: apps/help/src/scripts/article.ts; apps/api/src/lib/help/handler.ts, public.ts and types.ts. | Could not save. Try again. | No se ha podido guardar. Reinténtalo. | |
| interface.158 | ERROR MODE: User-visible validation or service error. Help search and interaction failures, not-found page, and backend validation messages presented through article.ts. Translate the actual error and only the source next action. Source surface: apps/help/src/scripts/article.ts; apps/api/src/lib/help/handler.ts, public.ts and types.ts. | Questions are unavailable. Reload this page to try again. | Las preguntas no están disponibles. Recarga la página para reintentarlo. | |
| interface.167 | ERROR MODE: User-visible validation or service error. Help search and interaction failures, not-found page, and backend validation messages presented through article.ts. Translate the actual error and only the source next action. Source surface: apps/help/src/scripts/article.ts; apps/api/src/lib/help/handler.ts, public.ts and types.ts. | Guide not found | Guía no encontrada | |
| interface.168 | ERROR MODE: User-visible validation or service error. Help search and interaction failures, not-found page, and backend validation messages presented through article.ts. Translate the actual error and only the source next action. Source surface: apps/help/src/scripts/article.ts; apps/api/src/lib/help/handler.ts, public.ts and types.ts. | This help guide is unavailable. | Esta guía de ayuda no está disponible. | |
| interface.169 | ERROR MODE: User-visible validation or service error. Help search and interaction failures, not-found page, and backend validation messages presented through article.ts. Translate the actual error and only the source next action. Source surface: apps/help/src/scripts/article.ts; apps/api/src/lib/help/handler.ts, public.ts and types.ts. | This guide may have moved or may still be under review. | Puede que esta guía se haya movido o siga en revisión. | |
| interface.246 | ERROR MODE: User-visible validation or service error. Help search and interaction failures, not-found page, and backend validation messages presented through article.ts. Translate the actual error and only the source next action. Source surface: apps/help/src/scripts/article.ts; apps/api/src/lib/help/handler.ts, public.ts and types.ts. | Endpoint not found. | No se ha encontrado el punto de conexión. | |
| interface.247 | ERROR MODE: User-visible validation or service error. Consent-validation message: consent must be a boolean before a view-session cookie is enabled or cleared. Source surface: apps/help/src/scripts/article.ts; apps/api/src/lib/help/handler.ts, public.ts and types.ts. | Choose whether to enable view measurement. | Elige si quieres activar la medición de visitas. | |
| interface.248 | ERROR MODE: User-visible validation or service error. Help search and interaction failures, not-found page, and backend validation messages presented through article.ts. Translate the actual error and only the source next action. Source surface: apps/help/src/scripts/article.ts; apps/api/src/lib/help/handler.ts, public.ts and types.ts. | Article language does not match. | El idioma del artículo no coincide. | |
| interface.249 | ERROR MODE: User-visible validation or service error. Authorization failure while removing own public question. Action needed is sign in. Source surface: apps/help/src/scripts/article.ts; apps/api/src/lib/help/handler.ts, public.ts and types.ts. | Sign in to remove your question. | Inicia sesión para retirar tu pregunta. | |
| interface.250 | ERROR MODE: User-visible validation or service error. Help search and interaction failures, not-found page, and backend validation messages presented through article.ts. Translate the actual error and only the source next action. Source surface: apps/help/src/scripts/article.ts; apps/api/src/lib/help/handler.ts, public.ts and types.ts. | Question not found. | No se ha encontrado la pregunta. | |
| interface.251 | ERROR MODE: User-visible validation or service error. Help search and interaction failures, not-found page, and backend validation messages presented through article.ts. Translate the actual error and only the source next action. Source surface: apps/help/src/scripts/article.ts; apps/api/src/lib/help/handler.ts, public.ts and types.ts. | Help interactions are temporarily unavailable. Please try again. | Las interacciones de la ayuda no están disponibles temporalmente. Reinténtalo. | |
| interface.252 | ERROR MODE: User-visible validation or service error. Help search and interaction failures, not-found page, and backend validation messages presented through article.ts. Translate the actual error and only the source next action. Source surface: apps/help/src/scripts/article.ts; apps/api/src/lib/help/handler.ts, public.ts and types.ts. | Article not found. | No se ha encontrado el artículo. | |
| interface.253 | ERROR MODE: User-visible validation or service error. Help search and interaction failures, not-found page, and backend validation messages presented through article.ts. Translate the actual error and only the source next action. Source surface: apps/help/src/scripts/article.ts; apps/api/src/lib/help/handler.ts, public.ts and types.ts. | Invalid article revision. | La versión del artículo no es válida. | |
| interface.254 | ERROR MODE: User-visible validation or service error. Help search and interaction failures, not-found page, and backend validation messages presented through article.ts. Translate the actual error and only the source next action. Source surface: apps/help/src/scripts/article.ts; apps/api/src/lib/help/handler.ts, public.ts and types.ts. | Article revision not found. | No se ha encontrado la versión del artículo. | |
| interface.255 | ERROR MODE: User-visible validation or service error. Help search and interaction failures, not-found page, and backend validation messages presented through article.ts. Translate the actual error and only the source next action. Source surface: apps/help/src/scripts/article.ts; apps/api/src/lib/help/handler.ts, public.ts and types.ts. | Invalid questions page. | La página de preguntas no es válida. | |
| interface.256 | ERROR MODE: User-visible validation or service error. View event rejected without explicit consent, not a request to force-enable measurement. Source surface: apps/help/src/scripts/article.ts; apps/api/src/lib/help/handler.ts, public.ts and types.ts. | View tracking requires your permission. | La medición de visitas requiere tu permiso. | |
| interface.257 | ERROR MODE: User-visible validation or service error. No view identity cookie exists; measurement must first be enabled by reader choice. Source surface: apps/help/src/scripts/article.ts; apps/api/src/lib/help/handler.ts, public.ts and types.ts. | Enable help view measurement first. | Activa primero la medición de visitas del centro de ayuda. | |
| interface.258 | ERROR MODE: User-visible validation or service error. Staff and bots cannot contribute to usefulness metrics, including vote/feedback paths. Source surface: apps/help/src/scripts/article.ts; apps/api/src/lib/help/handler.ts, public.ts and types.ts. | Staff and automated traffic are excluded from helpfulness measurements. | El personal y el tráfico automatizado se excluyen de las mediciones de utilidad. | |
| interface.259 | ERROR MODE: User-visible validation or service error. Voting needs ballot identity initialized first; this is the necessary voting session, not optional view measurement. Source surface: apps/help/src/scripts/article.ts; apps/api/src/lib/help/handler.ts, public.ts and types.ts. | Enable a ballot before voting. | Inicia una sesión de votación antes de votar. | |
| interface.260 | ERROR MODE: User-visible validation or service error. Help search and interaction failures, not-found page, and backend validation messages presented through article.ts. Translate the actual error and only the source next action. Source surface: apps/help/src/scripts/article.ts; apps/api/src/lib/help/handler.ts, public.ts and types.ts. | Invalid vote. | El voto no es válido. | |
| interface.261 | ERROR MODE: User-visible validation or service error. Help search and interaction failures, not-found page, and backend validation messages presented through article.ts. Translate the actual error and only the source next action. Source surface: apps/help/src/scripts/article.ts; apps/api/src/lib/help/handler.ts, public.ts and types.ts. | Choose a feedback reason. | Elige un motivo para tu opinión. | |
| interface.262 | ERROR MODE: User-visible validation or service error. Help search and interaction failures, not-found page, and backend validation messages presented through article.ts. Translate the actual error and only the source next action. Source surface: apps/help/src/scripts/article.ts; apps/api/src/lib/help/handler.ts, public.ts and types.ts. | Vote before leaving feedback. | Vota antes de enviar tu opinión. | |
| interface.263 | ERROR MODE: User-visible validation or service error. Public-question creation requires account sign-in. Do not broaden to anonymous questions. Source surface: apps/help/src/scripts/article.ts; apps/api/src/lib/help/handler.ts, public.ts and types.ts. | Sign in to your Dosya account to ask a question. | Inicia sesión en tu cuenta de dosya para hacer una pregunta. | |
| interface.264 | ERROR MODE: User-visible validation or service error. Request validation failure: allowed origin must be the help center. Source surface: apps/help/src/scripts/article.ts; apps/api/src/lib/help/handler.ts, public.ts and types.ts. | This request must come from the help center. | Esta solicitud debe proceder del centro de ayuda. | |
| interface.265 | ERROR MODE: User-visible validation or service error. Request content-type validation: client must send JSON. Source surface: apps/help/src/scripts/article.ts; apps/api/src/lib/help/handler.ts, public.ts and types.ts. | Send JSON. | Envía JSON. | |
| interface.266 | ERROR MODE: User-visible validation or service error. Help search and interaction failures, not-found page, and backend validation messages presented through article.ts. Translate the actual error and only the source next action. Source surface: apps/help/src/scripts/article.ts; apps/api/src/lib/help/handler.ts, public.ts and types.ts. | Missing request body. | Falta el cuerpo de la solicitud. | |
| interface.267 | ERROR MODE: User-visible validation or service error. Help search and interaction failures, not-found page, and backend validation messages presented through article.ts. Translate the actual error and only the source next action. Source surface: apps/help/src/scripts/article.ts; apps/api/src/lib/help/handler.ts, public.ts and types.ts. | This request is too large. | La solicitud es demasiado grande. | |
| interface.268 | ERROR MODE: User-visible validation or service error. Help search and interaction failures, not-found page, and backend validation messages presented through article.ts. Translate the actual error and only the source next action. Source surface: apps/help/src/scripts/article.ts; apps/api/src/lib/help/handler.ts, public.ts and types.ts. | Invalid JSON. | El JSON no es válido. | |
| interface.269 | ERROR MODE: User-visible validation or service error. Length validator uses min and max placeholders; preserve both names and inclusive range. Source surface: apps/help/src/scripts/article.ts; apps/api/src/lib/help/handler.ts, public.ts and types.ts. | Enter text between {min} and {max} characters. | Introduce entre {min} y {max} caracteres de texto. | |
| interface.270 | ERROR MODE: User-visible validation or service error. Help search and interaction failures, not-found page, and backend validation messages presented through article.ts. Translate the actual error and only the source next action. Source surface: apps/help/src/scripts/article.ts; apps/api/src/lib/help/handler.ts, public.ts and types.ts. | Unsupported help language. | El centro de ayuda no admite este idioma. | |
| interface.271 | ERROR MODE: User-visible validation or service error. Help search and interaction failures, not-found page, and backend validation messages presented through article.ts. Translate the actual error and only the source next action. Source surface: apps/help/src/scripts/article.ts; apps/api/src/lib/help/handler.ts, public.ts and types.ts. | Help interactions are not configured yet. | Las interacciones del centro de ayuda aún no están configuradas. | |
| interface.272 | ERROR MODE: User-visible validation or service error. Help search and interaction failures, not-found page, and backend validation messages presented through article.ts. Translate the actual error and only the source next action. Source surface: apps/help/src/scripts/article.ts; apps/api/src/lib/help/handler.ts, public.ts and types.ts. | Too many requests. Wait a minute and try again. | Demasiadas solicitudes. Espera un minuto y reinténtalo. | |

## 3. Questions

- **interface.248** [term]: Language matching is expressed by coincide; not a text-editor search-hit coincidencia. Is this the right call?
