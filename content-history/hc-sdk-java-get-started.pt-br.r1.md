---
{
  "articleId": "hc-sdk-java-get-started",
  "locale": "pt-br",
  "revision": 1,
  "title": "Comece a usar o SDK para Java",
  "summary": "Adicione dev.dosya:dosya-java do Maven Central, conecte-o com uma chave de API e envie, liste e baixe seu primeiro arquivo com Java 11 ou posterior.",
  "category": "developers",
  "articleSlug": "sdk-java-get-started",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Código revisado localmente em 2026-12-18 com base em apps/sdk-java/{pom.xml,README.md,CHANGELOG.md} e apps/sdk-java/src/main/java/dev/dosya/sdk/{DosyaClient,DosyaClientOptions}.java, exception/*.java, model/{UploadParams,ListFilesParams,ListFilesResponse,DownloadOptions,UploadProgress}.java e resource/{UploadResource,DownloadResource}.java. O Maven Central lista a 0.3.0 como a versão mais recente. O código de exemplo foi compilado com javac usando o jar do dosya-java 0.3.0. Ele não foi executado na API de produção.",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes",
    "hc-rest-api-connect",
    "hc-sdk-errors-retries",
    "hc-sdk-javascript-get-started"
  ],
  "keywords": [
    "sdk java",
    "dosya-java maven",
    "dosya no maven central",
    "dependência gradle do dosya",
    "enviar arquivo com java",
    "dev.dosya",
    "upload de arquivo em java"
  ],
  "sourceRevision": 1,
  "sourceHash": "2769c524899f8040ab8e1645f45cac02759edc3a97ef06eb57856286c7984725"
}
---
Nosso SDK para Java é publicado no Maven Central como `dev.dosya:dosya-java`. Ele exige Java 11 ou posterior e tem uma única dependência em tempo de execução, o Gson. Este guia adiciona o SDK a um projeto e mostra um primeiro envio, a listagem de uma pasta e um link de download.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sdk-java-get-started-help-workflow-2026-12-18.webp" data-light-href="/screenshots/sdk-java-get-started-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/sdk-java-get-started-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sdk-java-get-started-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/sdk-java-get-started-help-workflow-2026-12-18.webp" alt="Quatro painéis: adicionar a dependência Maven, criar o cliente, enviar um arquivo e conferir a listagem." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Depois de criado, um único objeto cliente pode ser compartilhado por todas as threads da sua aplicação. <a class="workflow-map-full" href="/screenshots/sdk-java-get-started-help-workflow-2026-12-18.webp" data-light-href="/screenshots/sdk-java-get-started-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/sdk-java-get-started-help-workflow-2026-12-18-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- **Java 11 ou posterior.** A versão 0.3.0 usa o cliente HTTP do próprio JDK. Projetos que ainda estão no Java 8 precisam ficar na linha 0.2, que não tem as correções da 0.3.0.
- **Uma chave de API.** Crie uma em **Perfil** e depois **Chaves de API**, seguindo [Crie e gerencie uma chave de API](/developers/api-key). Escolha **Backup** ou **Acesso total**, porque o exemplo envia um arquivo e depois o lê de volta. Com **Somente envio**, as chamadas de listagem e de download são recusadas.

## Adicione a dependência

Maven:

```xml
<dependency>
    <groupId>dev.dosya</groupId>
    <artifactId>dosya-java</artifactId>
    <version>0.3.0</version>
</dependency>
```

Gradle (Kotlin DSL):

```kotlin
implementation("dev.dosya:dosya-java:0.3.0")
```

## Primeiro envio

```java
import dev.dosya.sdk.DosyaClient;
import dev.dosya.sdk.model.*;
import java.nio.file.Paths;

public class FirstUpload {
    public static void main(String[] args) throws Exception {
        DosyaClient client = new DosyaClient(System.getenv("DOSYA_API_KEY"));

        String workspaceId = client.workspaces().list().getWorkspaces().get(0).getId();

        UploadResult uploaded = client.upload().file(
                UploadParams.fromPath(workspaceId, Paths.get("report.pdf"))
                        .onProgress(p -> System.out.println(p.getPercent() + "%")));
        String fileId = uploaded.getFile().getId();

        ListFilesResponse listing = client.files().list(
                new ListFilesParams(workspaceId).sort("modified_desc"));
        for (FileListItem f : listing.getFiles()) {
            System.out.println(f.getName() + " " + f.getSizeBytes());
        }

        DownloadLink link = client.download().getUrl(fileId, new DownloadOptions().ttl(600));
        System.out.println(link.getUrl());
    }
}
```

`UploadParams.fromPath` lê o tamanho do disco, e é por isso que `main` declara `throws Exception`. As exceções do próprio SDK são não verificadas.

## Etapas

1. Adicione a dependência dev.dosya:dosya-java 0.3.0 ao seu build Maven ou Gradle.
2. Crie uma chave de API com a permissão Backup ou Acesso total no seu perfil do dosya.
3. Exporte a chave como DOSYA_API_KEY no shell que executa o seu programa Java.
4. Copie a classe FirstUpload para o seu projeto Java e coloque report.pdf no diretório de trabalho.
5. Execute a classe e acompanhe a porcentagem do envio chegar a 100 no console.
6. Confirme que report.pdf aparece no topo da listagem impressa e que o link de download abre o arquivo.

## Ajuste o cliente

Para usar uma URL base própria, tempos limite ou um número de novas tentativas diferente, crie o cliente a partir de `DosyaClientOptions` em vez de usar só a chave. Os padrões são três novas tentativas, tempo limite de conexão de 10 segundos e tempo limite de leitura de 30 segundos. A URL base precisa usar HTTPS, exceto um endereço local de loopback em testes. Depois de criado, o cliente pode ser compartilhado entre threads com segurança.

## Resultado esperado

O console mostra o andamento do envio, uma listagem que começa com `report.pdf` e um link de download pré-assinado que para de funcionar depois do `ttl` que você definiu. O servidor limita essa validade a uma hora.

## Guias relacionados

- [Crie e gerencie uma chave de API](/developers/api-key)
- [Escolha permissão de leitura, envio, backup ou acesso total para a chave de API](/developers/api-key-scopes)
- [Trate erros e novas tentativas nos SDKs do dosya](/developers/sdk-errors-retries)
- [Comece a usar o SDK para JavaScript](/developers/sdk-javascript-get-started)
- [Início rápido da API REST de armazenamento na nuvem](/developers/rest-api-quickstart)
