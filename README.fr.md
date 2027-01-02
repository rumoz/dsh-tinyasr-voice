# dsh-tinyasr-voice

**Reconnaissance vocale locale gratuite, rapide et précise pour [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness), propulsée par la [bibliothèque TinyASR de 75 langues](https://github.com/dkaraush/tinyasr). Choisissez un pack de langues avant l’installation dans Discover ou ajoutez d’autres packs dans la fiche du plugin ; l’interface et la documentation sont disponibles dans les 8 langues de DSH.**

[![CI](https://github.com/rumoz/dsh-tinyasr-voice/actions/workflows/ci.yml/badge.svg)](https://github.com/rumoz/dsh-tinyasr-voice/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/rumoz/dsh-tinyasr-voice)](https://github.com/rumoz/dsh-tinyasr-voice/releases)
[![License: GPL-3.0-or-later](https://img.shields.io/badge/license-GPL--3.0--or-later-blue.svg)](LICENSE)
[![DSH 0.4.1-alpha.2](https://img.shields.io/badge/DSH-0.4.1--alpha.2-6f7cf6.svg)](#compatibilité)

[English](README.md) | [Русский](README.ru.md) | [中文](README.zh.md) | [日本語](README.ja.md) | [Español](README.es.md) | Français | [Deutsch](README.de.md) | [Português](README.pt.md)

![Aperçu de Saisie vocale TinyASR : texte dicté et micro mis en évidence à côté d’Envoyer dans le champ de message de DeepSeek Harness](docs/preview.webp)

`dsh-tinyasr-voice` est un plugin gratuit et open source qui ajoute un bouton micro au champ de rédaction des messages de DSH. **Les 38 packs de langues TinyASR actuels sont pris en charge — 75 langues et variantes d’écriture.** Choisissez une édition de pack de langues dans Discover avant l’installation, ou installez n’importe quelle édition et ajoutez d’autres packs plus tard dans la fiche du plugin. Dictez dans une langue installée, appuyez sur Arrêter, relisez la transcription modifiable dans le brouillon et envoyez-la vous-même.

**Un pack présélectionné ne supprime ni ne désactive jamais de langues.** Il détermine seulement quel pack est téléchargé en premier. Toutes les langues de ce pack restent disponibles et sélectionnables dans la fiche du plugin. Par exemple, `en-ru-uk` expose le russe et l’ukrainien, tandis que l’anglais dispose de son propre pack `en` ; une fois les packs en cache, passer d’une langue à l’autre ne nécessite aucun téléchargement supplémentaire. N’importe quelle édition peut ajouter tous les autres packs de la même manière.

> Plugin communautaire. Sans affiliation ni approbation de DeepSeek ou de Telegram Messenger.

## Pourquoi TinyASR voice input ?

- **75 langues, un seul plugin.** TinyASR en amont fournit 38 packs de langues INT4 actuels (~30–38 Mio chacun) couvrant 75 langues et variantes d’écriture. Ce plugin DSH propose chacun de ces packs : choisissez une édition avant l’installation ou changez de langue et téléchargez des packs supplémentaires dans la fiche du plugin.
- **Gratuit et open source.** Le plugin est sous licence GPL-3.0-or-later. Aucun compte, clé API, abonnement ou frais cloud à la minute n’est requis.
- **Reconnaissance rapide sur l’appareil.** Les mesures en amont rapportent jusqu’à ~155× le temps réel sur Apple Silicon M5 Pro (4 threads) et ~65× avec WebAssembly mono-thread en mode contexte complet. Mesurés localement sur un Apple M1 Pro, le chargement d’un pack prend environ 0,4 seconde, une phrase de 3,5 secondes est ensuite transcrite en environ 0,7 seconde, et un enregistrement de 125 secondes en environ 7,5 secondes.
- **Un texte clair et précis.** TinyASR ajoute la ponctuation et les majuscules grâce à `tinypar`. La fiche du modèle en amont indique un WER de 5,1 % sur FLEURS russe, 7,6 % sur Common Voice 17 russe, 5,8 % sur FLEURS anglais et 9,9 % sur Common Voice 17 anglais ; le [benchmark](https://dkaraush.github.io/tinyasr/benchmark.html) en amont couvre chaque pack de langues.
- **Choisissez n’importe quelle langue prise en charge.** La fiche du plugin liste les 75 langues et variantes. La sélection d’une langue dont le pack n’est pas encore en cache affiche **Téléchargez et préparez** dans la fiche du fournisseur, avec choix de la source (Hugging Face / HF-Mirror), progression mesurée et annulation. Les packs sont vérifiés par SHA-256, mis en cache et réutilisés.
- **Interface et documentation en 8 langues.** La fiche du plugin et l’interface suivent la sélection de langue de DSH et sont localisées en anglais, russe, chinois simplifié, japonais, espagnol, français, allemand et portugais. Utilisez le sélecteur de langue ci-dessus pour ouvrir le README correspondant.
- **Privé par conception.** L’audio est traité localement sur la machine qui exécute DSH et n’est jamais téléversé. Seuls les packs de modèles sont téléchargés, depuis la révision Hugging Face épinglée, avant la reconnaissance ; ensuite, le pack sélectionné fonctionne hors ligne.

## TinyASR en amont face à ce plugin

La comparaison s’appuie sur le [README de TinyASR en amont](https://github.com/dkaraush/tinyasr#readme) et sur ce dépôt. En amont, 39 fichiers `.tzf.gz` sont stockés ; son client web actuel expose 38 packs couvrant 75 langues et variantes, soit l’ensemble pris en charge par ce plugin.

| Capacité | TinyASR en amont | Ce plugin DSH |
|---|---|---|
| Langues de reconnaissance vocale | 38 packs actuels couvrant **75 langues et variantes d’écriture** (39 fichiers `.tzf.gz` dans le dépôt, dont le pack hérité `en-fa` non listé par le client web actuel) | **Les 38 packs actuels** via 38 éditions Discover et des téléchargements dans la fiche. Choisissez un pack avant l’installation, puis ajoutez n’importe quel autre pack en sélectionnant une langue dans la fiche du plugin. |
| Identification de la langue | `tinylid` : 78 langues parlées, filtrées par Silero VAD | `tinylid` choisit parmi les langues du pack actif, avec un repli par probabilité sur l’audio brut pour les clips très courts. |
| Mode de reconnaissance | Streaming en direct avec texte partiel, détection de fin de tour et une seconde passe en contexte complet | Enregistre dans le navigateur, puis transcrit l’enregistrement complet après Arrêter avec la passe en contexte complet. Minuteur et arrêt automatique : 1, 2, 3, 5 ou 10 minutes. |
| Sortie | Ponctuation, majuscules, horodatages par mot, découpage en paragraphes | Ponctuation, majuscules et découpage en paragraphes via `tinypar` ; les horodatages par mot ne sont pas affichés dans l’interface DSH. |
| Détection d’activité vocale | Silero VAD intégré | Silero VAD est intégré et utilisé par TinyASR et `tinylid`. |
| Vitesse | Benchmarks en amont : ~155× le temps réel sur Apple M5 Pro (4 threads), ~65× avec WASM mono-thread | Mesuré sur Apple M1 Pro : ~0,4 s de chargement du pack, ~0,7 s pour une phrase de 3,5 secondes, ~7,5 s pour un enregistrement de 125 secondes. |
| Runtime | Bibliothèque Rust avec API C, multithreading natif, WebAssembly SIMD et SIMD relaxed | Build WebAssembly officiel mono-thread dans un worker Node.js ; aucun Python, Rust ou compilateur n’est nécessaire au moment de l’installation. |
| Distribution des packs | Les packs de langues résident dans le dépôt / Hugging Face | 38 éditions Discover autonomes embarquent le code et les ressources partagés du plugin ; le pack sélectionné de `~30–38 MiB` est téléchargé à l’activation ou lorsqu’il est choisi dans la fiche du plugin, vérifié par SHA-256 et mis en cache. |
| Licence et coût | Apache-2.0, gratuit et open source | GPL-3.0-or-later ; aucun compte, clé API, abonnement ou frais cloud à la minute. |

**Différences restantes :** cette intégration DSH n’expose pas encore le streaming partiel en direct de TinyASR, les événements de fin de tour ni les horodatages par mot, et elle utilise le runtime WebAssembly mono-thread plutôt que le multithreading natif. Ce sont des améliorations d’interface/de runtime, pas une couverture linguistique manquante.

## Compatibilité

| Composant | Prise en charge |
|---|---|
| **Reconnaissance vocale** | **Les 38 packs TinyASR actuels — 75 langues et variantes d’écriture** ; langue sélectionnée et détection automatique dans le pack actif |
| **Interface et documentation** | **8 langues DSH :** anglais, russe, chinois simplifié, japonais, espagnol, français, allemand et portugais |
| **DeepSeek Harness** | **0.4.1-alpha.2** — compilé et testé sur cette version exacte |
| Plage déclarée | `engines.dsh: ^0.4.0-rc.1` (DSH la vérifie à l’installation) |
| Anciennes versions de DSH | Non prises en charge : elles ne disposent pas du service vocal expérimental ni de l’interface vocale utilisés par ce bundle |
| Futures versions de DSH 0.5+ | Non déclarées ; le bundle s’appuie sur des paquets client expérimentaux 0.4.1-alpha.2 et pourrait nécessiter une mise à jour |
| Node.js | `>=22` ; testé sur Node `24.22.1` |
| Plateformes de l’hôte | macOS (testé sur Apple Silicon) ; le worker Node.js et WebAssembly sont indépendants de la plateforme |

La fiche du plugin installé affiche **TinyASR voice input** / **Голосовой ввод TinyASR**. Si DSH rejette le bundle pour incompatibilité, ne contournez pas la vérification : l’API client expérimentale est sensible aux versions.

## Installation

Le dépôt est à la fois le paquet central partagé, un ensemble d’éditions de packs de langues dans [`packs/`](packs/) et un index de marché de plugins DSH (`index.json` à la racine du dépôt).

### Option A — Choisir un pack de langues dans Discover (recommandée)

1. Ouvrez **Plugins** dans la barre latérale de DSH.
2. Sous **Experimental plugins**, activez **Custom plugin indexes**.
3. Ouvrez **Discover → Add index source** et saisissez :

   ```text
   git+https://github.com/rumoz/dsh-tinyasr-voice.git
   ```

   DSH lit `index.json` depuis la branche par défaut.
4. Recherchez **TinyASR**. Discover affiche **38 éditions de packs de langues**, chacune intitulée avec ses langues, par exemple **TinyASR voice input — English** ou **TinyASR voice input — Chinese**.
5. Sélectionnez l’édition correspondant aux langues souhaitées et cliquez sur **Install**. La confirmation épingle le commit de cette édition et le répertoire source `packs/<pack-id>`.

Chaque édition est un paquet autonome contenant le code et les ressources partagés du plugin ainsi qu’un pack présélectionné. Après activation, le pack choisi est téléchargé automatiquement depuis la révision Hugging Face épinglée (ou HF-Mirror), vérifié par son SHA-256 et mis en cache. La progression et l’annulation sont affichées dans la fiche du plugin. Aucun téléchargement manuel n’est nécessaire.

**Installez une seule édition.** Les packs de langues supplémentaires s’ajoutent dans la fiche du plugin installé, il n’est donc pas nécessaire d’installer une autre édition en parallèle.

### Option B — Ajouter le bundle central manuellement

Clonez le dépôt (ou extrayez l’archive de la version) et sélectionnez son répertoire racine dans **Plugins → Add plugin** :

```bash
git clone https://github.com/rumoz/dsh-tinyasr-voice.git
```

Le paquet racine installe le cœur partagé et utilise par défaut le pack `en-ru-uk`, téléchargé automatiquement à l’activation. L’installation du cœur pèse environ 8 Mio ; le pack de langues sélectionné (~30–38 Mio) est téléchargé après l’activation et mis en cache en dehors du paquet. Pour démarrer avec un autre pack depuis un clone local, ajoutez plutôt le répertoire correspondant sous [`packs/`](packs/). L’anglais est fourni par le pack dédié `en`.

La dernière archive packagée du cœur est jointe aux [GitHub Releases](https://github.com/rumoz/dsh-tinyasr-voice/releases). Vérifiez-la à l’aide du `SHA256SUMS.txt` publié.

## Utilisation

1. Cliquez sur le **micro** situé entre le sélecteur de modèle et le bouton Envoyer. À la première utilisation, autorisez l’accès au microphone dans macOS et dans DSH. Si le pack sélectionné est encore en cours de téléchargement, la fiche du plugin affiche la progression et le microphone devient disponible lorsqu’il est prêt.
2. Choisissez la **langue de reconnaissance** dans la fiche du plugin. Les 75 langues et variantes d’écriture de TinyASR sont listées ; laissez `auto` pour détecter la langue dans le pack actif, ou choisissez une langue précise pour utiliser directement ce pack.
3. Si le pack de la langue sélectionnée n’est pas encore en cache, ouvrez la fiche du plugin et cliquez sur **Téléchargez et préparez** dans la fiche du fournisseur TinyASR. Vous pouvez choisir Hugging Face, HF-Mirror ou la sélection automatique de la source ; la progression, les nouvelles tentatives et l’annulation sont gérées par les contrôles de préparation vocale de DSH.
4. Parlez. Les clips de moins de 1,8 seconde sont complétés par du silence afin de reconnaître les commandes d’un seul mot ; la parole multilingue est gérée dans les limites du pack actif.
5. Pendant l’enregistrement, une forme d’onde et un minuteur en direct tel que `0:05 / 10:00` sont affichés. Durant les 30 dernières secondes, le minuteur devient un avertissement, **« Arrêt automatique dans 0:30 »** / **« Auto-stop in 0:30 »**, actualisé chaque seconde.
6. Cliquez sur le bouton carré **Arrêtez et transcrivez** pour terminer plus tôt. À la limite choisie, l’enregistrement s’arrête automatiquement et est transcrit : la transcription jusqu’à la limite est insérée dans le brouillon et la ligne d’enregistrement conserve un avis indiquant que la limite a été atteinte. La coupure est visible à l’avance et jamais silencieuse.
7. Utilisez la croix ou `Esc` pour annuler et abandonner l’audio. Vous pouvez modifier le texte inséré avant de l’envoyer ; DSH ne l’envoie jamais automatiquement. Si le brouillon change pendant la reconnaissance, la transcription est conservée et peut être insérée à la position du curseur.

La première reconnaissance après le démarrage d’un pack charge le runtime WebAssembly et ce pack (environ 0,4 seconde sur un Apple M1 Pro) ; une phrase de 3,5 secondes est ensuite transcrite en environ 0,7 seconde. Un enregistrement de 125 secondes a été accepté et transcrit de bout en bout en environ 7,5 secondes. Un pack d’allemand (`fr-de`) a été téléchargé à la demande et a reconnu la parole allemande de manière explicite et automatique.

### Paramètres

Ouvrez **Plugins → TinyASR voice input** pour choisir la langue de reconnaissance (les 75 langues et variantes plus `auto`), la durée d’enregistrement (`1`, `2`, `3`, `5` ou `10` minutes), le périphérique d’entrée avec un aperçu du niveau en direct, et consulter l’état de téléchargement/préparation du fournisseur. La langue et le microphone sont enregistrés via les paramètres vocaux de DSH dans le profil actif. La durée est enregistrée dans le profil de navigateur actuel et s’applique à l’enregistrement suivant.

La langue par défaut est `auto`. Pour fixer une langue sans passer par l’interface, définissez `language` sur la ligne `speech-to-text` dans `cordis.patch.yml` (n’importe quel code de langue pris en charge, ou `auto`) et reconnectez ou rechargez la ligne. Lors de l’ajout d’une surcharge de profil, incluez la configuration complète ; une surcharge partielle remplace tout le `config` et supprime des champs obligatoires :

```yaml
- id: speech-to-text
  name: "@deepseek-ai/dsh-experimental-speech-to-text"
  config:
    defaultProvider: tinyasr-local
    autoOrder: [tinyasr-local]
    language: fr
```

### Cache des packs de langues

Les métadonnées des packs sont épinglées dans [`packs.json`](packs.json) : 38 packs actuels de `TelegramMessenger/TinyASR`, révision `cff162d1ec1a8cd3bd18ad1ac893c5718f9a4f98`, avec tailles exactes en octets et empreintes SHA-256. Un pack n’est écrit qu’une fois que le téléchargement complet correspond à la fois à la taille et au SHA-256.

Les packs en cache se trouvent sous `$DSH_HOME/cache/tinyasr-voice/packs` (généralement `~/.dsh/cache/tinyasr-voice/packs`) et sont partagés par toutes les éditions TinyASR installées. Pour ajouter un pack, sélectionnez n’importe laquelle de ses langues dans la fiche du plugin ; une fois téléchargé, toutes les langues de ce pack deviennent disponibles sans autre téléchargement. La configuration `modelOrigins` du fournisseur peut restreindre ou étendre les origines de téléchargement ; `https://huggingface.co` et `https://hf-mirror.com` sont acceptées par défaut.

### Durée d’enregistrement

Par défaut, un enregistrement peut durer **10 minutes**. Choisissez **Durée d’enregistrement** dans la fiche du plugin : **1, 2, 3, 5 ou 10 minutes**. Aucun fichier de configuration ne doit être modifié pour un usage normal. Le choix est stocké dans le profil du navigateur (`localStorage`, clé `dsh.tinyasr-voice.maxDurationSeconds`), s’applique à l’enregistrement suivant et pilote immédiatement le minuteur visible, l’avertissement d’arrêt automatique, la coupure par arrêt automatique et la taille WAV autorisée.

Les personnes qui déploient le plugin peuvent modifier la durée maximale disponible en maintenant ces valeurs synchronisées :

- `api-speech-to-text.config.maxDurationSeconds` — limite du minuteur distant et de l’interface (par défaut `600`) ;
- `tinyasr-voice.config.maxDurationSeconds` — limite du worker (par défaut `600`) ;
- `api-speech-to-text.config.maxAudioBytes` — doit être au moins égal à `maxDurationSeconds * 32000 + 44` (par défaut `20971520`, 20 Mio).

Le minuteur et l’avertissement lisent automatiquement le catalogue Remote, et le worker lit sa propre limite configurée. Si la préférence du navigateur dépasse le maximum configuré, la limite effective est écrêtée au maximum du catalogue. Les enregistrements plus longs restent en mémoire dans le navigateur et l’hôte et sont transmis en une seule requête base64 ; augmentez donc la limite matérielle avec prudence.

### Mise à jour

Installez la version plus récente depuis la même source Discover, ou récupérez le dépôt ou la version et remplacez le bundle local. La plage de compatibilité est vérifiée à nouveau. Les packs de langues en cache sont partagés entre les versions et ne sont pas supprimés par les mises à jour ; le code partagé du plugin se trouve dans le paquet installé.

## Confidentialité et sécurité

- La capture du microphone, le rééchantillonnage à 16 kHz et l’encodage WAV sont effectués dans le client DSH.
- L’enregistrement WAV n’est envoyé qu’au Remote DSH local authentifié et au fournisseur `tinyasr-local` local à l’hôte. Le code de reconnaissance n’effectue aucune requête réseau.
- Le seul accès réseau est le téléchargement à la demande du pack de langues depuis les origines Hugging Face configurées. Aucun modèle de langue n’est téléchargé tant qu’une édition n’a pas été activée ou qu’un pack de langues n’a pas été préparé dans la fiche du plugin ; une fois un pack en cache, la reconnaissance fonctionne hors ligne. L’audio n’est jamais envoyé où que ce soit.
- L’audio n’est écrit ni dans le journal de session de DSH ni dans aucun fichier ; seul le texte que vous choisissez d’envoyer fait partie de la conversation. L’audio temporaire reste en mémoire et le worker s’arrête après cinq minutes d’inactivité, à la désactivation du plugin ou immédiatement lorsque la reconnaissance est annulée.
- Le plugin exécute du code hôte de confiance dans DSH, comme tous les bundles DSH. Examinez le code source dans [src/](src/) ou installez depuis le commit épinglé dans l’index.
- Pour signaler une vulnérabilité, suivez [SECURITY.md](SECURITY.md) ; ne joignez pas d’audio privé ni d’identifiants à une issue publique.

## Architecture et structure du dépôt

La structure suit les conventions des paquets DSH : fichiers d’exécution sources dans `src/`, exports de paquet compilés dans `lib/`, tests et fixtures dans `tests/`, métadonnées d’affichage localisées dans `locale/`, éditions de packs de langues générées dans `packs/`, et un index statique du marché de plugins à la racine du dépôt.

| Chemin | Rôle |
|---|---|
| [`src/index.js`](src/index.js) | Fournisseur hôte `tinyasr-local` pour `ctx.speechToText` : cycle de vie du worker tenant compte des packs, file d’attente, annulation, état de préparation/téléchargement, libération en cas d’inactivité et durée configurée. |
| [`src/packs.js`](src/packs.js) | Validation du catalogue de packs épinglé, vérifications du cache persistant, téléchargement HTTP avec progression, repli d’origine, vérification de la taille et du SHA-256. |
| [`src/worker.js`](src/worker.js) | Pont `worker_threads` de Node.js vers l’API C/WebAssembly de TinyASR pour le pack sélectionné : chargement des modèles, `tinylid` dans le pack, `tinyasr_file_*`, validation WAV, complément par silence. |
| [`src/voice-ui.client.js`](src/voice-ui.client.js) | Fork modifié sous licence MIT du client `@deepseek-ai/dsh-experimental-client-ui-voice-input` 0.4.1-alpha.2 de DSH : minuteur, avertissement à 30 secondes, avis d’arrêt automatique, sélecteur de durée, noms lisibles pour les 75 langues, chaînes en huit langues, paramètres propres à ce plugin. |
| [`lib/`](lib/) | Sortie de build de `npm run build` ; versionnée afin que les installations Git/npm fonctionnent sans étape de build. Les exports du paquet pointent ici. |
| [`cordis.patch.yml`](cordis.patch.yml) | Enregistrement racine/cœur : configuration du fournisseur `defaultPack: en-ru-uk`, `autoDownload: true`, les hôtes `speech-to-text` et `api-speech-to-text` fournis et la ligne du client partagé. |
| [`packs.json`](packs.json) | Catalogue épinglé des 38 packs de langues actuels en amont : IDs, fichiers, codes de langue, tailles, empreintes SHA-256, révision Hugging Face et origines. |
| [`packs/<id>/`](packs/) | 38 éditions Discover autonomes générées. Chacune embarque le code et les ressources partagés du plugin, ainsi que des métadonnées localisées, un aperçu, une icône et un patch sélectionnant `defaultPack` pour le téléchargement automatique. |
| [`models/`](models/) | Ressources TinyASR partagées intégrées au cœur : Silero VAD, `tinypar` et `tinylid` (gzip, SHA-256 vérifié). Les packs de langues ne sont pas stockés dans Git. |
| [`runtime/`](runtime/) | 10 builds WebAssembly TinyASR non modifiés en amont (SIMD relaxed et repli SIMD). |
| [`locale/*.json`](locale/) | Titre et description du Plugin Manager dans les huit langues de DSH : `en`, `ru`, `zh`, `ja`, `es`, `fr`, `de`, `pt`. |
| [`docs/`](docs/) | Image d’aperçu du plugin (`preview.webp`) et documents de détail localisés en une seule image référencés par `meta.detail`. |
| [`scripts/build.mjs`](scripts/build.mjs) | Copie `src/*.js` vers `lib/*.js` et vérifie l’identité du client. |
| [`scripts/build-variants.mjs`](scripts/build-variants.mjs) | Régénère les 38 éditions `packs/<id>/` à partir de `packs.json`. |
| [`scripts/build-index.mjs`](scripts/build-index.mjs) | Construit l’`index.json` de Discover à partir des éditions générées et d’un commit épinglé. |
| [`scripts/check-client.mjs`](scripts/check-client.mjs) | Vérifications statiques du contrat pour les marqueurs du fork client et la fraîcheur des artefacts compilés. |
| [`scripts/check-packs.mjs`](scripts/check-packs.mjs) | Valide le catalogue de 38 packs, les éditions générées, les ressources du cœur partagé et l’index de 38 entrées. |
| [`scripts/check-localization.mjs`](scripts/check-localization.mjs) | Valide les huit fichiers de locale, les huit traductions du README, les sélecteurs de langue et les documents de détail en une seule image. |
| [`scripts/verify-assets.mjs`](scripts/verify-assets.mjs) | Vérifie le SHA-256 des fichiers partagés de modèle et WASM. |
| [`scripts/transcribe.mjs`](scripts/transcribe.mjs) | Diagnostic CLI utilisant le même `lib/worker.js` et le même cache de packs que le fournisseur. |
| [`tests/provider-smoke.mjs`](tests/provider-smoke.mjs) | Tests RU/EN reproductibles, routage des packs/état non préparé, mise en file d’attente, libération en cas d’inactivité et annulation. |
| [`tests/pack-download-smoke.mjs`](tests/pack-download-smoke.mjs) | Tests HTTP locaux pour la progression, le repli d’origine, le rejet SHA-256 et la réutilisation du cache. |
| [`index.json`](index.json) | Format 1 de l’index du marché de plugins DSH pour Discover : 38 éditions de packs de langues épinglées sur un commit et `engines.dsh`. |
| [`.github/workflows/`](.github/workflows/) | CI sur les pushes/PR et artefacts de version déclenchés par tag (`.tgz` + `SHA256SUMS.txt`). |

### Build et tests

Prérequis : Node.js 22 ou plus récent et npm. Le cœur partagé n’a aucune dépendance npm à l’exécution. La suite de tests a besoin des packs `en-ru-uk` et `en` ; elle utilise des copies en cache si elles existent ou les télécharge depuis la révision épinglée.

```bash
npm ci
npm run build
npm run check
npm pack
```

`npm run check` exécute le build, les vérifications du contrat du fork client, les vérifications de localisation/aperçu, les vérifications du catalogue de packs et des éditions, la vérification des sommes de contrôle des ressources partagées, les tests de fumée du fournisseur et les tests de téléchargement des packs. Pour diagnostiquer un enregistrement directement :

```bash
node scripts/transcribe.mjs /absolute/path/recording.wav auto en-ru-uk
node scripts/transcribe.mjs /absolute/path/recording.wav de fr-de
```

L’entrée doit être un WAV PCM16 mono 16 kHz canonique. Les tests vérifient : la détection automatique RU/EN ; les commandes courtes « Привет! » et « Hello! » ; le routage des packs et l’état non préparé ; la mise en file d’attente, l’annulation, la libération du worker en cas d’inactivité ; la progression du téléchargement des packs, le repli d’origine, le rejet SHA-256 et la réutilisation du cache. Une vérification d’intégration manuelle sur un Apple M1 Pro a aussi téléchargé le pack `fr-de`, basculé les workers entre `en-ru-uk` et `fr-de` et reconnu la parole allemande en ~0,6 seconde.

Les mainteneurs régénèrent les éditions Discover et l’index lorsqu’ils ajoutent des packs ou publient une version :

```bash
npm run build:variants
git add packs && git commit -m "chore: regenerate pack editions"
npm run build:index -- --commit "$(git rev-parse HEAD)"
git add index.json && git commit -m "chore: publish pack index"
```

## Limitations

- **TinyASR est un ASR, pas un TTS.** Ni le modèle ni `dkaraush/tinyasr` ne peuvent lire du texte à voix haute. DSH dispose d’une fonction distincte **Read aloud** utilisant DeepSeek TTS, sans rapport avec ce plugin.
- **Une édition Discover par installation.** Installez une édition de pack de langues ; ajoutez d’autres packs dans sa fiche du plugin plutôt que d’installer une seconde édition. Les 38 packs actuels en amont sont disponibles. Le 39e fichier hérité `en-fa.tzf.gz` du dépôt n’est pas listé par le client web actuel en amont et n’est pas proposé.
- **La première utilisation d’un nouveau pack nécessite un téléchargement.** Le cœur partagé est petit ; chaque pack pèse ~30–38 Mio et se télécharge à l’activation ou lorsqu’il est sélectionné dans la fiche. Une connexion réseau à Hugging Face ou HF-Mirror est nécessaire tant que le pack n’est pas en cache ; les packs en cache fonctionnent hors ligne. Tous les téléchargements sont épinglés à une révision et vérifiés par taille et SHA-256.
- Un seul enregistrement utilise la durée sélectionnée dans la fiche du plugin (**1, 2, 3, 5 ou 10 minutes ; 10 par défaut**). À la limite choisie, l’enregistrement en cours s’arrête après un avertissement préalable et avec un avis après l’arrêt ; pour continuer, enregistrez un autre fragment qui sera inséré à la position du curseur. Le maximum côté serveur est configurable comme décrit ci-dessus.
- Changer de fenêtre ou d’onglet de DSH, ou masquer l’onglet, annule un enregistrement actif sans message. Terminez la dictée avant de changer d’application.
- Le streaming partiel en direct, l’arrêt automatique de fin de tour et les horodatages par mot de TinyASR en amont ne sont pas encore exposés dans cette interface DSH. L’enregistrement s’arrête manuellement ou à la durée sélectionnée.
- Les chaînes du minuteur, de l’avertissement, de l’avis, des paramètres et de la fiche du plugin sont localisées dans les huit langues de l’interface DSH : anglais, russe, chinois simplifié, japonais, espagnol, français, allemand et portugais. Les diagnostics d’erreur de l’hôte du fournisseur TinyASR sont rédigés en russe et apparaissent sous le préfixe d’échec localisé.
- Le plugin utilise des paquets DSH 0.4.1-alpha.2 expérimentaux et un fork client compilé. Une mise à jour de DSH nécessite la mise à jour du fork et la réexécution des vérifications ; `engines.dsh` empêche délibérément une installation non vérifiée sur 0.5+.
- N’activez pas le bundle **Voice Input** d’origine (`@deepseek-ai/dsh-experimental-voice-input-bundle`) en même temps que ce plugin : tous deux enregistrent les lignes `speech-to-text` et `api-speech-to-text`. Si Voice Input est activé, désactivez-le d’abord.
- Aucune prise en charge officielle de DeepSeek ou de Telegram n’est sous-entendue. TinyASR et ses modèles sont sous Apache-2.0 ; le plugin est sous GPL-3.0-or-later.

## Licence

Le plugin est distribué sous **GPL-3.0-or-later**. TinyASR ainsi que ses modèles et son runtime sont distribués sous **Apache-2.0**. Voir [LICENSE](LICENSE) et [LICENSE.tinyasr](LICENSE.tinyasr). Silero VAD est sous MIT ([LICENSE.silero-vad](LICENSE.silero-vad)). La partie navigateur est un fork modifié du client de saisie vocale de DSH sous licence MIT ([LICENSE.dsh-client-ui-voice-input](LICENSE.dsh-client-ui-voice-input)) ; les modifications sont listées dans [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

Source des modèles : [TelegramMessenger/TinyASR](https://huggingface.co/TelegramMessenger/TinyASR), révision `cff162d1ec1a8cd3bd18ad1ac893c5718f9a4f98`. Source du runtime : [dkaraush/tinyasr](https://github.com/dkaraush/tinyasr), commit `8fe38ebb62eb4a3e20956a19eebe41331d333bcf`. Les empreintes des packs sont dans [`packs.json`](packs.json) ; celles des ressources partagées sont dans [`models/README.md`](models/README.md) et [`runtime/README.md`](runtime/README.md).

Voir [CHANGELOG.md](CHANGELOG.md) pour l’historique des versions, [CONTRIBUTING.md](CONTRIBUTING.md) pour le flux de travail de développement et [SECURITY.md](SECURITY.md) pour le signalement privé des vulnérabilités.
