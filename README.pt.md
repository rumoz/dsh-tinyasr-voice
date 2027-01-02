# dsh-tinyasr-voice

**Reconhecimento de fala local gratuito, rápido e preciso para o [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness), com base na [biblioteca TinyASR de 75 idiomas](https://github.com/dkaraush/tinyasr). Escolha um pacote de idioma antes da instalação no Discover ou adicione mais pacotes na ficha do plugin; a interface e a documentação estão disponíveis em 8 idiomas do DSH.**

[![CI](https://github.com/rumoz/dsh-tinyasr-voice/actions/workflows/ci.yml/badge.svg)](https://github.com/rumoz/dsh-tinyasr-voice/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/rumoz/dsh-tinyasr-voice)](https://github.com/rumoz/dsh-tinyasr-voice/releases)
[![License: GPL-3.0-or-later](https://img.shields.io/badge/license-GPL--3.0--or-later-blue.svg)](LICENSE)
[![DSH 0.4.1-alpha.2](https://img.shields.io/badge/DSH-0.4.1--alpha.2-6f7cf6.svg)](#compatibilidade)

[English](README.md) | [Русский](README.ru.md) | [中文](README.zh.md) | [日本語](README.ja.md) | [Español](README.es.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | Português

![Pré-visualização da Entrada de voz TinyASR: texto ditado e microfone destacado junto a Enviar no campo de mensagem do DeepSeek Harness](docs/preview.webp)

`dsh-tinyasr-voice` é um plugin gratuito e de código aberto que adiciona um botão de microfone ao campo de mensagem do DSH. **Todos os 38 pacotes de idioma atuais do TinyASR — 75 idiomas e variantes de escrita — são suportados.** Escolha uma edição de pacote de idioma no Discover antes de instalar, ou instale qualquer edição e adicione mais pacotes posteriormente na ficha do plugin. Dite num idioma instalado, prima Parar, reveja a transcrição editável no rascunho e envie-a manualmente.

**Um pacote pré-selecionado nunca remove nem desativa idiomas.** Decide apenas qual pacote é transferido primeiro. Todos os idiomas desse pacote continuam disponíveis e selecionáveis na ficha do plugin. Por exemplo, `en-ru-uk` disponibiliza russo e ucraniano, enquanto o inglês tem o seu próprio pacote `en`; depois de os pacotes estarem em cache, alternar de idioma não exige transferências adicionais. Qualquer edição pode adicionar todos os outros pacotes da mesma forma.

> Plugin da comunidade. Sem afiliação nem aprovação da DeepSeek ou da Telegram Messenger.

## Por que escolher a Entrada de voz TinyASR?

- **75 idiomas, um plugin.** O TinyASR upstream disponibiliza 38 pacotes de idioma INT4 atuais (cerca de 30–38 MiB cada) que abrangem 75 idiomas e variantes de escrita. Este plugin DSH oferece todos esses pacotes: escolha uma edição antes da instalação ou mude de idioma e transfira pacotes adicionais na ficha do plugin.
- **Gratuito e de código aberto.** O plugin está licenciado sob GPL-3.0-or-later. Não é necessária qualquer conta, chave API, subscrição ou taxa de nuvem por minuto.
- **Reconhecimento rápido no dispositivo.** O upstream indica até ~155× em tempo real num Apple Silicon M5 Pro (4 threads) e ~65× com WebAssembly de thread única em modo de contexto completo. Medido localmente num Apple M1 Pro, o carregamento de um pacote demora cerca de 0,4 segundos, uma frase de 3,5 segundos é depois transcrita em cerca de 0,7 segundos e uma gravação de 125 segundos em cerca de 7,5 segundos.
- **Texto claro e preciso.** O TinyASR adiciona pontuação e maiúsculas através do `tinypar`. A ficha do modelo original indica uma taxa de erro de palavras (WER) de 5,1 % em FLEURS russo, 7,6 % em Common Voice 17 russo, 5,8 % em FLEURS inglês e 9,9 % em Common Voice 17 inglês; o [benchmark upstream](https://dkaraush.github.io/tinyasr/benchmark.html) abrange todos os pacotes de idioma.
- **Escolha qualquer idioma suportado.** A ficha do plugin lista todos os 75 idiomas e variantes. Ao selecionar um idioma cujo pacote ainda não está em cache, é apresentado **Baixe e prepare** na ficha do fornecedor, com seleção da origem (Hugging Face / HF-Mirror), progresso medido e cancelamento. Os pacotes são verificados por SHA-256, colocados em cache e reutilizados.
- **Interface e documentação em 8 idiomas.** A ficha do plugin e a UI seguem a seleção de idioma do DSH e estão localizadas em inglês, russo, chinês simplificado, japonês, espanhol, francês, alemão e português. Utilize o seletor de idioma acima para abrir o README correspondente.
- **Privado desde a conceção.** O áudio é processado localmente no computador que executa o DSH e nunca é carregado. Apenas os pacotes de modelos são transferidos, a partir da revisão fixada do Hugging Face, antes do reconhecimento; depois disso, o pacote selecionado funciona offline.

## TinyASR upstream em comparação com este plugin

A comparação baseia-se no [README do TinyASR upstream](https://github.com/dkaraush/tinyasr#readme) e neste repositório. O upstream armazena 39 ficheiros `.tzf.gz`; o seu cliente web atual expõe 38 pacotes que abrangem 75 idiomas e variantes, que é o conjunto suportado por este plugin.

| Capacidade | TinyASR upstream | Este plugin DSH |
|---|---|---|
| Idiomas de reconhecimento de fala | 38 pacotes atuais que abrangem **75 idiomas e variantes de escrita** (39 ficheiros `.tzf.gz` no repositório, incluindo o pacote legado `en-fa` não listado pelo cliente web atual) | **Todos os 38 pacotes atuais** através de 38 edições Discover e transferências na ficha do plugin. Escolha um pacote antes da instalação e depois adicione quaisquer outros pacotes selecionando um idioma na ficha do plugin. |
| Identificação de idioma | `tinylid`: 78 idiomas falados, filtrados pelo Silero VAD | `tinylid` escolhe entre os idiomas do pacote ativo, com uma alternativa baseada na probabilidade do áudio bruto para gravações muito curtas. |
| Modo de reconhecimento | Streaming em direto com texto parcial, deteção do fim da intervenção e uma segunda passagem de contexto completo | Grava no navegador e depois transcreve a gravação completa após Parar com a passagem de contexto completo. Temporizador e paragem automática: 1, 2, 3, 5 ou 10 minutos. |
| Saída | Pontuação, maiúsculas, marcas temporais das palavras, divisão em parágrafos | Pontuação, maiúsculas e divisão em parágrafos através do `tinypar`; as marcas temporais das palavras não são mostradas na UI do DSH. |
| Deteção de atividade de voz | Silero VAD integrado | O Silero VAD está incluído e é utilizado pelo TinyASR e pelo `tinylid`. |
| Velocidade | Benchmarks upstream: ~155× em tempo real num Apple M5 Pro (4 threads), ~65× com WASM de thread única | Medido num Apple M1 Pro: ~0,4 s para carregar o pacote, ~0,7 s para uma frase de 3,5 segundos, ~7,5 s para uma gravação de 125 segundos. |
| Runtime | Biblioteca Rust com API C, multi-threading nativo, WebAssembly SIMD e relaxed SIMD | Build WebAssembly oficial de thread única num worker Node.js; não é necessário Python, Rust nem compilador na instalação. |
| Distribuição dos pacotes | Os pacotes de idioma residem no repositório / Hugging Face | 38 edições Discover autónomas incluem o código e os recursos partilhados do plugin; o pacote selecionado `~30–38 MiB` é transferido na ativação ou quando escolhido na ficha do plugin, verificado por SHA-256 e colocado em cache. |
| Licença e custo | Apache-2.0, gratuito e de código aberto | GPL-3.0-or-later; sem conta, chave API, subscrição ou taxa de nuvem por minuto. |

**Diferenças restantes:** Esta integração DSH ainda não apresenta o streaming em direto com texto parcial, os eventos de fim de intervenção nem as marcas temporais por palavra do TinyASR, e utiliza o runtime WebAssembly de thread única em vez de multi-threading nativo. Trata-se de melhorias de UI/runtime, não de cobertura de idiomas em falta.

## Compatibilidade

| Componente | Suporte |
|---|---|
| **Reconhecimento de fala** | **Todos os 38 pacotes atuais do TinyASR — 75 idiomas e variantes de escrita**; idioma selecionado e deteção automática dentro do pacote ativo |
| **Interface e documentação** | **8 idiomas do DSH:** inglês, russo, chinês simplificado, japonês, espanhol, francês, alemão, português |
| **DeepSeek Harness** | **0.4.1-alpha.2** — compilado e testado nesta versão exata |
| Intervalo declarado | `engines.dsh: ^0.4.0-rc.1` (o DSH verifica-o na instalação) |
| Versões mais antigas do DSH | Não suportadas: não incluem o serviço experimental de fala nem a UI de voz usada por este bundle |
| Futuras versões DSH 0.5+ | Não declaradas; o bundle integra pacotes de cliente experimentais 0.4.1-alpha.2 e pode precisar de atualização |
| Node.js | `>=22`; testado no Node `24.22.1` |
| Plataformas de Host | macOS (testado em Apple Silicon); o worker Node.js e o WebAssembly são independentes da plataforma |

A ficha do plugin instalado mostra **TinyASR voice input** / **Голосовой ввод TinyASR**. Se o DSH rejeitar o bundle por incompatibilidade, não contorne a verificação: a API de cliente experimental é sensível à versão.

## Instalação

O repositório é simultaneamente o pacote central partilhado, um conjunto de edições de pacotes de idioma em [`packs/`](packs/) e um índice de mercado de plugins do DSH (`index.json` na raiz do repositório).

### Opção A — Escolher um pacote de idioma no Discover (recomendado)

1. Abra **Plugins** na barra lateral do DSH.
2. Em **Experimental plugins**, ative **Custom plugin indexes**.
3. Abra **Discover → Add index source** e introduza:

   ```text
   git+https://github.com/rumoz/dsh-tinyasr-voice.git
   ```

   O DSH lê o `index.json` a partir do ramo predefinido.
4. Pesquise por **TinyASR**. O Discover mostra **38 edições de pacotes de idioma**, cada uma com os seus idiomas no título, por exemplo **Entrada de voz TinyASR — Inglês** ou **Entrada de voz TinyASR — Chinês**.
5. Selecione a edição para os idiomas de que necessita e clique em **Install**. A confirmação fixa o commit dessa edição e o diretório de origem `packs/<pack-id>`.

Cada edição é um pacote autónomo com o código e os recursos partilhados do plugin e um pacote pré-selecionado. Após a ativação, o pacote escolhido é transferido automaticamente da revisão fixada do Hugging Face (ou HF-Mirror), verificado em relação ao seu SHA-256 e colocado em cache. O progresso e o cancelamento são apresentados na ficha do plugin. Não é necessária qualquer transferência manual.

**Instale uma edição.** Os pacotes de idioma adicionais são adicionados na ficha desse plugin instalado, pelo que não é necessário instalar outra edição em paralelo.

### Opção B — Adicionar o bundle central manualmente

Clone o repositório (ou extraia o arquivo da versão) e selecione o respetivo diretório raiz em **Plugins → Add plugin**:

```bash
git clone https://github.com/rumoz/dsh-tinyasr-voice.git
```

O pacote raiz instala o núcleo partilhado e usa por predefinição o pacote `en-ru-uk`, que é transferido automaticamente na ativação. A instalação do núcleo ocupa cerca de 8 MiB; o pacote de idioma selecionado (~30–38 MiB) é transferido após a ativação e colocado em cache fora do pacote. Para começar com outro pacote a partir de um clone local, adicione em vez disso o diretório correspondente em [`packs/`](packs/). O inglês é disponibilizado pelo pacote dedicado `en`.

O arquivo mais recente do pacote central está anexado às [GitHub Releases](https://github.com/rumoz/dsh-tinyasr-voice/releases). Verifique-o com o `SHA256SUMS.txt` publicado.

## Utilização

1. Clique no **microfone** entre o seletor de modelo e Enviar. Na primeira utilização, permita o acesso ao microfone no macOS e no DSH. Se o pacote selecionado ainda estiver a ser transferido, a ficha do plugin mostra o progresso e o microfone fica disponível quando o pacote estiver pronto.
2. Escolha o **idioma de reconhecimento** na ficha do plugin. Estão listados todos os 75 idiomas e variantes de escrita do TinyASR; mantenha `auto` para detetar o idioma dentro do pacote ativo ou escolha um idioma específico para utilizar esse pacote diretamente.
3. Se o pacote do idioma selecionado ainda não estiver em cache, abra a ficha do plugin e clique em **Baixe e prepare** na ficha do fornecedor TinyASR. Pode escolher Hugging Face, HF-Mirror ou a seleção automática da origem; o progresso, a nova tentativa e o cancelamento são geridos pelos controlos de preparação de fala do DSH.
4. Fale. As gravações com menos de 1,8 segundos são preenchidas com silêncio para que comandos de uma só palavra sejam reconhecidos; a fala mista é tratada dentro dos limites do pacote ativo.
5. Durante a gravação, são apresentados uma forma de onda e um temporizador em direto como `0:05 / 10:00`. Nos últimos 30 segundos, o temporizador passa a ser um aviso, **“Paragem automática em 0:30”** / **“Автостоп через 0:30”**, atualizado a cada segundo.
6. Clique no botão quadrado **Pare e transcreva** para terminar mais cedo. Ao atingir o limite escolhido, a gravação para automaticamente e é transcrita: a transcrição até ao limite é inserida no rascunho e a linha de gravação mantém um aviso de que o limite foi atingido. O corte é visível antecipadamente e nunca silencioso.
7. Utilize a cruz ou `Esc` para cancelar e descartar o áudio. Pode editar o texto inserido antes de enviar; o DSH nunca o envia automaticamente. Se o rascunho mudar durante o reconhecimento, a transcrição é preservada e pode ser inserida na posição do cursor.

O primeiro reconhecimento após o arranque de um pacote carrega o runtime WebAssembly e esse pacote (cerca de 0,4 segundos num Apple M1 Pro); em seguida, uma frase de 3,5 segundos é transcrita em cerca de 0,7 segundos. Uma gravação de 125 segundos foi aceite e transcrita do início ao fim em cerca de 7,5 segundos. Um pacote alemão (`fr-de`) foi transferido a pedido e reconheceu fala alemã tanto explicitamente como automaticamente.

### Definições

Abra **Plugins → TinyASR voice input** para escolher o idioma de reconhecimento (todos os 75 idiomas e variantes, mais `auto`), a duração da gravação (`1`, `2`, `3`, `5` ou `10` minutos), o dispositivo de entrada com pré-visualização do nível em direto e para consultar o estado de transferência e prontidão do fornecedor. O idioma e o microfone são guardados através das definições de fala do DSH no perfil ativo. A duração é guardada no perfil do navegador atual e aplica-se à gravação seguinte.

O idioma predefinido é `auto`. Para fixar um idioma sem a UI, defina `language` na linha `speech-to-text` em `cordis.patch.yml` (qualquer código de idioma suportado ou `auto`) e volte a ligar/recarregue a linha. Ao adicionar uma substituição de perfil, inclua a configuração completa; uma substituição parcial substitui toda a `config` e elimina campos obrigatórios:

```yaml
- id: speech-to-text
  name: "@deepseek-ai/dsh-experimental-speech-to-text"
  config:
    defaultProvider: tinyasr-local
    autoOrder: [tinyasr-local]
    language: pt
```

### Cache de pacotes de idioma

Os metadados dos pacotes estão fixados em [`packs.json`](packs.json): 38 pacotes atuais de `TelegramMessenger/TinyASR`, revisão `cff162d1ec1a8cd3bd18ad1ac893c5718f9a4f98`, com tamanhos exatos em bytes e resumos SHA-256. Um pacote só é escrito depois de a transferência completa corresponder tanto ao tamanho como ao SHA-256.

Os pacotes em cache residem em `$DSH_HOME/cache/tinyasr-voice/packs` (normalmente `~/.dsh/cache/tinyasr-voice/packs`) e são partilhados por todas as edições TinyASR instaladas. Para adicionar um pacote, selecione qualquer um dos seus idiomas na ficha do plugin; depois de transferido, todos os idiomas desse pacote ficam disponíveis sem outra transferência. A configuração `modelOrigins` do fornecedor pode restringir ou alargar as origens de transferência; tanto `https://huggingface.co` como `https://hf-mirror.com` são aceites por predefinição.

### Duração da gravação

Por predefinição, uma gravação pode durar **10 minutos**. Escolha **Duração da gravação** na ficha do plugin: **1, 2, 3, 5 ou 10 minutos**. Não é necessário editar ficheiros de configuração para a utilização normal. A escolha é guardada no perfil do navegador (`localStorage`, chave `dsh.tinyasr-voice.maxDurationSeconds`), aplica-se à gravação seguinte e controla imediatamente o temporizador visível, o aviso de paragem automática, o limite de paragem automática e o tamanho WAV permitido.

Os responsáveis pela implantação podem alterar a duração máxima disponível mantendo estes valores sincronizados:

- `api-speech-to-text.config.maxDurationSeconds` — limite do Remote e do temporizador da UI (predefinição `600`);
- `tinyasr-voice.config.maxDurationSeconds` — limite do worker (predefinição `600`);
- `api-speech-to-text.config.maxAudioBytes` — deve ser pelo menos `maxDurationSeconds * 32000 + 44` (predefinição `20971520`, 20 MiB).

O temporizador e o aviso leem automaticamente o catálogo Remote, e o worker lê o seu próprio limite configurado. Se a preferência do navegador exceder o máximo configurado, o limite efetivo fica restrito ao máximo do catálogo. Gravações mais longas permanecem na memória do navegador e do Host e são transmitidas num único pedido base64, por isso aumente o limite de hardware com cuidado.

### Atualização

Instale a versão mais recente a partir da mesma origem Discover ou obtenha o repositório/release e substitua o bundle local. O intervalo de compatibilidade é verificado novamente. Os pacotes de idioma em cache são partilhados entre versões e não são removidos pelas atualizações; o código partilhado do plugin reside no pacote instalado.

## Privacidade e segurança

- A captura do microfone, a reamostragem para 16 kHz e a codificação WAV são efetuadas no cliente DSH.
- A gravação WAV é enviada apenas para o DSH Remote autenticado local e para o fornecedor `tinyasr-local` local ao host. O código de reconhecimento não faz pedidos de rede.
- O único acesso à rede é a transferência de pacotes de idioma a pedido a partir das origens Hugging Face configuradas. Nenhum modelo de idioma é transferido até uma edição ser ativada ou um pacote de idioma ser preparado na ficha do plugin; depois de um pacote estar em cache, o reconhecimento funciona offline. O áudio nunca é enviado para nenhum lugar.
- O áudio não é escrito no registo de sessão do DSH nem em qualquer ficheiro; apenas o texto que decidir enviar passa a fazer parte da conversa. O áudio temporário permanece na memória e o worker termina após cinco minutos de inatividade, na desativação do plugin ou imediatamente quando o reconhecimento é cancelado.
- O plugin executa código Host fidedigno dentro do DSH, tal como qualquer bundle DSH. Reveja o código-fonte em [src/](src/) ou instale a partir do commit fixado no índice.
- Para comunicar uma vulnerabilidade, siga [SECURITY.md](SECURITY.md); não anexe áudio privado nem credenciais a um issue público.

## Arquitetura e estrutura do repositório

A estrutura segue as convenções de pacotes do DSH: ficheiros de runtime criados em `src/`, exportações compiladas do pacote em `lib/`, testes e fixtures em `tests/`, metadados de apresentação localizados em `locale/`, edições de pacotes de idioma geradas em `packs/` e um índice estático do mercado de plugins na raiz do repositório.

| Caminho | Finalidade |
|---|---|
| [`src/index.js`](src/index.js) | Fornecedor Host `tinyasr-local` para `ctx.speechToText`: ciclo de vida do worker sensível ao pacote, fila, cancelamento, estado de preparação/transferência, libertação em inatividade e duração configurada. |
| [`src/packs.js`](src/packs.js) | Validação do catálogo de pacotes fixado, verificações do cache persistente, transferência HTTP com progresso, alternativa entre origens e verificação de tamanho e SHA-256. |
| [`src/worker.js`](src/worker.js) | Ponte Node.js `worker_threads` para a API C/WebAssembly do TinyASR para o pacote selecionado: carregamento do modelo, `tinylid` dentro do pacote, `tinyasr_file_*`, validação WAV, preenchimento com silêncio. |
| [`src/voice-ui.client.js`](src/voice-ui.client.js) | Fork MIT modificado do cliente DSH `@deepseek-ai/dsh-experimental-client-ui-voice-input` 0.4.1-alpha.2: temporizador, aviso de 30 segundos, aviso de paragem automática, seletor de duração, nomes legíveis de todos os 75 idiomas, textos em oito idiomas, definições associadas a este plugin. |
| [`lib/`](lib/) | Resultado de `npm run build`; versionado para que as instalações Git/npm funcionem sem uma etapa de compilação. As exportações do pacote apontam para aqui. |
| [`cordis.patch.yml`](cordis.patch.yml) | Registo da raiz/núcleo: configuração do fornecedor `defaultPack: en-ru-uk`, `autoDownload: true`, os Hosts `speech-to-text` e `api-speech-to-text` fornecidos e a linha de cliente partilhada. |
| [`packs.json`](packs.json) | Catálogo fixado dos 38 pacotes de idioma upstream atuais: IDs, ficheiros, códigos de idioma, tamanhos, resumos SHA-256, revisão do Hugging Face e origens. |
| [`packs/<id>/`](packs/) | 38 edições Discover autónomas geradas. Cada uma inclui o código e os recursos partilhados do plugin, além de metadados localizados, pré-visualização, ícone e um patch que seleciona `defaultPack` para transferência automática. |
| [`models/`](models/) | Recursos TinyASR partilhados incluídos no núcleo: Silero VAD, `tinypar` e `tinylid` (gzip, SHA-256 verificado). Os pacotes de idioma não são armazenados no Git. |
| [`runtime/`](runtime/) | Builds WebAssembly originais do TinyASR 10, sem alterações (SIMD relaxed e fallback SIMD). |
| [`locale/*.json`](locale/) | Título e descrição do Plugin Manager em todos os oito idiomas do DSH: `en`, `ru`, `zh`, `ja`, `es`, `fr`, `de`, `pt`. |
| [`docs/`](docs/) | Imagem de pré-visualização do plugin (`preview.webp`) e documentos de detalhe localizados com uma única imagem, referenciados por `meta.detail`. |
| [`scripts/build.mjs`](scripts/build.mjs) | Copia `src/*.js` para `lib/*.js` e verifica a identidade do cliente. |
| [`scripts/build-variants.mjs`](scripts/build-variants.mjs) | Regenera todas as 38 edições `packs/<id>/` a partir de `packs.json`. |
| [`scripts/build-index.mjs`](scripts/build-index.mjs) | Cria o `index.json` do Discover a partir das edições geradas e de um commit fixado. |
| [`scripts/check-client.mjs`](scripts/check-client.mjs) | Verificações estáticas do contrato dos marcadores do fork de cliente e da atualidade do artefacto compilado. |
| [`scripts/check-packs.mjs`](scripts/check-packs.mjs) | Valida o catálogo de 38 pacotes, as edições geradas, os recursos partilhados do núcleo e o índice com 38 entradas. |
| [`scripts/check-localization.mjs`](scripts/check-localization.mjs) | Valida os oito ficheiros de locale, as oito traduções do README, os seletores de idioma e os documentos de detalhe com uma única imagem. |
| [`scripts/verify-assets.mjs`](scripts/verify-assets.mjs) | Verifica o SHA-256 dos ficheiros partilhados de modelos e WASM. |
| [`scripts/transcribe.mjs`](scripts/transcribe.mjs) | CLI de diagnóstico que utiliza o mesmo `lib/worker.js` e o mesmo cache de pacotes que o fornecedor. |
| [`tests/provider-smoke.mjs`](tests/provider-smoke.mjs) | Testes reproduzíveis RU/EN, encaminhamento de pacotes/estado não preparado, fila, libertação em inatividade e cancelamento. |
| [`tests/pack-download-smoke.mjs`](tests/pack-download-smoke.mjs) | Testes HTTP locais para progresso, alternativa entre origens, rejeição por SHA-256 e reutilização do cache. |
| [`index.json`](index.json) | Formato 1 do índice de mercado de plugins do DSH para Discover: 38 edições de pacotes de idioma fixadas a um commit e a `engines.dsh`. |
| [`.github/workflows/`](.github/workflows/) | CI em pushes/PRs e artefactos de lançamento acionados por tags (`.tgz` + `SHA256SUMS.txt`). |

### Compilação e testes

Requisitos: Node.js 22 ou mais recente e npm. O núcleo partilhado não tem dependências de runtime npm. O conjunto de testes necessita dos pacotes `en-ru-uk` e `en`; utiliza cópias em cache se existirem ou transfere-os da revisão fixada.

```bash
npm ci
npm run build
npm run check
npm pack
```

`npm run check` executa a compilação, as verificações do contrato do fork de cliente, as verificações de localização/pré-visualização, as verificações do catálogo e das edições de pacotes, a verificação das somas de controlo dos recursos partilhados, os testes smoke do fornecedor e os testes de transferência de pacotes. Para diagnosticar uma gravação diretamente:

```bash
node scripts/transcribe.mjs /absolute/path/recording.wav auto en-ru-uk
node scripts/transcribe.mjs /absolute/path/recording.wav de fr-de
```

A entrada tem de ser um WAV PCM16 canónico de 16 kHz mono. Os testes verificam: deteção automática RU/EN; comandos curtos “Привет!” e “Hello!”; encaminhamento de pacotes e estado não preparado; fila, cancelamento, libertação do worker em inatividade; progresso da transferência de pacotes, alternativa entre origens, rejeição por SHA-256 e reutilização do cache. Uma verificação de integração manual num Apple M1 Pro transferiu também o pacote `fr-de`, alternou o worker entre `en-ru-uk` e `fr-de` e reconheceu fala alemã em cerca de 0,6 segundos.

Os responsáveis pela manutenção regeneram as edições Discover e o índice ao adicionar pacotes ou ao lançar uma versão:

```bash
npm run build:variants
git add packs && git commit -m "chore: regenerate pack editions"
npm run build:index -- --commit "$(git rev-parse HEAD)"
git add index.json && git commit -m "chore: publish pack index"
```

## Limitações

- **O TinyASR é ASR, não TTS.** Nem o modelo nem `dkaraush/tinyasr` conseguem ler texto em voz alta. O DSH tem uma funcionalidade separada **Read aloud** que usa o DeepSeek TTS e não está relacionada com este plugin.
- **Uma edição Discover por instalação.** Instale uma edição de pacote de idioma; adicione mais pacotes na respetiva ficha do plugin em vez de instalar uma segunda edição. Todos os 38 pacotes upstream atuais estão disponíveis. O 39.º ficheiro legado `en-fa.tzf.gz` do repositório não é listado pelo cliente web atual do upstream e não é disponibilizado aqui.
- **A primeira utilização de um novo pacote requer uma transferência.** O núcleo partilhado é pequeno; cada pacote ocupa ~30–38 MiB e é transferido na ativação ou quando selecionado na ficha. É necessária uma ligação de rede ao Hugging Face ou ao HF-Mirror até o pacote estar em cache; os pacotes em cache funcionam offline. Todas as transferências estão fixadas a uma revisão e são verificadas por tamanho e SHA-256.
- Uma única gravação usa a duração selecionada na ficha do plugin (**1, 2, 3, 5 ou 10 minutos; predefinição 10**). Ao atingir o limite escolhido, a gravação atual para com um aviso prévio e uma notificação posterior à paragem; para continuar, grave outro fragmento e este será inserido na posição do cursor. O máximo do lado do servidor é configurável conforme descrito acima.
- Sair da janela do DSH ou ocultar o separador cancela uma gravação ativa sem qualquer mensagem. Termine o ditado antes de mudar de aplicação.
- O streaming parcial em direto, a paragem automática no fim da intervenção e as marcas temporais por palavra do TinyASR upstream ainda não são apresentados nesta UI do DSH. A gravação para manualmente ou na duração selecionada.
- Os textos do temporizador, avisos, notificações, definições e ficha do plugin estão localizados para todos os oito idiomas da UI do DSH: inglês, russo, chinês simplificado, japonês, espanhol, francês, alemão e português. Os diagnósticos de erro do Host do fornecedor TinyASR são escritos em russo e aparecem sob o prefixo de falha localizado.
- O plugin utiliza pacotes experimentais do DSH 0.4.1-alpha.2 e um fork de cliente compilado. Uma atualização do DSH exige atualizar o fork e voltar a executar as verificações; `engines.dsh` impede deliberadamente uma instalação não verificada em 0.5+.
- Não ative o bundle **Voice Input** original (`@deepseek-ai/dsh-experimental-voice-input-bundle`) em conjunto com este plugin: ambos registam as linhas `speech-to-text` e `api-speech-to-text`. Se o Voice Input estiver ativado, desative-o primeiro.
- Não se pressupõe qualquer suporte oficial da DeepSeek ou da Telegram. O TinyASR e os seus modelos são Apache-2.0; o plugin é GPL-3.0-or-later.

## Licença

O plugin é distribuído sob **GPL-3.0-or-later**. O TinyASR e os seus modelos/runtime são distribuídos sob **Apache-2.0**. Consulte [LICENSE](LICENSE) e [LICENSE.tinyasr](LICENSE.tinyasr). O Silero VAD é MIT ([LICENSE.silero-vad](LICENSE.silero-vad)). A parte do navegador é um fork modificado do cliente de entrada de voz do DSH licenciado sob MIT ([LICENSE.dsh-client-ui-voice-input](LICENSE.dsh-client-ui-voice-input)); as modificações estão listadas em [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

Origem dos modelos: [TelegramMessenger/TinyASR](https://huggingface.co/TelegramMessenger/TinyASR), revisão `cff162d1ec1a8cd3bd18ad1ac893c5718f9a4f98`. Origem do runtime: [dkaraush/tinyasr](https://github.com/dkaraush/tinyasr), commit `8fe38ebb62eb4a3e20956a19eebe41331d333bcf`. Os resumos dos pacotes estão em [`packs.json`](packs.json); os resumos dos recursos partilhados estão em [`models/README.md`](models/README.md) e [`runtime/README.md`](runtime/README.md).

Consulte [CHANGELOG.md](CHANGELOG.md) para o histórico de versões, [CONTRIBUTING.md](CONTRIBUTING.md) para o fluxo de desenvolvimento e [SECURITY.md](SECURITY.md) para a comunicação privada de vulnerabilidades.
