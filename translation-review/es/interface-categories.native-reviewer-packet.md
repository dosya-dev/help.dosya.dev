# Reviewer packet: Spanish, interface-categories.reviewer.batch

Prepared 2026-10-29. Screen: Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task.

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
| interface.039 | UI MODE: Category title. Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Start with these guides | Empieza por estas guías | |
| interface.040 | UI MODE: Category title. Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Featured {category} guides | Guías destacadas de {category} | |
| interface.041 | UI MODE: Category title. Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Browse page {page} of {pages}. | Consulta la página {page} de {pages}. | |
| interface.172 | UI MODE: Category title. Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | File uploads and downloads | Subida y descarga de archivos | |
| interface.173 | UI MODE: Category title. Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | File sharing and file requests | Archivos compartidos y solicitudes de archivos | |
| interface.174 | UI MODE: Category title. Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Cloud storage and file management | Almacenamiento en la nube y gestión de archivos | |
| interface.175 | UI MODE: Category title. Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Account and security | Cuenta y seguridad | |
| interface.176 | UI MODE: Category title. Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Workspaces and teams | Espacios de trabajo y equipos | |
| interface.177 | UI MODE: Category title. Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | API keys and integrations | Claves de API e integraciones | |
| interface.178 | UI MODE: Category title. Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Troubleshooting | Solución de problemas | |
| interface.179 | UI MODE: Category title. Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Mobile app help | Ayuda de la aplicación móvil | |
| interface.180 | UI MODE: Category summary. Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Upload files and folders to Dosya cloud storage, follow transfer progress, recover failed uploads, and download files safely. | Sube archivos y carpetas al almacenamiento en la nube de dosya, sigue el progreso, soluciona subidas fallidas y descarga archivos de forma segura. | |
| interface.181 | UI MODE: Category summary. Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Share files with secure links, manage recipient access, and collect client uploads with file requests. | Comparte archivos con enlaces seguros, gestiona quién accede y recibe subidas de clientes con solicitudes de archivos. | |
| interface.182 | UI MODE: Category summary. Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Organize cloud storage, search and preview files, manage versions, and recover deleted items. | Organiza el almacenamiento en la nube, busca y previsualiza archivos, gestiona versiones y recupera lo eliminado. | |
| interface.183 | UI MODE: Category summary. Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Protect your sign-in and review your active sessions. | Protege el inicio de sesión y revisa las sesiones activas. | |
| interface.184 | UI MODE: Category summary. Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Invite people and manage access to a shared workspace. | Invita a personas y gestiona el acceso a un espacio de trabajo compartido. | |
| interface.185 | UI MODE: Category summary. Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Create credentials with the access your tools need. | Crea credenciales con el acceso que necesitan tus herramientas. | |
| interface.186 | UI MODE: Category summary. Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Install the app, pair a folder and choose how changes sync. | Instala la aplicación, vincula una carpeta y elige cómo sincronizar los cambios. | |
| interface.187 | UI MODE: Category summary. Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Connect Save to dosya and save images, text and screenshots. | Conecta la extensión de dosya y guarda imágenes, texto y capturas. | |
| interface.188 | UI MODE: Category summary. Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Connect other tools and automate file workflows. | Conecta otras herramientas y automatiza tareas con archivos. | |
| interface.189 | UI MODE: Category summary. Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Find the cause of a problem and what to try next. | Averigua la causa de un problema y qué puedes probar después. | |
| interface.190 | UI MODE: Category summary. Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Set up photo backup, browse and share cloud files, restore contacts, and troubleshoot Dosya on iPhone and Android. | Configura copias de seguridad de fotos, abre y comparte archivos de la nube, restaura contactos y corrige fallos de dosya en iPhone y Android. | |
| interface.191 | UI MODE: Featured guide link label (infinitive action). Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Upload files and folders | Subir archivos y carpetas | |
| interface.192 | UI MODE: Featured guide link label (infinitive action). Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Check upload progress and states | Comprobar el progreso y los estados de subida | |
| interface.193 | UI MODE: Featured guide link label (infinitive action). Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Upload large files | Subir archivos grandes | |
| interface.194 | UI MODE: Featured guide link label (infinitive action). Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Fix a failed upload | Solucionar una subida fallida | |
| interface.195 | UI MODE: Featured guide link label (infinitive action). Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Create a sharing link | Crear un enlace para compartir | |
| interface.196 | UI MODE: Featured guide link label (infinitive action). Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Create a file request | Crear una solicitud de archivos | |
| interface.197 | UI MODE: Featured guide link label (infinitive action). Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Protect a link with a password | Proteger un enlace con contraseña | |
| interface.198 | UI MODE: Featured guide link label (infinitive action). Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Fix an unavailable link | Solucionar problemas con un enlace no disponible | |
| interface.199 | UI MODE: Featured guide link label (infinitive action). Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Organize files and folders | Organizar archivos y carpetas | |
| interface.200 | UI MODE: Featured guide link label (infinitive action). Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Search for a file | Buscar un archivo | |
| interface.201 | UI MODE: Featured guide link label (infinitive action). Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Preview files | Previsualizar archivos | |
| interface.202 | UI MODE: Featured guide link label (infinitive action). Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Restore a deleted file | Restaurar un archivo eliminado | |
| interface.203 | UI MODE: Featured guide link label (infinitive action). Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Create and verify an account | Crear y verificar una cuenta | |
| interface.204 | UI MODE: Featured guide link label (infinitive action). Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Set up two-factor authentication | Configurar la verificación en dos pasos | |
| interface.205 | UI MODE: Featured guide link label (infinitive action). Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Review active sessions | Revisar las sesiones activas | |
| interface.206 | UI MODE: Featured guide link label (infinitive action). Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Respond to suspicious activity | Actuar ante actividad sospechosa | |
| interface.207 | UI MODE: Featured guide link label (infinitive action). Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Create a workspace and choose its region | Crear un espacio de trabajo y elegir su región | |
| interface.208 | UI MODE: Featured guide link label (infinitive action). Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Invite team members | Invitar a miembros del equipo | |
| interface.209 | UI MODE: Featured guide link label (infinitive action). Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Manage workspace roles | Gestionar los roles del espacio de trabajo | |
| interface.210 | UI MODE: Featured guide link label (infinitive action). Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Configure workspace policies | Configurar las políticas del espacio de trabajo | |
| interface.211 | UI MODE: Featured guide link label (infinitive action). Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Start with the REST API | Empezar con la API REST | |
| interface.212 | UI MODE: Featured guide link label (infinitive action). Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Create an API key | Crear una clave de API | |
| interface.213 | UI MODE: Featured guide link label (infinitive action). Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Create a webhook | Crear un webhook | |
| interface.214 | UI MODE: Featured guide link label (infinitive action). Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Install and sign in | Instalar e iniciar sesión | |
| interface.215 | UI MODE: Featured guide link label (infinitive action). Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Sync a folder | Sincronizar una carpeta | |
| interface.216 | UI MODE: Featured guide link label (infinitive action). Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Choose a sync mode | Elegir un modo de sincronización | |
| interface.217 | UI MODE: Featured guide link label (infinitive action). Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Troubleshoot desktop sync | Resolver problemas de sincronización en el ordenador | |
| interface.218 | UI MODE: Featured guide link label (infinitive action). Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Install and connect the extension | Instalar y conectar la extensión | |
| interface.219 | UI MODE: Featured guide link label (infinitive action). Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Save content from the browser | Guardar contenido del navegador | |
| interface.220 | UI MODE: Featured guide link label (infinitive action). Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Choose the save folder | Elegir la carpeta de destino | |
| interface.221 | UI MODE: Featured guide link label (infinitive action). Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Review extension permissions | Revisar los permisos de la extensión | |
| interface.222 | UI MODE: Featured guide link label (infinitive action). Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Connect Google Drive | Conectar Google Drive | |
| interface.223 | UI MODE: Featured guide link label (infinitive action). Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Use rclone with Dosya | Usar rclone con dosya | |
| interface.224 | UI MODE: Featured guide link label (infinitive action). Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Connect an S3 client | Conectar un cliente S3 | |
| interface.225 | UI MODE: Featured guide link label (infinitive action). Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Automate files with Zapier | Automatizar tareas con archivos mediante Zapier | |
| interface.226 | UI MODE: Featured guide link label (infinitive action). Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Connect with WebDAV | Conectar con WebDAV | |
| interface.227 | UI MODE: Featured guide link label (infinitive action). Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Investigate a slow transfer | Investigar una transferencia lenta | |
| interface.228 | UI MODE: Featured guide link label (infinitive action). Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Contact support safely | Contactar con soporte de forma segura | |
| interface.229 | UI MODE: Featured guide link label (infinitive action). Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Verify that a change worked | Verificar que un cambio ha funcionado | |
| interface.230 | UI MODE: Featured guide link label (infinitive action). Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Install the mobile app | Instalar la aplicación móvil | |
| interface.231 | UI MODE: Featured guide link label (infinitive action). Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Set up photo backup | Configurar copias de seguridad de fotos | |
| interface.232 | UI MODE: Featured guide link label (infinitive action). Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Browse cloud files on mobile | Explorar archivos en la nube desde el móvil | |
| interface.233 | UI MODE: Featured guide link label (infinitive action). Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Share a file from mobile | Compartir un archivo desde el móvil | |
| interface.234 | UI MODE: Featured guide link label (infinitive action). Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Fix background backup | Resolver problemas de copias de seguridad en segundo plano | |
| interface.235 | UI MODE: Complete category introduction with instructions. Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Learn how to move files into and out of Dosya cloud storage from the web, desktop, and mobile apps. These guides cover individual files, folders, large transfers, upload progress, download options, transfer limits, and recovery steps when a job stops or fails. Start with the basic upload guide, then use the progress and troubleshooting guides to confirm that every file reached the correct workspace. | Aprende a subir y descargar archivos del almacenamiento en la nube de dosya desde las aplicaciones web, de escritorio y móviles. Las guías abarcan archivos individuales, carpetas, transferencias grandes, progreso de subida, opciones de descarga, límites de transferencia y recuperación de tareas detenidas o fallidas. Empieza por la guía básica de subida. Después, usa las guías de progreso y solución de problemas para confirmar que todos los archivos han llegado al espacio de trabajo correcto. | |
| interface.236 | UI MODE: Complete category introduction with instructions. Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Use these guides to send files, control who can open them, and collect uploads from clients or teammates. You can create a sharing link, add a password, set access rules, review link activity, or build a file request for incoming work. The troubleshooting guides explain what to check when a recipient cannot open a link or when an expected upload does not appear. | Usa estas guías para enviar archivos, controlar quién puede abrirlos y recibir subidas de clientes o compañeros. Puedes crear un enlace para compartir, añadir una contraseña, fijar reglas de acceso, revisar la actividad del enlace o crear una solicitud de archivos para recibir su trabajo. Las guías de solución de problemas explican qué comprobar si un destinatario no puede abrir un enlace o no aparece una subida esperada. | |
| interface.237 | UI MODE: Complete category introduction with instructions. Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Find practical help for organizing and maintaining files in Dosya cloud storage. The guides explain folders, names, search, previews, versions, favorites, moves, copies, storage use, and deleted file recovery. They also show how to confirm that you are working in the intended workspace before changing important content. Begin with organization or search, then open the guide that matches the action you need to complete. | Encuentra ayuda práctica para organizar y mantener tus archivos en la nube de dosya. Las guías tratan la organización en carpetas, los nombres, la búsqueda, las vistas previas, las versiones, los favoritos, los traslados, las copias, el uso del almacenamiento y la recuperación de archivos eliminados. También muestran cómo confirmar que estás en el espacio de trabajo correcto antes de cambiar contenido importante. Empieza por las guías de organización o búsqueda y abre después la de la acción que necesites completar. | |
| interface.238 | UI MODE: Complete category introduction with instructions. Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Manage your Dosya account, sign-in methods, personal settings, and security controls. These guides cover account creation, email verification, password recovery, two-factor authentication, active sessions, profile changes, notifications, storage plans, and account deletion. If you notice activity you do not recognize, follow the suspicious activity guide first. For routine setup, begin with account verification and then add two-factor authentication to protect future sign-ins. | Gestiona tu cuenta de dosya, tus métodos de inicio de sesión, tus ajustes personales y la seguridad. Estas guías explican la creación de cuentas, la verificación del correo, la recuperación de contraseñas, la verificación en dos pasos, las sesiones activas, los cambios del perfil, las notificaciones, los planes de almacenamiento y la eliminación de cuentas. Si detectas actividad que no reconoces, sigue primero la guía sobre actividad sospechosa. Para la configuración habitual, verifica la cuenta y activa después la verificación en dos pasos para proteger futuros accesos. | |
| interface.239 | UI MODE: Complete category introduction with instructions. Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Set up a workspace where your team can store, share, and manage files together. The guides cover workspace creation, region selection, invitations, member roles, access policies, ownership, storage settings, and common administration tasks. Use them when adding a teammate, limiting an action, or checking why someone cannot reach shared content. Start by choosing the workspace region, then define roles and policies before inviting the wider team. | Crea un espacio de trabajo donde tu equipo pueda almacenar, compartir y gestionar archivos en común. Las guías explican la creación del espacio de trabajo, la elección de región, las invitaciones, los roles de los miembros, las políticas de acceso, la propiedad, los ajustes de almacenamiento y las tareas de administración. Úsalas para añadir compañeros, limitar acciones o averiguar por qué alguien no puede acceder al contenido compartido. Empieza por elegir la región del espacio de trabajo y define roles y políticas antes de invitar al resto del equipo. | |
| interface.240 | UI MODE: Complete category introduction with instructions. Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Build applications and automations that work with files in Dosya. These guides cover API keys, authentication, REST requests, uploads, downloads, sharing links, webhooks, rate limits, errors, and safe credential handling. Each topic focuses on the controls and checks needed for a reliable integration. Begin with the REST API quickstart, create a narrowly scoped key, and add webhooks when your system needs to react to file activity. | Crea aplicaciones y automatizaciones que trabajen con archivos en dosya. Estas guías explican las claves de API, la autenticación, las solicitudes REST, las subidas, las descargas, los enlaces para compartir, los webhooks, los límites de solicitudes, los errores y la gestión segura de credenciales. Cada tema se centra en los controles y comprobaciones de una integración fiable. Empieza por la guía rápida de la API REST, crea una clave con permisos limitados y añade webhooks cuando tu sistema deba reaccionar a la actividad de los archivos. | |
| interface.241 | UI MODE: Complete category introduction with instructions. Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Install and use the Dosya desktop app to keep local folders connected with cloud storage. The guides explain sign-in, folder pairing, sync modes, status indicators, selective sync, bandwidth controls, conflicts, offline work, updates, and removal. Use the troubleshooting topics when files remain queued or local and cloud copies differ. Start with installation, then choose the sync mode that fits how much local storage you want to use. | Instala y usa la aplicación de escritorio de dosya para conectar carpetas locales al almacenamiento en la nube. Las guías explican el inicio de sesión, la vinculación de carpetas, los modos y estados de sincronización, la sincronización selectiva, los límites de ancho de banda, los conflictos, el uso sin conexión, las actualizaciones y la desinstalación. Si los archivos siguen en cola o las copias locales y de la nube no coinciden, consulta la guía de solución de problemas. Elige un modo según cuánto almacenamiento local quieras usar. | |
| interface.242 | UI MODE: Complete category introduction with instructions. Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Use the Dosya browser extension to save useful content directly to cloud storage while you browse. These guides cover installation, account connection, save folders, images, selected text, screenshots, page files, permissions, status messages, and common browser issues. Start by installing and connecting the extension, then choose a default save folder. If a save action is unavailable, check the permissions guide for the affected site and browser. | Usa la extensión del navegador de dosya para guardar contenido útil en el almacenamiento en la nube mientras navegas. Estas guías explican la instalación, la conexión de la cuenta, las carpetas de destino, las imágenes, el texto seleccionado, las capturas, los archivos de páginas, los permisos, los mensajes de estado y los problemas del navegador. Instala y conecta primero la extensión y elige después una carpeta de destino predeterminada. Si no puedes guardar, consulta la guía de permisos del sitio y del navegador afectados. | |
| interface.243 | UI MODE: Complete category introduction with instructions. Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Connect Dosya with storage tools, automation platforms, and standard file transfer clients. The guides cover Google Drive, Dropbox, OneDrive, S3, WebDAV, rclone, Zapier, Make, n8n, MCP clients, and other supported workflows. Each guide explains the required credentials, destination settings, transfer direction, and a verification step. Choose the service you use, connect it with limited access, and test one file before moving a larger collection. | Conecta dosya con herramientas de almacenamiento, plataformas de automatización y clientes estándar de transferencia de archivos. Las guías abarcan Google Drive, Dropbox, OneDrive, S3, WebDAV, rclone, Zapier, Make, n8n, clientes MCP y otros flujos compatibles. Cada guía explica las credenciales necesarias, los ajustes de destino, la dirección de la transferencia y un paso de verificación. Elige el servicio que usas, conéctalo con acceso limitado y prueba con un archivo antes de mover una colección mayor. | |
| interface.244 | UI MODE: Complete category introduction with instructions. Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Diagnose upload, download, sync, sharing, sign-in, storage, and integration problems in Dosya. The guides begin with the visible symptom, then provide checks that narrow the cause and show how to verify the result. Use the failed upload or slow transfer guides for transfer issues. If the problem continues, collect only the safe details listed in the support guide so the team can investigate without exposing credentials or private files. | Investiga problemas de subida, descarga, sincronización, uso compartido, inicio de sesión, almacenamiento e integración en dosya. Las guías parten del síntoma visible y ofrecen comprobaciones para acotar la causa y verificar el resultado. Si falla una transferencia, usa las guías de subidas fallidas o transferencias lentas. Si el problema sigue, recopila solo los datos seguros indicados en la guía de soporte. Así el equipo podrá investigar sin exponer credenciales ni archivos privados. | |
| interface.245 | UI MODE: Complete category introduction with instructions. Help category browse flow: category titles, card summaries, featured task links, and complete category introductions. Readers choose guides for their task. Source surface: apps/help/src/lib/content.ts and apps/help/src/components/CategoryListing.astro. | Use Dosya on iPhone and Android to back up photos, browse cloud files, download items, share links, scan documents, and protect contacts. These guides explain mobile permissions, background transfer limits, workspace selection, offline access, and ways to confirm that a backup completed. Start with app installation or photo backup, then follow the troubleshooting guide if transfers pause when the app moves into the background. | Usa dosya en iPhone y Android para crear copias de seguridad de fotos, explorar archivos en la nube, descargar elementos, compartir enlaces, escanear documentos y proteger contactos. Las guías explican los permisos del móvil, los límites de transferencia en segundo plano, la elección del espacio de trabajo, el acceso sin conexión y cómo confirmar que una copia se ha completado. Empieza por la instalación o las copias de seguridad de fotos. Si las transferencias se pausan en segundo plano, sigue la guía de solución de problemas. | |

## 3. Questions

