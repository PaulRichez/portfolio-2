'use strict';
/**
 * Migration service for project data
 */

export default ({ strapi }) => ({
  async populateProjectsData() {
    try {
      console.log('Starting projects data population...');

      const projectsData = [
        {
          title: "ng-cursor",
          archived: true,
          image: "assets/images/archives/ng-cursor.png",
          link_npm: `https://www.npmjs.com/package/ng-cursor`,
          github_link: "https://github.com/PaulRichez/libCreator/tree/master/projects/paulrichez/ng-cursor",
          description: `### A simple Angular directive to choose the \`cursor\` CSS property

This Angular directive allows you to dynamically set the CSS \`cursor\` property on any HTML element.  
By applying the directive with an input value, you can easily control the appearance of the mouse cursor  
(e.g. \`pointer\`, \`default\`, \`help\`, etc.) based on context or interaction needs.  
It’s lightweight, reusable, and integrates seamlessly with Angular templates.`,
          link_demo: "https://lib-creator.vercel.app/ng-cursor",
          ranking: 9,
          codings: ["Angular", "JavaScript"]
        },
        {
          title: "EasyTerminal",
          archived: true,
          image: "assets/images/archives/easyterminal.png",
          link_demo: "https://easy-terminal.vercel.app/",
          description: `Un simple terminal écrit en vanilla JS sans aucune dépendance.`,
          github_link: "https://github.com/PaulRichez/easy-terminal",
          link_npm: "https://www.npmjs.com/package/easy-terminal",
          ranking: 8,
          codings: ["JavaScript", "HTML", "CSS"]
        },
        {
          title: "Plugin Strapi — Route Permission (v4)",
          image: "assets/images/route-permission-v4.jpg",
          link_demo: null,
          description: `Plugin **Strapi 4** qui **synchronise automatiquement les permissions de rôles depuis la configuration des routes serveur** — plus besoin de les redéfinir à la main dans l'admin à chaque déploiement.`,
          github_link: "https://github.com/PaulRichez/strapi4-plugin-route-permission",
          link_npm: "https://www.npmjs.com/package/strapi-plugin-server-route-permission",
          ranking: 5,
          codings: ["Strapi", "Node.js"]
        },
        {
          title: "Plugin Strapi — Route Permission (v5)",
          image: "assets/images/route-permission-v5.jpg",
          link_demo: null,
          description: `Version **Strapi 5** de mon plugin Route Permission : synchronisation automatique des permissions de rôles depuis la configuration des routes serveur. **Migré moi-même depuis la v4** en suivant les breaking changes de Strapi 5.`,
          github_link: "https://github.com/PaulRichez/strapi5-plugin-route-permission",
          link_npm: "https://www.npmjs.com/package/strapi5-plugin-route-permission",
          ranking: 4,
          codings: ["Strapi", "TypeScript", "Node.js"]
        },
        {
          title: "Plugin Strapi — Upload Permission",
          image: "assets/images/upload-permission.png",
          link_demo: null,
          description: `Plugin **Strapi 5** qui **protège la route publique de téléchargement des fichiers**. Par défaut, Strapi sert chaque fichier de \`/uploads\` à quiconque connaît son adresse. Ici, une seule fonction décide de servir le fichier ou de le refuser, avec l'utilisateur déjà identifié.

Un seul middleware côté serveur, sans dépendance. La version d'origine, pour **Strapi 4**, reste disponible : [strapi-upload-permission](https://github.com/PaulRichez/strapi-upload-permission).`,
          github_link: "https://github.com/PaulRichez/strapi-plugin-upload-permission",
          link_npm: "https://www.npmjs.com/package/strapi-plugin-upload-permission",
          ranking: 5,
          codings: ["Strapi", "Node.js"]
        },
        {
          title: "Strapi Models Relation Diagram",
          image: "assets/images/models-relation-diagram.jpg",
          link_demo: null,
          description: `Plugin **Strapi 4** qui **génère un diagramme entité-relation** de vos collections et composants (champs + relations), directement dans l'admin Strapi. Affichage personnalisable : visibilité des éléments, mise en page, style des liens.`,
          github_link: "https://github.com/PaulRichez/models-relation-diagram",
          link_npm: "https://www.npmjs.com/package/strapi4-models-relation-diagram",
          ranking: 5,
          codings: ["Strapi", "JavaScript"]
        },
        {
          title: "Plugin Strapi — Unused Media",
          image: "assets/images/unused-media.jpg",
          link_demo: null,
          description: `Plugin **Strapi 5** que j'ai créé pour combler un manque de l'écosystème : il **repère les médias inutilisés** de la Media Library — les fichiers rattachés à aucun contenu (entrées, composants, dynamic zones) — en croisant les relations internes de Strapi, puis affiche un rapport dans l'admin avec l'espace récupérable. Idéal pour faire le ménage dans une Media Library qui gonfle.`,
          github_link: "https://github.com/PaulRichez/strapi-plugin-unused-media",
          link_npm: "https://www.npmjs.com/package/strapi-plugin-unused-media",
          ranking: 4,
          codings: ["Strapi", "TypeScript", "Node.js"]
        },
        {
          title: "Easygroupware",
          archived: true,
          image: "assets/images/archives/easygroupware.png",
          link_demo: null,
          description: `Site web (frontEnd + backEnd) de type groupware avec gestion des mails, fichiers, contacts, calendrier.`,
          github_link: "https://github.com/PaulRichez/easygroupware",
          link_npm: null,
          ranking: 5,
          codings: ["Angular", "Strapi", "Node.js", "PostgreSQL", "PrimeNG"]
        },
        {
          title: "mini object path",
          archived: true,
          image: "assets/images/archives/mini-object-path.png",
          link_demo: null,
          description: `Une petite bibliothèque pour obtenir ou définir un objet via le chemin.`,
          github_link: "https://github.com/PaulRichez/mini-object-path",
          link_npm: "https://www.npmjs.com/package/mini-object-path",
          ranking: 8,
          codings: ["JavaScript"]
        },
        {
          title: "My Website",
          archived: true,
          image: "assets/images/archives/my-website.png",
          link_demo: null,
          description: "Un de mes premiers portfolios, réalisé en vue3.",
          github_link: "https://github.com/PaulRichez/MyAngVirtualCurriculumVitae",
          link_npm: null,
          ranking: 9,
          codings: ["Vue.js", "HTML", "CSS"]
        },
        {
          title: "animated sign pad",
          archived: true,
          image: "assets/images/archives/animated-sign-pad.png",
          link_demo: null,
          description: "Module tout-en-un pour dessiner et générer facilement des signatures animées.",
          github_link: "https://github.com/PaulRichez/animated-sign-pad",
          link_npm: "https://www.npmjs.com/package/animated-sign-pad",
          ranking: 8,
          codings: ["JavaScript"]
        },
        {
          title: "Portfolio V2",
          icon: "assets/images/projects/portfolio.svg",
          image: "assets/images/portfolio-v2.jpg",
          link_demo: "https://paulrichez.fr",
          description: "Ce portfolio, repensé comme un **éditeur de code façon VS Code** : explorateur de fichiers, onglets, thèmes clair/sombre, et un **assistant IA agentique** construit sur **aparté**. Sa boucle d'agent tourne côté serveur, dans Strapi : il lit mes fichiers en direct via des *tool calls* (`read_file`) pour répondre, et ouvre les projets dans l'éditeur (`open_file`). Contenus générés depuis Strapi (système de fichiers virtuel), CV PDF généré à la volée.",
          github_link: "https://github.com/PaulRichez/portfolio-2",
          link_npm: null,
          ranking: 3,
          codings: ["Angular", "TypeScript", "Strapi", "Web Components", "Zhipu AI", "Docker"]
        },
        {
          title: "Nebula — AI Analytics Landing",
          icon: "assets/images/projects/nebula.svg",
          image: "assets/images/nebula.jpg",
          link_demo: "https://api.paulrichez.fr/nebula/",
          github_link: "https://github.com/PaulRichez/portfolio-landing/tree/main/nebula-astro",
          link_npm: null,
          description: `### Nebula — AI analytics platform (concept landing)

A high-performance marketing landing page built with **Astro 4** and **Tailwind CSS**, shipping
near-zero JavaScript. It features a hand-coded product dashboard mockup (SVG area & bar charts),
a bento feature grid, scroll-reveal animations, a pointer-parallax hero glow and complete
SEO / Open-Graph metadata. Built for a perfect-Lighthouse, static-first delivery.`,
          ranking: 6,
          codings: ["Astro", "Tailwind CSS", "TypeScript"]
        },
        {
          title: "Lumina — Creative Studio Landing",
          icon: "assets/images/projects/lumina.svg",
          image: "assets/images/lumina.jpg",
          link_demo: "https://api.paulrichez.fr/lumina/",
          github_link: "https://github.com/PaulRichez/portfolio-landing/tree/main/lumina-next",
          link_npm: null,
          description: `### Lumina — creative studio (concept landing)

An editorial landing page for a fictional design studio, built with **Next.js 14 (App Router)**,
**React** and **Tailwind CSS**, exported as a fully static site. Bold oversized typography, an
infinite marquee, animated project tiles, a pointer-following glow and accessible,
reduced-motion-aware scroll reveals.`,
          ranking: 6,
          codings: ["Next.js", "React", "Tailwind CSS", "TypeScript"]
        },
        {
          title: "Pulse — Fitness App Landing",
          icon: "assets/images/projects/pulse.svg",
          image: "assets/images/pulse.jpg",
          link_demo: "https://api.paulrichez.fr/pulse/",
          github_link: "https://github.com/PaulRichez/portfolio-landing/tree/main/pulse-vue",
          link_npm: null,
          description: `### Pulse — fitness app (concept landing)

A product landing page for a fictional fitness coaching app, built with **Vue 3**, **Vite** and
**Tailwind CSS**. Includes a fully hand-coded phone mockup with animated SVG activity rings, a
custom \`v-reveal\` scroll directive, a bento feature grid and pricing — responsive from mobile
to ultra-wide.`,
          ranking: 7,
          codings: ["Vue.js", "Vite", "Tailwind CSS", "TypeScript"]
        },
        {
          title: "DevKit for Strapi",
          icon: "assets/images/projects/devkit-for-strapi.svg",
          image: "assets/images/devkit-for-strapi.jpg",
          link_demo: "https://devkit-for-strapi.paulrichez.fr",
          github_link: "https://github.com/PaulRichez/devkit-for-strapi",
          link_npm: "https://www.npmjs.com/package/devkit-for-strapi-mcp",
          description: `### DevKit for Strapi — l'éditeur et l'agent IA comprennent enfin Strapi

Strapi repose sur des **magic strings** (\`api::article.article\`, services, policies, routes, composants) qu'aucun outil ne sait vérifier. Là où Copilot **devine**, DevKit **sait** : il lit le vrai \`schema.json\` et le code du projet, sans démarrer Strapi, et n'invente jamais un UID.

- **Extension VS Code**, aussi pour Cursor et Windsurf : autocomplétion, diagnostics avec correctifs, go-to-definition, références et rename propagé sur les magic strings
- **Un panneau dédié** : santé du projet, routes avec le parcours exact d'une requête, modèle de données, plugins installés et Config Sync
- **Serveur MCP** pour les agents IA (Claude Code, Cursor, Copilot) : 35 outils pour lire le projet, mesurer l'impact d'un changement et refactorer
- **Version Pro** : refactors présentés en plan relu avant d'être appliqués (rename, déplacement, extraction en plugin, relations), diagramme des relations, Config Sync piloté par le Strapi du projet
- Compatible **Strapi v4 et v5**, plusieurs projets par workspace ; publié sur le Marketplace VS Code, Open VSX et npm`,
          ranking: 2,
          codings: ["TypeScript", "Strapi", "Node.js", "MCP"]
        },
        {
          title: "aparté",
          icon: "assets/images/projects/aparte.svg",
          image: "assets/images/aparte.jpg",
          link_demo: "https://apartejs.dev",
          github_link: "https://github.com/apartejs/aparte",
          link_npm: "https://www.npmjs.com/package/@aparte/core",
          description: `### aparté — le chat IA en Web Components, sans framework imposé

Une bibliothèque d'interface de chat **framework-agnostic** : on pose un \`<aparte-chat>\` sur n'importe quelle page — React, Vue, Svelte, Angular ou rien du tout — on la branche à n'importe quel LLM, et on restyle tout en variables CSS.

- **Zéro dépendance tierce** dans \`@aparte/core\` : markdown, coloration syntaxique et sélecteur de modèle sont des plugins optionnels
- **La boucle d'agent où on veut** : dans la page, ou sur son serveur à côté de ses outils, avec une validation humaine des appels d'outils qui traverse le réseau
- **N'importe quel modèle** : famille OpenAI-compatible, Vercel AI SDK (plus de 25 fournisseurs), agents AG-UI dont TanStack AI, ou un LLM 100 % navigateur via Transformers.js
- **Une interface générative** : sources citées dans les réponses, et en plugins optionnels cartes interactives, graphiques, formules, diagrammes et artefacts
- **Stable depuis la 1.0** : 45 paquets \`@aparte/*\` sur npm ; éléments, attributs, événements, exports et jetons CSS gardent leur nom et leur comportement jusqu'à la 2.0
- **En production sur ce portfolio** : l'assistant à droite est un chat aparté, boucle d'agent côté serveur`,
          ranking: 1,
          codings: ["TypeScript", "Web Components"]
        },
        {
          title: "monaparté",
          icon: "assets/images/projects/monaparte.svg",
          image: "assets/images/monaparte.jpg",
          link_demo: "https://mon.apartejs.dev",
          github_link: "https://github.com/apartejs/monapartejs",
          link_npm: null,
          description: `### monaparté — un assistant dont le modèle tourne dans le navigateur

La **vitrine d'aparté** : un assistant conversationnel dont le modèle de langage s'exécute **entièrement dans le navigateur**, en WebGPU avec le processeur en secours. Aucun serveur d'inférence — la conversation, les fichiers joints et les documents produits ne quittent jamais l'appareil du visiteur. Le serveur ne fait que livrer des fichiers statiques.

- **Un seul modèle**, LFM3 de Liquid AI, exécuté par llama.cpp compilé en WebAssembly et spécialisé par deux adaptateurs LoRA, les « souffleurs » : l'un mène la conversation, l'autre rédige les documents. Un encodeur d'images le complète à la demande. Environ 1,3 Go au premier lancement, puis gardé en cache
- **De vrais outils** : lecture des fichiers joints, images comprises, génération de documents, calcul exact en bac à sable et rappels locaux
- **Construit sur aparté** et Angular, conversations gardées dans le navigateur`,
          ranking: 3,
          codings: ["Angular", "TypeScript", "WebAssembly", "Web Components"]
        },
        {
          title: "aparté Desk pour Filament",
          icon: "assets/images/projects/aparte-desk.svg",
          image: "assets/images/aparte-desk-filament.jpg",
          link_demo: "https://desk.apartejs.dev/filament/",
          github_link: null,
          link_npm: null,
          description: `### aparté Desk — l'IA répond, l'équipe prend le relais

Une **boîte de support dans le panneau Filament** d'une application Laravel, pour le chat aparté du site. Quand l'assistant ne sait plus répondre, il passe la main : quelqu'un de l'équipe reprend la conversation sous son nom, **dans le même chat**, puis la rend à l'assistant.

- **Un seul écran** : les conversations à prendre, celles que l'on suit, et toutes les autres, avec une recherche dans les messages
- **Une passation expliquée** : l'assistant transmet la conversation avec son motif, et l'équipe reçoit une notification
- **Pensé pour travailler à plusieurs** : attribution à un collègue, réponses enregistrées, notes internes que le visiteur ne voit jamais
- **Des chiffres** : volume de conversations, temps d'attente et satisfaction des visiteurs sur 7, 30 ou 90 jours
- **Sans serveur supplémentaire** : il s'appuie sur le paquet gratuit [aparté pour Laravel](/projects/packages/aparte-pour-laravel)
- **Produit commercial**, en paiement unique, avec une démo en ligne`,
          ranking: 2,
          codings: ["Laravel", "Filament", "PHP", "Web Components"]
        },
        {
          title: "n8n-chat",
          icon: "assets/images/projects/n8n-chat.svg",
          image: "assets/images/n8n-chat.jpg",
          link_demo: "https://n8n-chat.apartejs.dev",
          github_link: "https://github.com/apartejs/n8n-chat",
          link_npm: "https://www.npmjs.com/package/@aparte/n8n-chat",
          description: `### n8n-chat — le widget de chat de n8n, dessiné par aparté

Un **remplaçant direct de \`@n8n/chat\`** : on change l'import, on garde son appel \`createChat()\`, et le workflow n8n reste le même.

- **Des cartes riches** : le workflow répond avec une commande, une réservation, un produit, un lieu ou la météo, là où le widget d'origine affiche un bloc de code
- **Des réponses rapides** : des boutons proposés par le workflow, envoyés en un clic
- **Compatible** : mêmes options, mêmes valeurs par défaut, même session dans le navigateur
- **Plus léger** : environ 155 Ko compressés au premier chargement, contre 471 Ko pour l'original (mesures de l'automne 2026)
- **Dix langues**, navigation au clavier, lecteurs d'écran et thème sombre ; installation par npm ou par une simple balise`,
          ranking: 3,
          codings: ["TypeScript", "Web Components", "n8n"]
        },
        {
          title: "aparté pour Laravel",
          image: "assets/images/aparte-laravel.jpg",
          link_demo: "https://apartejs.dev/frameworks/laravel/",
          github_link: "https://github.com/apartejs/laravel",
          link_npm: "https://packagist.org/packages/apartejs/laravel",
          description: `### aparté pour Laravel — un chat IA dans Blade, Livewire et Filament

Un paquet Composer qui pose un chat IA dans une application Laravel, branché sur le **Laravel AI SDK**. Ni React, ni étape de build.

- **Deux lignes à écrire** : une route \`Route::aparte()\` et un composant \`<x-aparte::chat>\` dans la vue
- **Réponses en direct**, avec Markdown et appels d'outils visibles pendant leur exécution
- **Validation humaine** : une personne approuve ou refuse un outil avant qu'il ne s'exécute
- **Conversations gardées** dans la base de l'application, et un bouton flottant prêt à l'emploi
- Laravel 12 et 13, PHP 8.3 ou plus ; gratuit et open source (MIT)`,
          ranking: 3,
          codings: ["Laravel", "PHP", "Livewire", "Filament", "Web Components"]
        },
        {
          title: "bonaparte",
          icon: "assets/images/projects/bonaparte.png",
          image: "assets/images/bonaparte.jpg",
          link_demo: null,
          github_link: "https://github.com/apartejs/bonapartejs",
          link_npm: null,
          description: `### bonaparte — un agent de code qui tourne sur sa propre machine

Une application de bureau pour les développeurs qui font tourner leurs modèles **en local**. Elle pilote elle-même le serveur officiel llama.cpp et garde la **mémoire d'inférence de chaque conversation** (cache KV) : reprendre un long échange demande quelques secondes de lecture disque, au lieu de tout faire relire au modèle.

- **Un vrai agent** : il lit, cherche, modifie, lance des commandes et planifie dans le projet
- **Des validations claires** : quatre modes décident de ce qui passe et de ce qui est demandé
- **Aucun coût caché** : chargement d'un modèle, mémoire vidéo, relecture d'une conversation, tout est annoncé avant
- **D'autres moteurs possibles** : Ollama, LM Studio ou toute API compatible OpenAI
- **Interface construite avec aparté** ; open source (MIT)
- **En développement actif** : version 0.1 pour Windows, dont l'installeur n'est pas encore signé`,
          ranking: 3,
          codings: ["Electron", "React", "TypeScript", "Node.js", "Web Components"]
        },
        {
          title: "aparte-privacy",
          icon: "assets/images/tech/transformers-js.svg",
          image: "assets/images/aparte-privacy.jpg",
          link_demo: "https://apartejs.dev/models/privacy/",
          link_model: "https://huggingface.co/apartejs/aparte-privacy",
          github_link: "https://github.com/apartejs/aparte-privacy-model",
          link_npm: "https://www.npmjs.com/package/@aparte/privacy",
          description: `### aparte-privacy — les données personnelles masquées avant l'envoi

Un modèle de **196 Ko** qui repère les données personnelles dans un texte, directement sur l'appareil : noms, adresses, emails, téléphones, adresses web, dates et numéros de compte. Posé devant un LLM, il remplace chaque valeur par un repère avant l'envoi, puis la remet dans la réponse.

- **Rien ne sort de l'appareil** : ni appel d'API, ni réseau, quelques millisecondes par message
- **Mesuré, limites comprises** : F1 strict de 0,92 sur son jeu de test français et anglais, toutes catégories confondues ; les noms de personnes restent le plus difficile (0,77)
- **Partout** : navigateur et Node, Android et JVM en Kotlin, iOS et macOS en Swift
- Open source (MIT)`,
          ranking: 3,
          codings: ["JavaScript", "Kotlin", "Swift"]
        },
        {
          title: "aparte-secrets",
          icon: "assets/images/tech/transformers-js.svg",
          image: "assets/images/aparte-secrets.jpg",
          link_demo: "https://apartejs.dev/models/secrets/",
          link_model: "https://huggingface.co/apartejs/aparte-secrets",
          github_link: "https://github.com/apartejs/aparte-secrets-model",
          link_npm: "https://www.npmjs.com/package/@aparte/secrets",
          description: `### aparte-secrets — un mot de passe repéré avant de partir

Un modèle de **196 Ko** qui trouve les mots de passe, clés d'API, jetons et clés privées. Il ne suit pas une liste de motifs : il lit la valeur **et son contexte**, donc il repère aussi un mot de passe glissé dans une phrase.

- **168 597 paramètres**, entraînés de zéro pour cette seule tâche
- **Mesuré** : F1 strict de 0,76 sur des messages de chat ; environ 0,17 fausse alerte pour 1 000 lignes sur deux dépôts publics sans secret
- **Trois usages** : dans une page ou dans Node, en ligne de commande sur des fichiers ou des commits, et en [GitHub Action](https://github.com/apartejs/aparte-secrets-action)
- Jeu d'évaluation et données d'entraînement publiés, runtimes Kotlin et Swift ; open source (MIT)`,
          ranking: 3,
          codings: ["JavaScript", "Kotlin", "Swift"]
        },
        {
          title: "aparte-titler",
          icon: "assets/images/tech/transformers-js.svg",
          image: "assets/images/aparte-titler.jpg",
          link_demo: "https://apartejs.dev/models/titler/",
          link_model: "https://huggingface.co/apartejs/aparte-titler",
          github_link: "https://github.com/apartejs/aparte-titler-model",
          link_npm: "https://www.npmjs.com/package/@aparte/titler",
          description: `### aparte-titler — un titre pour chaque conversation, en 133 Ko

Donne un titre à une conversation à partir de son premier message, sans appel d'API. Le modèle choisit 3 à 6 mots du message : il ne peut donc rien inventer.

- **17 langues européennes** dans un seul fichier de 133 Ko ; 41 Ko pour une seule langue
- **Quelques millisecondes** sur un cœur de processeur
- **Distillé d'un modèle de 2,4 Go**, dont il atteint 94 % du score sur les six langues comparables
- Jeu d'évaluation et données d'entraînement publiés, runtimes Kotlin et Swift ; open source (MIT)`,
          ranking: 3,
          codings: ["JavaScript", "Kotlin", "Swift"]
        },
        {
          title: "aparte-product-reader",
          icon: "assets/images/tech/transformers-js.svg",
          image: "assets/images/aparte-product-reader.jpg",
          link_demo: "https://apartejs.dev/models/product-reader/",
          link_model: "https://huggingface.co/apartejs/aparte-product-reader",
          github_link: "https://github.com/apartejs/aparte-product-reader-model",
          link_npm: "https://www.npmjs.com/package/@aparte/product-reader",
          description: `### aparte-product-reader — la fiche produit répond aux questions

Répond à la question d'un acheteur à partir de la page qu'il est en train de lire. Le modèle trouve la phrase qui répond, dit **oui** ou **non** quand il est sûr, et cite la page mot pour mot. Si la page ne le dit pas, il se tait.

- **3,9 Mo par langue**, en français et en anglais : 11,7 millions de paramètres, compressés à 2 bits
- **Sur l'appareil**, en WebAssembly : environ 0,3 s pour une page courte
- **Aucun chiffre réécrit** : prix, tailles et références sont toujours cités, jamais reformulés
- Open source (MIT)`,
          ranking: 3,
          codings: ["JavaScript", "WebAssembly"]
        },
        {
          title: "Souffleurs",
          icon: "assets/images/tech/transformers-js.svg",
          image: "assets/images/aparte-souffleurs.jpg",
          link_demo: "https://mon.apartejs.dev",
          link_model: "https://huggingface.co/apartejs/aparte-souffleurs",
          github_link: "https://github.com/apartejs/monapartejs",
          link_npm: null,
          description: `### Les souffleurs — un LLM qui change de rôle à la volée

Les modèles derrière [monaparté](/projects/apps/monaparte). Un **LLM de base unique**, LFM3 de Liquid AI (2 milliards de paramètres), et des **adaptateurs LoRA que j'ai entraînés**, chacun pour un rôle. Comme le souffleur au théâtre, l'adaptateur change selon la scène, l'acteur reste le même.

- **Un souffleur mène la conversation** et décide quand appeler un outil ; un autre met en forme les documents
- **Environ 90 Mo par rôle**, au lieu d'un modèle complet de 1,1 Go à chaque fois
- **Dans le navigateur**, avec llama.cpp compilé en WebAssembly : aucun serveur d'inférence
- Encore jeune : c'est la démonstration de ce qu'un assistant local sait faire, pas un concurrent des grands modèles hébergés`,
          ranking: 3,
          codings: ["WebAssembly"]
        },
        {
          title: "Unicorn VR Missions",
          icon: "assets/images/projects/unicorn-vr-missions.svg",
          image: "assets/images/unicorn-vr-missions.jpg",
          link_demo: "https://js13kgames.com/2026/games/unicorn-vr-missions",
          github_link: "https://github.com/PaulRichez/unicorn-vr-missions",
          link_npm: null,
          description: `### Unicorn VR Missions — un jeu d'infiltration en 13 Ko

Mon jeu pour **js13kGames 2026**, un concours où tout doit tenir dans un zip de **13 312 octets** : le code, la 3D, le son et les niveaux. Une licorne traverse treize plateformes sans se faire voir des gardes, avec pour seule arme un pet arc-en-ciel.

- **Trois façons de jouer** : ordinateur, mobile et casque VR (WebXR), dans le même fichier
- **Aucune bibliothèque externe** : le moteur 3D est écrit pour le jeu
- **8e sur 20 en WebXR**, et 110e sur 299 au classement général`,
          ranking: 4,
          codings: ["TypeScript", "WebGL"]
        }

      ];

      for (const projectData of projectsData) {
        await this.createOrUpdateProject(projectData);
      }

      // Sync : le seed est la source de vérité → on supprime les projets en base
      // dont le titre n'est plus dans le seed (ex. projet renommé) pour éviter les doublons.
      const seedTitles = new Set(projectsData.map((p: any) => p.title));
      const allProjects = await strapi.entityService.findMany('api::project.project', { fields: ['id', 'title'] });
      for (const proj of (allProjects || [])) {
        if (!seedTitles.has((proj as any).title)) {
          await strapi.entityService.delete('api::project.project', (proj as any).id);
          console.log(`Project "${(proj as any).title}" supprimé (absent du seed)`);
        }
      }

      console.log('Projects data populated successfully');
      return true;
    } catch (error) {
      console.error('Failed to populate projects data:', error);
      throw error;
    }
  },

  async createOrUpdateProject(projectData) {
    try {
      // Extract codings names
      const codingNames = projectData.codings || [];
      const codingsIds = [];

      // Find coding IDs
      for (const name of codingNames) {
        const coding = await strapi.entityService.findMany('api::coding.coding', {
          filters: { name: name }
        });
        if (coding && coding.length > 0) {
          codingsIds.push(coding[0].id);
        } else {
          console.warn(`Coding "${name}" not found for project "${projectData.title}"`);
        }
      }

      // Check if project exists by title
      const existingProjects = await strapi.entityService.findMany('api::project.project', {
        filters: {
          title: projectData.title
        }
      });

      const dataToSave = {
        ...projectData,
        codings: codingsIds
      };

      if (existingProjects && existingProjects.length > 0) {
        // Update existing project
        const updatedProject = await strapi.entityService.update('api::project.project', existingProjects[0].id, {
          data: dataToSave
        });

        // Publish the project using Document Service API (Strapi 5)
        if (updatedProject.documentId) {
          await strapi.documents('api::project.project').publish({
            documentId: updatedProject.documentId
          });
        }

        console.log(`Project "${projectData.title}" updated and published successfully`);
        return updatedProject;
      } else {
        // Create new project
        const newProject = await strapi.entityService.create('api::project.project', {
          data: dataToSave
        });

        // Publish the project using Document Service API (Strapi 5)
        if (newProject.documentId) {
          await strapi.documents('api::project.project').publish({
            documentId: newProject.documentId
          });
        }

        console.log(`Project "${projectData.title}" created and published successfully`);
        return newProject;
      }
    } catch (error) {
      console.error(`Failed to create/update project "${projectData.title}":`, error);
      throw error;
    }
  },

  async deleteAllProjects() {
    try {
      const projects = await strapi.entityService.findMany('api::project.project');
      if (projects && projects.length > 0) {
        for (const project of projects) {
          await strapi.entityService.delete('api::project.project', project.id);
        }
        console.log('All projects deleted successfully');
      }
    } catch (error) {
      console.error('Failed to delete projects:', error);
      throw error;
    }
  }
});
