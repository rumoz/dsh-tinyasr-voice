# dsh-tinyasr-voice

**Reconhecimento de fala local gratuito, rápido e preciso para o [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness), com base na [biblioteca TinyASR de 75 idiomas](https://github.com/dkaraush/tinyasr). Este bundle reconhece russo e inglês; a interface e a documentação estão disponíveis em 8 idiomas do DSH.**

[![CI](https://github.com/rumoz/dsh-tinyasr-voice/actions/workflows/ci.yml/badge.svg)](https://github.com/rumoz/dsh-tinyasr-voice/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/rumoz/dsh-tinyasr-voice)](https://github.com/rumoz/dsh-tinyasr-voice/releases)
[![License: GPL-3.0-or-later](https://img.shields.io/badge/license-GPL--3.0--or-later-blue.svg)](LICENSE)
[![DSH 0.4.0-rc.1](https://img.shields.io/badge/DSH-0.4.0--rc.1-6f7cf6.svg)](#compatibilidade)

[English](README.md) | [Русский](README.ru.md) | [中文](README.zh.md) | [日本語](README.ja.md) | [Español](README.es.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | Português

![Pré-visualização da Entrada de voz TinyASR: texto ditado e microfone destacado junto a Enviar no campo de mensagem do DeepSeek Harness](docs/preview.webp)

`dsh-tinyasr-voice` é um plugin gratuito e de código aberto que adiciona um botão de microfone ao campo de mensagem do DSH. Dite uma tarefa em russo ou inglês, prima Parar, reveja a transcrição editável no rascunho e envie-a manualmente. O áudio é processado no seu computador e nunca é enviado a um serviço na nuvem.

> Plugin da comunidade. Sem afiliação nem aprovação da DeepSeek ou da Telegram Messenger.

## Por que escolher a Entrada de voz TinyASR?

- **Baseado num motor multilingue robusto.** O TinyASR upstream abrange **75 idiomas e variantes de escrita** em **38 pacotes INT4 compactos** (cerca de 30–38 MiB cada), com um runtime Rust/WASM sem dependências e precisão competitiva. Este bundle DSH inclui um único pacote — `en-ru-uk` — e disponibiliza atualmente o reconhecimento de russo e inglês.
- **Gratuito e de código aberto.** O plugin está licenciado sob GPL-3.0-or-later. Não é necessária qualquer conta, chave API, subscrição ou taxa de nuvem por minuto.
- **Reconhecimento rápido no dispositivo.** O upstream indica até ~155× em tempo real num Apple Silicon M5 Pro (4 threads) e ~65× com WebAssembly de thread única em modo de contexto completo. Medido localmente num Apple M1 Pro, o carregamento dos modelos incluídos demora cerca de 0,4 segundos, uma frase de 3,5 segundos é depois transcrita em cerca de 0,7 segundos e uma gravação de 125 segundos em cerca de 7,5 segundos.
- **Texto claro e preciso.** O TinyASR adiciona pontuação e maiúsculas através do `tinypar`. A ficha do modelo original indica uma taxa de erro de palavras (WER) de 5,1 % em FLEURS russo, 7,6 % em Common Voice 17 russo, 7,8 % em FLEURS inglês e 13,5 % em Common Voice 17 inglês. As nossas fixtures de fumo reproduzíveis são transcritas com a redação exata.
- **Escolha o idioma de reconhecimento.** O reconhecimento suporta **russo e inglês**, quer automaticamente (`auto`) quer explicitamente (`ru` / `en`) na ficha do plugin. O modelo incluído `en-ru-uk` contém também pesos de ucraniano, mas este plugin expõe deliberadamente apenas russo e inglês para reconhecimento.
- **Interface e documentação em 8 idiomas.** A ficha do plugin e a UI seguem a seleção de idioma do DSH e estão localizadas em inglês, russo, chinês simplificado, japonês, espanhol, francês, alemão e português. Utilize o seletor de idioma acima para abrir o README correspondente.
- **Privado desde a conceção.** O áudio é processado localmente no computador que executa o DSH e nunca é carregado para um serviço de nuvem.

## TinyASR upstream em comparação com este plugin

A comparação abaixo baseia-se no [README do TinyASR upstream](https://github.com/dkaraush/tinyasr#readme) e no código deste repositório. Deixa explícito o âmbito deste bundle DSH.

| Capacidade | TinyASR upstream | Este plugin DSH |
|---|---|---|
| Idiomas de reconhecimento de fala | **75 idiomas e variantes de escrita** em 38 pacotes INT4 (cerca de 30–38 MiB cada) | **Russo e inglês** através do pacote incluído `en-ru-uk`. Os pesos de ucraniano estão presentes nesse pacote, mas não são expostos; os outros 37 pacotes não estão incluídos nem são descarregados. |
| Identificação de idioma | `tinylid`: 78 idiomas falados, filtrados pelo Silero VAD | `tinylid` escolhe entre russo e inglês (mais uma alternativa baseada na probabilidade para gravações curtas). |
| Modo de reconhecimento | Streaming em direto com texto parcial, deteção do fim da intervenção e uma segunda passagem de contexto completo | Grava no navegador e depois transcreve a gravação completa após Parar com a passagem de contexto completo. Temporizador e paragem automática: 1, 2, 3, 5 ou 10 minutos. |
| Saída | Pontuação, maiúsculas, marcas temporais das palavras, divisão em parágrafos | Pontuação, maiúsculas e divisão em parágrafos através do `tinypar`; as marcas temporais das palavras não são mostradas na UI do DSH. |
| Deteção de atividade de voz | Silero VAD integrado | O Silero VAD é utilizado pelo TinyASR e pelo `tinylid`. |
| Velocidade | Benchmarks upstream: ~155× em tempo real num Apple M5 Pro (4 threads), ~65× com WASM de thread única | Medido num Apple M1 Pro: ~0,4 s para carregar o modelo, ~0,7 s para uma frase de 3,5 segundos, ~7,5 s para uma gravação de 125 segundos. |
| Runtime | Biblioteca Rust com API C, multi-threading nativo, WebAssembly SIMD e relaxed SIMD | Build WebAssembly oficial de thread única num worker Node.js; não é necessário Python, Rust nem compilador na instalação. |
| Licença e custo | GPL-3.0-or-later, gratuito e de código aberto | GPL-3.0-or-later; sem conta, chave API, subscrição ou taxa de nuvem por minuto. |

**O que isto significa:** O TinyASR como projeto é multilingue, mas este bundle inclui atualmente apenas `en-ru-uk` e expõe deliberadamente apenas russo e inglês. Adicionar mais pacotes de idiomas do TinyASR é o próximo passo natural para este plugin; a tabela mantém explícito o âmbito atual.

## Compatibilidade

| Componente | Suporte |
|---|---|
| **Reconhecimento de fala** | **Russo e inglês** (`auto`, `ru`, `en`); modelo TinyASR `en-ru-uk` incluído. O TinyASR upstream suporta 75 idiomas através de pacotes adicionais. |
| **Interface e documentação** | **8 idiomas do DSH:** inglês, russo, chinês simplificado, japonês, espanhol, francês, alemão, português |
| **DeepSeek Harness** | **0.4.0-rc.1** — compilado e testado nesta versão exata |
| Intervalo declarado | `engines.dsh: ^0.4.0-rc.1` (o DSH verifica-o na instalação) |
| Versões mais antigas do DSH | Não suportadas: não incluem o serviço experimental de fala nem a UI de voz usada por este bundle |
| Futuras versões DSH 0.5+ | Não declaradas; o bundle integra pacotes de cliente experimentais 0.4.0-rc.1 e pode precisar de atualização |
| Node.js | `>=22`; testado no Node `24.22.1` |
| Plataformas de Host | macOS (testado em Apple Silicon); o worker Node.js e o WebAssembly são independentes da plataforma |

A ficha do plugin instalado mostra **TinyASR voice input** / **Голосовой ввод TinyASR**. Se o DSH rejeitar o bundle por incompatibilidade, não contorne a verificação: a API de cliente experimental é sensível à versão.

## Instalação

O repositório é simultaneamente um bundle DSH e um índice de mercado de plugins (`index.json` na raiz do repositório).

### Opção A — Instalar a partir do separador Discover do DSH (recomendado)

1. Abra **Plugins** na barra lateral do DSH.
2. Em **Experimental plugins**, ative **Custom plugin indexes**.
3. Abra **Discover → Add index source** e introduza:

   ```text
   git+https://github.com/rumoz/dsh-tinyasr-voice.git
   ```

   O DSH lê o `index.json` a partir do ramo predefinido.
4. Selecione **TinyASR voice input** e clique em **Install**. A confirmação mostra o commit Git fixado; confirme-o.

O DSH verifica `engines.dsh` antes de instalar. O pacote Git inclui os ficheiros dos modelos, pelo que não é necessário um passo separado de transferência dos modelos.

### Opção B — Adicionar o bundle manualmente

Clone o repositório (ou extraia o pacote tar da versão) e selecione o respetivo diretório raiz em **Plugins → Add plugin**:

```bash
git clone https://github.com/rumoz/dsh-tinyasr-voice.git
```

O diretório raiz é o bundle: `cordis.patch.yml`, `lib/`, `models/`, `runtime/` e `locale/` estão todos lá dentro. Não é necessário Python, Rust nem compilador. A instalação ocupa cerca de 41 MiB, na sua maioria os modelos TinyASR incluídos.

O arquivo empacotado mais recente está anexado às [GitHub Releases](https://github.com/rumoz/dsh-tinyasr-voice/releases). Verifique-o com o `SHA256SUMS.txt` publicado.

## Utilização

1. Clique no **microfone** entre o seletor de modelo e Enviar. Na primeira utilização, permita o acesso ao microfone no macOS e no DSH.
2. Fale em russo ou inglês. O idioma falado é detetado automaticamente pelo `tinylid` (com uma alternativa baseada na probabilidade do áudio bruto para gravações muito curtas); as gravações com menos de 1,8 segundos são preenchidas com silêncio para que comandos de uma só palavra sejam reconhecidos. A fala mista russo-inglês é reconhecida no idioma dominante.
3. Durante a gravação, são apresentados uma forma de onda e um temporizador em direto como `0:05 / 10:00`. Nos últimos 30 segundos, o temporizador passa a ser um aviso, **“Paragem automática em 0:30”** / **“Автостоп через 0:30”**, atualizado a cada segundo.
4. Clique no botão quadrado **Pare e transcreva** para terminar mais cedo. Ao atingir o limite de 10 minutos, a gravação para automaticamente e é transcrita: a transcrição até ao limite é inserida no rascunho e a linha de gravação mantém o aviso **“Limite de gravação atingido. A transcrição até ao limite foi inserida no rascunho; grave novamente para continuar.”** (a tradução em russo está incluída). O limite é, por isso, visível antecipadamente e nunca silencioso.
5. Utilize a cruz ou `Esc` para cancelar e descartar o áudio. Pode editar o texto inserido antes de enviar; o DSH nunca o envia automaticamente. Se o rascunho mudar durante o reconhecimento, a transcrição é preservada e pode ser inserida na posição do cursor.

O silêncio ou ruído sem fala apresenta **“Nenhuma fala reconhecida”**. O primeiro reconhecimento após o arranque do worker carrega o runtime WebAssembly e os modelos (cerca de 0,4 segundos num Apple M1 Pro); em seguida, uma frase de 3,5 segundos é transcrita em cerca de 0,7 segundos. Uma gravação de 125 segundos foi aceite e transcrita do início ao fim em cerca de 7,5 segundos.

### Definições

Abra **Plugins → TinyASR voice input** para escolher o idioma de reconhecimento (`auto`, russo ou inglês), a duração da gravação (`1`, `2`, `3`, `5` ou `10` minutos), o dispositivo de entrada com pré-visualização do nível em direto e para consultar o estado atual do fornecedor. O idioma e o microfone são guardados através das definições de fala do DSH no perfil ativo. A duração é guardada no perfil do navegador atual e aplica-se à gravação seguinte.

O idioma predefinido é `auto`. Para fixar um idioma sem a UI, defina `language` na linha `speech-to-text` em `cordis.patch.yml` (valores `auto`, `ru`, `en`) e volte a ligar/recarregue a linha. Ao adicionar uma substituição de perfil, inclua a configuração completa; uma substituição parcial substitui toda a `config` e elimina campos obrigatórios:

```yaml
- id: speech-to-text
  name: "@deepseek-ai/dsh-experimental-speech-to-text"
  config:
    defaultProvider: tinyasr-local
    autoOrder: [tinyasr-local]
    language: ru
```

### Duração da gravação

Por predefinição, uma gravação pode durar **10 minutos**. Escolha **Duração da gravação** na ficha do plugin: **1, 2, 3, 5 ou 10 minutos**. Não é necessário editar ficheiros de configuração para a utilização normal. A escolha é guardada no perfil do navegador (`localStorage`, chave `dsh.tinyasr-voice.maxDurationSeconds`), aplica-se à gravação seguinte e controla imediatamente o temporizador visível, o aviso de paragem automática, o limite de paragem automática e o tamanho WAV permitido.

Os responsáveis pela implantação podem alterar a duração máxima disponível mantendo estes valores sincronizados:

- `api-speech-to-text.config.maxDurationSeconds` — limite do Remote e do temporizador da UI (predefinição `600`);
- `tinyasr-voice.config.maxDurationSeconds` — limite do worker (predefinição `600`);
- `api-speech-to-text.config.maxAudioBytes` — deve ser pelo menos `maxDurationSeconds * 32000 + 44` (predefinição `20971520`, 20 MiB).

O temporizador e o aviso leem automaticamente o catálogo Remote, e o worker lê o seu próprio limite configurado. Se a preferência do navegador exceder o máximo configurado, o limite efetivo fica restrito ao máximo do catálogo. Gravações mais longas permanecem na memória do navegador e do Host e são transmitidas num único pedido base64, por isso aumente o limite de hardware com cuidado.

### Atualização

Instale a versão mais recente a partir da mesma origem Discover ou obtenha o repositório/release e substitua o bundle local. O intervalo de compatibilidade é verificado novamente. Os perfis em cache não são alterados pelas atualizações; os modelos residem no pacote instalado.

## Privacidade e segurança

- A captura do microfone, a reamostragem para 16 kHz e a codificação WAV são efetuadas no cliente DSH.
- A gravação WAV é enviada apenas para o DSH Remote autenticado local e para o fornecedor `tinyasr-local` local ao host. O fornecedor e o worker (`src/index.js`, `src/worker.js`) não fazem pedidos de rede.
- O áudio não é escrito no registo de sessão do DSH nem em qualquer ficheiro; apenas o texto que decidir enviar passa a fazer parte da conversa. O áudio temporário permanece na memória e o worker termina após cinco minutos de inatividade, na desativação do plugin ou imediatamente quando o reconhecimento é cancelado.
- O plugin executa código Host fidedigno dentro do DSH, tal como qualquer bundle DSH. Reveja o código-fonte em [src/](src/) ou instale a partir do commit fixado no índice.
- Para comunicar uma vulnerabilidade, siga [SECURITY.md](SECURITY.md); não anexe áudio privado nem credenciais a um issue público.

## Arquitetura e estrutura do repositório

A estrutura segue as convenções de pacotes do DSH: ficheiros de runtime criados em `src/`, exportações compiladas do pacote em `lib/`, testes e fixtures em `tests/`, metadados de apresentação localizados em `locale/` e um índice estático do mercado de plugins na raiz do repositório.

| Caminho | Finalidade |
|---|---|
| [`src/index.js`](src/index.js) | Fornecedor Host `tinyasr-local` para `ctx.speechToText`: registo do fornecedor, fila, cancelamento, libertação em inatividade, duração configurada. |
| [`src/worker.js`](src/worker.js) | Ponte Node.js `worker_threads` para a API C/WebAssembly do TinyASR: carregamento de modelos, `tinylid_detect`/`tinylid_predict`, `tinyasr_file_*`, validação WAV, preenchimento com silêncio. |
| [`src/voice-ui.client.js`](src/voice-ui.client.js) | Fork MIT modificado do cliente DSH `@deepseek-ai/dsh-experimental-client-ui-voice-input` 0.4.0-rc.1: temporizador, aviso de 30 segundos, aviso de paragem automática, seletor de duração da gravação (1/2/3/5/10 min, guardado por perfil do navegador), textos em oito idiomas, definições associadas a este plugin. |
| [`lib/`](lib/) | Resultado de `npm run build`; versionado para que as instalações Git/npm funcionem sem uma etapa de compilação. As exportações do pacote apontam para aqui. |
| [`cordis.patch.yml`](cordis.patch.yml) | Regista o fornecedor e liga os Hosts `speech-to-text` e `api-speech-to-text` fornecidos, bem como o cliente deste bundle. A linha `ui-voice-input` original é substituída pelo cliente deste plugin com temporizador. |
| [`models/`](models/) | Pacote INT4 `en-ru-uk` do TinyASR fixado, Silero VAD, `tinypar`, `tinylid` (ficheiros gzip, SHA-256 verificado). |
| [`runtime/`](runtime/) | Builds WebAssembly originais do TinyASR 10, sem alterações (SIMD relaxed e fallback SIMD). |
| [`locale/*.json`](locale/) | Título e descrição do Plugin Manager em todos os oito idiomas do DSH: `en`, `ru`, `zh`, `ja`, `es`, `fr`, `de`, `pt`. |
| [`docs/`](docs/) | Imagem de pré-visualização do plugin (`preview.webp`) e documentos de detalhe localizados com uma única imagem, referenciados por `meta.detail`. |
| [`scripts/build.mjs`](scripts/build.mjs) | Copia `src/*` para `lib/*` e verifica se o id do módulo de cliente corresponde ao nome do pacote. |
| [`scripts/check-client.mjs`](scripts/check-client.mjs) | Verificações estáticas do contrato dos marcadores do fork de cliente e da atualidade do artefacto compilado. |
| [`scripts/check-localization.mjs`](scripts/check-localization.mjs) | Valida os oito ficheiros de locale, as oito traduções do README, os seletores de idioma e os documentos de detalhe com uma única imagem. |
| [`scripts/verify-assets.mjs`](scripts/verify-assets.mjs) | Verifica o SHA-256 de todos os ficheiros de modelos e WASM. |
| [`scripts/transcribe.mjs`](scripts/transcribe.mjs) | CLI de diagnóstico que utiliza o mesmo `lib/worker.js` que o fornecedor. |
| [`tests/provider-smoke.mjs`](tests/provider-smoke.mjs) | Testes reproduzíveis com fixtures sintéticas RU/EN (frases longas e curtas), fila, libertação em inatividade e cancelamento. |
| [`index.json`](index.json) | Formato 1 do índice de mercado de plugins do DSH para Discover; versão fixada a um commit e a `engines.dsh`. |
| [`.github/workflows/`](.github/workflows/) | CI em pushes/PRs e artefactos de lançamento acionados por tags (`.tgz` + `SHA256SUMS.txt`). |

### Compilação e testes

Requisitos: Node.js 22 ou mais recente e npm. Não são necessárias dependências em runtime; os modelos e o WASM são fornecidos com o pacote.

```bash
npm ci
npm run build
npm run check
npm pack
```

`npm run check` executa a compilação, as verificações do contrato do fork de cliente, as verificações de localização e pré-visualização, a verificação das somas de controlo dos recursos e os testes smoke do fornecedor. Para diagnosticar uma gravação diretamente:

```bash
node scripts/transcribe.mjs /absolute/path/recording.wav auto
```

A entrada tem de ser um WAV PCM16 canónico de 16 kHz mono. Os testes verificam: deteção automática de russo e inglês; comandos curtos “Привет!” e “Hello!”; áudio de 125 segundos aceite e transcrito; fila, cancelamento, libertação do worker em inatividade e propagação do limite configurado.

## Limitações

- **O TinyASR é ASR, não TTS.** Nem o modelo nem `dkaraush/tinyasr` conseguem ler texto em voz alta. O DSH tem uma funcionalidade separada **Read aloud** que usa o DeepSeek TTS e não está relacionada com este plugin.
- **Nem todos os idiomas do TinyASR upstream estão incluídos.** O plugin inclui apenas `en-ru-uk` e reconhece russo e inglês; o upstream suporta 75 idiomas através de outros 37 pacotes. Adicioná-los exigiria incluí-los ou descarregá-los e verificá-los a pedido, além de um seletor de idiomas mais amplo. O streaming parcial em direto e as marcas temporais por palavra também ainda não são apresentados nesta UI do DSH.
- Uma única gravação usa a duração selecionada na ficha do plugin (**1, 2, 3, 5 ou 10 minutos; predefinição 10**). Ao atingir o limite escolhido, a gravação atual para com um aviso prévio e uma notificação posterior à paragem; para continuar, grave outro fragmento e este será inserido na posição do cursor. O máximo do lado do servidor é configurável conforme descrito acima.
- Sair da janela do DSH ou ocultar o separador cancela uma gravação ativa sem qualquer mensagem. Termine o ditado antes de mudar de aplicação.
- Os textos do temporizador, avisos, notificações, definições e ficha do plugin estão localizados para todos os oito idiomas da UI do DSH: inglês, russo, chinês simplificado, japonês, espanhol, francês, alemão e português. Estes são idiomas da interface; o reconhecimento de fala em si só está disponível em russo e inglês. Os diagnósticos de erro do Host do fornecedor TinyASR são escritos em russo e aparecem sob o prefixo de falha localizado.
- O plugin utiliza pacotes experimentais do DSH 0.4.0-rc.1 e um fork de cliente compilado. Uma atualização do DSH exige atualizar o fork e voltar a executar as verificações; `engines.dsh` impede deliberadamente uma instalação não verificada em 0.5+.
- Não ative o bundle **Voice Input** original (`@deepseek-ai/dsh-experimental-voice-input-bundle`) em conjunto com este plugin: ambos registam as linhas `speech-to-text` e `api-speech-to-text`. Se o Voice Input estiver ativado, desative-o primeiro.
- Não se pressupõe qualquer suporte oficial da DeepSeek ou da Telegram. O TinyASR e os seus modelos são GPL-3.0-or-later; o plugin também é GPL-3.0-or-later.

## Licença

O plugin e os modelos/runtime do TinyASR são distribuídos sob **GPL-3.0-or-later**. Consulte [LICENSE](LICENSE) e [LICENSE.tinyasr](LICENSE.tinyasr). O Silero VAD é MIT ([LICENSE.silero-vad](LICENSE.silero-vad)). A parte do navegador é um fork modificado do cliente de entrada de voz do DSH licenciado sob MIT ([LICENSE.dsh-client-ui-voice-input](LICENSE.dsh-client-ui-voice-input)); as modificações estão listadas em [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

Origem dos modelos: [TelegramMessenger/TinyASR](https://huggingface.co/TelegramMessenger/TinyASR), revisão `7a22af6ecb5b28aab96afb92be6b528b079a4d7d`. Origem do runtime: [dkaraush/tinyasr](https://github.com/dkaraush/tinyasr), commit `39021c5372df3d311c9968583c60331e03ab097b`. Os resumos exatos estão em [`models/README.md`](models/README.md) e [`runtime/README.md`](runtime/README.md).

Consulte [CHANGELOG.md](CHANGELOG.md) para o histórico de versões, [CONTRIBUTING.md](CONTRIBUTING.md) para o fluxo de desenvolvimento e [SECURITY.md](SECURITY.md) para a comunicação privada de vulnerabilidades.
